#!/usr/bin/env node
/* Finds places in UI code that may be one of the twenty habits. It reads patterns, not meaning: every line it prints is a
   place to look, not a verdict. No dependencies, no network, and it never writes a file. */
import fs from 'node:fs';
import path from 'node:path';

const EXT = /\.(html?|css|scss|sass|less|[jt]sx?|mjs|vue|svelte|astro|mdx|php|erb|liquid|hbs|twig)$/i;
const SKIP = /^(node_modules|dist|build|out|coverage|vendor|__tests__|__snapshots__|\..+)$/;
const NOFILE = /(\.min\.|\.d\.ts$|\.(test|spec|stories|config)\.)/;
const SHOW = 6, MAX_BYTES = 1_500_000;

const args = process.argv.slice(2);
if (!args.length || args.includes('-h') || args.includes('--help')) {
  console.log('Usage: node scan.mjs <file or folder> [more...]\nPrints likely spots for each habit, with file and line. Changes nothing.');
  process.exit(args.length ? 0 : 1);
}

const files = [];
const skipped = [];
function walk(p, top) {
  let st;
  try { st = fs.statSync(p); } catch { console.error(`Cannot read ${p}`); process.exitCode = 1; return; }
  if (st.isDirectory()) {
    if (!top && SKIP.test(path.basename(p))) return;
    for (const f of fs.readdirSync(p).sort()) {
      const full = path.join(p, f);
      if (!fs.lstatSync(full).isSymbolicLink()) walk(full, false);
    }
  } else if (top || (EXT.test(p) && !NOFILE.test(path.basename(p)))) {
    if (st.size > MAX_BYTES) skipped.push(p); else files.push(p);
  }
}
args.filter(a => !a.startsWith('-')).forEach(a => walk(a, true));

const hits = {};
const add = (habit, file, line, text, why = '', at = 0) => {
  const list = hits[habit] ??= [];
  if (list.some(h => h.file === file && h.line === line)) return;
  list.push({ file, line, why, text: text.slice(text.length > 110 ? Math.max(0, at - 20) : 0).trim().replace(/\s+/g, ' ').slice(0, 110) });
};

/* data URIs and comments would only make noise. Newlines are kept so line numbers stay right */
const blank = s => s.replace(/[^\n]/g, ' ');
const clean = src => src
  .replace(/data:[\w/+.-]+;base64,[A-Za-z0-9+/=]+/g, blank)
  .replace(/<!--[\s\S]*?-->/g, blank)
  .replace(/\/\*[\s\S]*?\*\//g, blank)
  .replace(/^\s*\/\/.*$/gm, blank);

/* ---------- one line at a time ---------- */
const LINE = [
  ['breadcrumb', /(?<!<(code|pre|kbd|samp)[^>]*)(>|(?<=[{(=,\s])["'`])\s*(~\/[\w./-]+|\/\/ ?[a-z][\w ,.&'’-]{2,50}|\$ [a-z][\w-]+ [\w -]+|&lt;\/?[a-z]*( ?\/)?&gt;|\{["'`]<\/?\w*>["'`]\})\s*(<\/|["'`]\s*[}<,)])/i, 'text dressed as code'],
  ['breadcrumb', /content:\s*["'](\/\/|~\/|<\/)/, 'text dressed as code, from CSS'],
  ['diagram', /<marker\b|\boffset-path\b|<animateMotion\b|\borchestrator\b|from ['"](reactflow|@xyflow\/react|mermaid)['"]/i, 'flow diagram'],
  ['filigree', /\banimate-(pulse|ping)\b/, 'pulsing dot, unless it is a loading state'],
  ['filigree', /#(ff5f5[67]|febc2e|ffbd2e|28c840|27c93f)\b/i, 'window buttons'],
  ['filigree', /\bspark-?line\b/i, 'sparkline'],
  ['numbering', /[>"'`]\s*(\((0\d{1,2}|\d)\)|\[0\d{1,2}\]|§ ?\d+|0[1-9](\s*[/.—–])?)\s*(<\/|["'`]\s*[},:)])/, 'ordinal'],
  ['numbering', /padStart\(\s*2\s*,\s*['"]0['"]\s*\)/, 'ordinal made from an index, unless it is a time or date'],
  ['numbering', /counter\([^)]*decimal-leading-zero/, 'ordinal from CSS'],
  ['opacity', /(?<![\w-])text-(white|black|foreground|current|[a-z]+-\d{2,3})\/(\d{1,2}|\[[\d.]+\])(?![\d%])/, 'see-through text'],
  ['opacity', /(?<![\w-])color:\s*(rgba?|hsla?)\([^)]*(,|\/)\s*(0?\.\d+|\d{1,2}%)\s*\)/i, 'see-through text'],
  ['opacity', /(?<![\w-])color:\s*color-mix\([^;]*transparent/i, 'see-through text'],
  ['serif', /Instrument[ _+]Serif/, 'the default display serif'],
  ['serif', /letter-spacing:\s*-(0?\.0[4-9]\d*|0?\.[1-9]\d*|[1-9])\d*em|\btracking-tighter\b|tracking-\[-0?\.(0[4-9]|[1-9])\d*em\]/, 'letters squeezed. Do they touch?'],
  ['tag', /✨|<Sparkles?\b/, 'sparkle'],
  ['accordion', /\{\s*(is)?(open|expanded)\w*\s*(===\s*\w+)?\s*&&|\b(open|expanded)\w*\s*\?\s*['"](block|flex|grid)['"]\s*:\s*['"](hidden|none)['"]/i, 'panel that snaps, if this is an accordion'],
  ['accordion', /transition:(?:[^;]*[\s,])?(max-)?height\b/, 'height cannot animate to auto'],
  ['queue', /mode=["'{]+wait["'}]+/, 'one motion waits for the other'],
  ['yank', /scrollIntoView\(\s*(true|false)?\s*\)|scrollIntoView\([^)]*block:\s*['"](start|center|end)['"]/, 'jumps the list, if this runs on arrow keys'],
];

/* ---------- a small reader for nested tags, in HTML and in JSX ---------- */
const VOID = new Set('area base br col embed hr img input link meta source track wbr path circle rect line'.split(' '));
function tags(src) {
  const out = [], n = src.length;
  let i = 0;
  while (i < n) {
    const lt = src.indexOf('<', i); if (lt < 0) break;
    const m = /^<(\/?)([A-Za-z][\w.:-]*)/.exec(src.slice(lt, lt + 80));
    /* in code, `a <B` and `Array<string>` are not tags */
    if (!m || /[\w$)\]]/.test(src[lt - 1] || '') && !m[1] && /^[A-Z]|^(string|number|boolean|any|unknown|void|typeof|keyof)$/.test(m[2])) { i = lt + 1; continue; }
    let j = lt + m[0].length, q = '', depth = 0;
    for (; j < n; j++) {
      const c = src[j];
      if (q) { if (c === q) q = ''; continue; }
      if (c === '"' || c === "'" || c === '`') q = c;
      else if (c === '{') depth++;
      else if (c === '}') depth--;
      else if (c === '>' && depth <= 0) break;
    }
    const body = src.slice(lt + m[0].length, j), name = m[2];
    if (!m[1] && /^(script|style)$/i.test(name)) {
      const end = src.toLowerCase().indexOf('</' + name.toLowerCase(), j);
      i = end < 0 ? n : end; continue;
    }
    out.push({ close: !!m[1], name, at: lt, end: j + 1, body, self: /\/\s*$/.test(body) || VOID.has(name.toLowerCase()) });
    i = j + 1;
  }
  return out;
}
const classOf = b => { const m = /\bclass(?:Name)?=\s*(?:"([^"]*)"|'([^']*)'|\{([\s\S]*)\})/.exec(b); return m ? (m[1] ?? m[2] ?? m[3]) : ''; };
const words = c => c.split(/[^\w\-[\]./:%#]+/).filter(Boolean);
const ROUND = /^rounded(-(sm|md|lg|xl|2xl|3xl|\[[^\]]+\]))?$/;

/* once the padding is as large as the corner, the two corners no longer relate. Unknown sizes are still shown */
const RADIUS = { 'rounded-sm': 4, rounded: 4, 'rounded-md': 6, 'rounded-lg': 8, 'rounded-xl': 12, 'rounded-2xl': 16, 'rounded-3xl': 24 };
const padPx = p => /^p-[\d.]+$/.test(p) ? parseFloat(p.slice(2)) * 4 : NaN;

/* ---------- rules in CSS, so plain class names can be understood too ---------- */
const cssBox = new Set(), cssPill = new Set();
function readCSS(css) {
  for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const decl = m[2], radius = /border-radius:\s*([^;]+)/.exec(decl);
    if (!radius) continue;
    const names = [...m[1].matchAll(/\.([\w-]+)\s*(?=,|$)/g)].map(x => x[1]);
    const pill = /(\d{3,}px|[5-9]\dem|100vm|\b[1-9]\d?rem)/.test(radius[1]) && parseFloat(radius[1]) >= (/rem/.test(radius[1]) ? 5 : 99);
    if (pill && /font-size|padding/.test(decl)) names.forEach(x => cssPill.add(x));
    else if (!pill && !/50%/.test(radius[1]) && /(^|[;\s])border:\s*(?!0|none)/.test(decl)) names.forEach(x => cssBox.add(x));
  }
}

const texts = files.map(f => ({ f, raw: fs.readFileSync(f, 'utf8') })).map(o => ({ ...o, src: clean(o.raw) }));
for (const { f, src } of texts) {
  if (/\.(css|scss|sass|less)$/i.test(f)) readCSS(src);
  else for (const m of src.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) readCSS(m[1]);
}

const cssRound = {};
let headerStuck = null, anchors = null, scrollRoom = false, hoverShown = [], bridged = false, noSelect = false, labels = null;
const providers = [], slides = [], swaps = [], fades = [];
let blurred = false, slider = false;

for (const { f, src } of texts) {
  const lines = src.split('\n');
  const starts = [0]; for (const l of lines) starts.push(starts.at(-1) + l.length + 1);
  const lineAt = at => { let a = 0, b = starts.length - 1; while (a < b) { const k = (a + b + 1) >> 1; if (starts[k] <= at) a = k; else b = k - 1; } return a + 1; };
  const textAt = at => lines[lineAt(at) - 1] ?? '';

  let rules = [];
  lines.forEach((l, k) => {
    if (l.length > 4000) l = l.slice(0, 4000);
    for (const [habit, re, why] of LINE) { const m = re.exec(l); if (m) add(habit, f, k + 1, l, why, m.index); }
    if (/<hr\b|(?<![\w-])(border-[tb]|divide-y)(?![\w]|-(0|none|transparent))|border-(top|bottom):\s*(?!0|none)[\d.]+px/.test(l)) rules.push(k + 1);
  });
  if (rules.length >= 4) add('hairline', f, rules[0], `${rules.length} rules in this file, on lines ${rules.slice(0, 12).join(', ')}${rules.length > 12 ? '…' : ''}`);

  if (!/\.(css|scss|sass|less)$/i.test(f)) {
    const stack = [];
    let nested = [];
    for (const t of tags(src)) {
      if (t.close) {
        const k = stack.map(s => s.name).lastIndexOf(t.name);
        if (k >= 0) stack.length = k;
        continue;
      }
      const cls = classOf(t.body), w = words(cls), low = t.name.toLowerCase();
      const round = w.find(x => ROUND.test(x));
      const outer = [...stack].reverse().find(s => s.round);
      const box = (!!round && w.some(x => /^border(-\d|-\[|$)/.test(x)) || w.some(x => cssBox.has(x))) && !/^(button|a|input|textarea|select|kbd|code|img|video|iframe|table)$/.test(low);
      const pad = w.find(x => /^p-(?!0$)/.test(x));
      if (box && stack.some(s => s.box)) nested.push(t.at);
      if (round && outer?.round === round && outer.pad && !(padPx(outer.pad) >= RADIUS[round])) add('radius', f, lineAt(t.at), textAt(t.at), `same ${round} as the box around it`);

      const next = src.slice(t.end, t.end + 160), label = (/^\s*(?:<[^>]*>\s*)*([^<{}]{2,60})/.exec(next)?.[1] ?? '').trim();
      const pill = w.includes('rounded-full') && w.some(x => /^px-/.test(x)) && w.some(x => /^text-(xs|\[1[0-3]px\]|sm)$/.test(x)) || w.some(x => cssPill.has(x));
      if (pill && !/^(button|a|input)$/.test(low)) add('tag', f, lineAt(t.at), src.slice(t.at, t.at + 110), `pill${label ? `: “${label.slice(0, 40)}”` : ''}. Fine if it is a status, a filter or a link`);

      const head = [...stack].reverse().find(s => /^h[1-3]$/.test(s.name.toLowerCase()));
      if (head && (/^(em|i)$/.test(low) || w.some(x => /^(italic|font-serif)$/.test(x)))) add('italic', f, lineAt(t.at), textAt(t.at), 'sloped or serif word in a heading');

      if (low === 'details') add('accordion', f, lineAt(t.at), textAt(t.at), 'opens in one frame unless ::details-content is animated');
      if (/^(\w+\.)?tooltip\.?provider$/i.test(t.name)) providers.push([f, lineAt(t.at), textAt(t.at)]);
      if (w.some(x => /^group-hover(\/\w+)?:(block|flex|visible|opacity-100)$/.test(x)) && w.some(x => /^(mt|top|translate-y)-/.test(x))) hoverShown.push([f, lineAt(t.at), textAt(t.at)]);
      if (w.some(x => /^(sticky|fixed)$/.test(x)) && w.includes('top-0')) headerStuck ??= [f, lineAt(t.at), textAt(t.at)];
      if (/\bhref=["'{`]+\/?#[\w-]+/.test(t.body)) anchors ??= [f, lineAt(t.at), textAt(t.at)];
      if (low === 'label' || /role=["'](tab|switch)["']/.test(t.body) && low !== 'button') labels ??= [f, lineAt(t.at), textAt(t.at)];
      if (/\blayoutId=/.test(t.body)) slides.push([f, lineAt(t.at), textAt(t.at)]);

      if (!t.self) stack.push({ name: t.name, box, round, pad });
    }
    if (nested.length) {
      const at = nested.map(lineAt);
      add('container', f, at[0], `${nested.length} bordered ${nested.length > 1 ? 'boxes' : 'box'} inside another, on line${at.length > 1 ? 's' : ''} ${at.slice(0, 12).join(', ')}${at.length > 12 ? '…' : ''}`);
    }
    for (const m of src.matchAll(/\bcopied\b\s*(?:&&|\?)|\bdata-copied\b/g)) if (/opacity/.test(src.slice(Math.max(0, m.index - 300), m.index + 400))) { swaps.push([f, lineAt(m.index), textAt(m.index)]); break; }
  }

  for (const m of src.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const sel = m[1].trimEnd(), d = m[2];
    if (/position:\s*(sticky|fixed)/.test(d) && /(^|[;\s])(top|inset):\s*0/.test(d) && !/bottom:\s*0|inset:\s*0\s*(;|$)|z-index:\s*-/.test(d)) headerStuck ??= [f, lineAt(m.index + sel.length - 1), sel];
    if (/:hover\s+[.\w[]|:hover\s*[>+~]/.test(sel) && /opacity:\s*1|visibility:\s*visible|display:\s*(block|flex|grid)/.test(d)) hoverShown.push([f, lineAt(m.index + sel.length - 1), sel]);
    const at = lineAt(m.index + sel.length - 1);
    if (/(\.(is-)?(open|expanded|active-panel)\b|\[(data-)?(open|expanded|state=.?open.?)\]|\[aria-expanded=.?true.?\])/.test(sel) && /display:\s*(block|flex|grid)/.test(d)) add('accordion', f, at, sel, 'shown by switching display, so it opens in one frame, if this is an accordion');
    if (/\.(is-)?copied\b|\[data-copied/.test(sel) && /opacity:/.test(d)) swaps.push([f, at, sel]);
    if (/transition:(?:[^;]*[\s,])?(color|all)\b/.test(d) && /tab|seg|pill|switch/i.test(sel)) fades.push([f, at, sel]);
    if (/transition:[^;]*\b(left|transform|translate|inset)\b/.test(d) && /pill|indicator|thumb|highlight|glider|marker/i.test(sel)) slider = true;
    const px = p => { const v = new RegExp(`(?:^|[;\\s])${p}:\\s*([\\d.]+)(px|rem)\\s*(;|$)`).exec(d); return v ? v[1] * (v[2] === 'rem' ? 16 : 1) : 0; };
    const cr = px('border-radius'), path2 = sel.trim().split(/[\s>]+/);
    if (cr && cr < 99) {
      if (path2.length === 1) cssRound[sel.trim()] = { cr, pad: px('padding') };
      else { const o = path2.slice(0, -1).map(x => cssRound[x]).find(o => o && o.cr === cr && o.pad && o.pad < cr); if (o) add('radius', f, at, sel, `same ${cr}px as the box around it, with ${o.pad}px of padding between`); }
    }
    if (/::?before/.test(sel) && /(^|[;\s])(top|inset|bottom|height):\s*(-|calc|\d)/.test(d) && /content:\s*(""|'')/.test(d)) bridged = true;
  }
  if (/scroll-(margin|padding)|\bscroll-(mt|pt|my|py)-/.test(src)) scrollRoom = true;
  if (/user-select:\s*none|\bselect-none\b|userSelect:\s*['"]none/.test(src)) noSelect = true;
  if (/\bbefore:(absolute|-top|inset)/.test(src)) bridged = true;
  if (/blur\(|\bblur-/.test(src)) blurred = true;
}

/* ---------- things that only show across the whole project ---------- */
if (headerStuck && anchors && !scrollRoom) add('eclipse', ...headerStuck, 'stuck header and in-page links, but no scroll-margin or scroll-padding. Fine if every target has more top padding than the header is tall');
if (providers.length > 1) providers.forEach(p => add('lag', ...p, `${providers.length} tooltip providers, which cannot share their wait`));
if (!bridged) hoverShown.forEach(h => add('moat', ...h, 'shown on hover. Is there a gap to cross, and something to reach?'));
if (labels && !noSelect) add('wash', ...labels, 'labels or tabs, and no user-select: none anywhere');
if (slider) fades.forEach(s => add('vanish', ...s, 'the label fades on its own clock while a highlight slides'));
slides.forEach(s => add('vanish', ...s, 'sliding highlight. Watch the label it passes over'));
if (!blurred) swaps.slice(0, 1).forEach(s => add('ghost', ...s, 'icons crossfade with opacity alone'));

/* ---------- report ---------- */
const ORDER = 'eclipse moat yank vanish opacity lag accordion diagram filigree tag numbering container breadcrumb serif italic hairline radius ghost queue wash'.split(' ');
const rel = f => { const p = path.relative(process.cwd(), f); return !p || p.startsWith('..') ? path.resolve(f) : p; };
const found = ORDER.filter(h => hits[h]);
if (!files.length) { console.log('No UI files found there. Give a file, or a folder with HTML, CSS or component code.'); process.exit(process.exitCode || 1); }
console.log(`Read ${files.length} file${files.length > 1 ? 's' : ''}. ${found.length ? `Possible spots for ${found.length} of 20 habits. These are places to look, not verdicts.` : 'No known patterns found. Headlines, diagrams, metrics and layout still need a reader.'}`);
for (const h of found) {
  const list = hits[h];
  console.log(`\n${h} (${list.length})`);
  for (const { file, line, why, text } of list.slice(0, SHOW)) console.log(`  ${rel(file)}:${line}  ${why ? why + '  | ' : ''}${text}`);
  if (list.length > SHOW) { const more = list.slice(SHOW); console.log(`  and ${more.length} more: ${[...new Set(more.map(x => rel(x.file) + ':' + x.line))].slice(0, 20).join(', ')}${more.length > 20 ? '…' : ''}`); }
}
if (skipped.length) console.log(`\nToo large, not read: ${skipped.map(rel).join(', ')}`);
