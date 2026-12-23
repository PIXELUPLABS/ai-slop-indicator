# The twenty habits

Each entry has the same parts: what it costs the reader, how to find it in code, when to leave it alone, and the cure.

**Page habits:** [breadcrumb](#breadcrumb) · [container](#container) · [diagram](#diagram) · [filigree](#filigree) · [hairline](#hairline) · [italic](#italic) · [numbering](#numbering) · [opacity](#opacity) · [radius](#radius) · [serif](#serif) · [tag](#tag)

**Behavior habits:** [accordion](#accordion) · [eclipse](#eclipse) · [ghost](#ghost) · [lag](#lag) · [moat](#moat) · [queue](#queue) · [vanish](#vanish) · [wash](#wash) · [yank](#yank)

---

# Page habits

## breadcrumb

A code editor worn as a costume: `~/product/overview`, `// features`, `</section>`, line numbers or a status bar on a page with no source code.

- **Costs:** the reader decodes a joke before learning anything.
- **In code:** text starting with `//`, `~/`, `$ ` or `</`, often in `font-mono`, above a heading.
- **Leave it when:** it is real. Install commands, code samples, file browsers, docs, and site breadcrumbs that link to parent pages.
- **Cure:** say where the reader is in their words, or delete the line. The heading below usually says it already.

```html
<!-- before --> <p class="font-mono">// how-it-works</p><h2>Set up in a day</h2>
<!-- after  --> <h2>Set up in a day</h2>
```

## container

A box around content that spacing had already grouped, inside another box, inside another.

- **Costs:** the eye reads frames instead of content, and everything looks equally important.
- **In code:** an element with a border (or tint, or shadow) and a radius, inside another one. Grids where every item is `rounded-xl border p-6`.
- **Leave it when:** the box marks something truly separate or movable: a selectable plan, a draggable card, a dialog, an input, a quoted item from elsewhere. One level is usually fine. Two need a reason.
- **Cure:** remove the border, background and padding, then make the gap between groups clearly larger than the gap inside them (about 2 to 3 times).

```css
/* before */ .feature { border: 1px solid #ddd; border-radius: 16px; padding: 24px; }
/* after  */ .features { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 56px 40px; }
             .feature h3 { margin-bottom: 8px; }
```

## diagram

Boxes, dashed arrows and glowing dots shown to someone who only asked what the product does.

- **Costs:** effort, with no answer at the end. Its detail tends to grow with the doubt in the copy beside it.
- **In code:** `<marker>`, `stroke-dasharray`, `offset-path`, `animateMotion`, flow-chart libraries, labels like "Orchestrator", "Engine", "AI layer".
- **Leave it when:** the shape is the information and the reader needs it: technical docs, a network map, a real process with branches.
- **Cure:** write the sentence it was avoiding ("Paste a contract and get the risky clauses back in a minute"). If a picture still helps, draw the one relationship that matters.

## filigree

Detail past the point of use: pretend metrics, sparklines, pulsing dots, live counters, shortcut hints, red-yellow-green window buttons.

- **Costs:** the one thing worth seeing is hard to find, and invented numbers cost trust.
- **In code:** `animate-pulse`, `animate-ping`, `#ff5f57`, "Live", "99.99%", arrays of hard-coded stats, a dashboard drawn in divs.
- **Leave it when:** it is a working product screen, a true status, or a shortcut that works.
- **Test:** squint. If the screen still looks busy, detail is winning.
- **Cure:** one real number and what it means, or a real screenshot. **Never make up the number.** If none is available, cut the block and ask for one.

## hairline

Thin rules between things that were already apart: under the nav, around the heading, between every row, over the footer.

- **Costs:** the page becomes a stack of lines, and the lines are read first.
- **In code:** many of `border-t`, `border-b`, `divide-y`, `<hr>`, `border-bottom: 1px`.
- **Leave it when:** rows are dense and scanned across, such as data tables, invoices and long settings lists, or when a sticky bar needs an edge once content scrolls beneath it.
- **Cure:** delete every rule and add space where it feels tight. Then restore only the ones you miss.

## italic

One word of a headline set in a sloped serif: "Design that *thinks*".

- **Costs:** the stress lands on a word that did not need it, and the headline looks like a hundred others.
- **In code:** `<em>`, `<i>`, `italic` or a serif class inside `h1` to `h3`.
- **Leave it when:** it is a title of a work, a foreign word, true spoken stress in running text, or the brand's established voice across everything it makes.
- **Cure:** set it upright and read it again. If it now sounds empty, the words were the problem. Make it specific: who it is for, and what they get.

```html
<!-- before --> <h1>Scheduling that <em class="font-serif">flows</em></h1>
<!-- after  --> <h1>Fill last-minute gaps in your clinic's calendar</h1>
```

Only write claims the page or the person already supports.

## numbering

Ordinals on things with no order: 01 Features, 02 Pricing, (003), §04.

- **Costs:** the reader looks for a sequence that is not there.
- **In code:** text nodes such as `01`, `(02)`, `[03]`, `04 /`, or `String(i + 1).padStart(2, '0')` over a list.
- **Test:** shuffle the items. If nothing breaks, the numbers mean nothing.
- **Leave it when:** they are steps, ranks, chapters, a timeline, or items people refer to by number.
- **Cure:** delete the number and let the name stand. For real steps, use an `<ol>`.

## opacity

Text made quieter by making it see-through, until there are nine nearly identical greys.

- **Costs:** people cannot read it. Small print at 40% white is a decision to not be read.
- **In code:** `text-white/60`, `text-black/50`, `color: rgba(…, .5)`, `opacity: .6` on text, `text-zinc-500` on near-black.
- **Measure it:** body text needs a contrast of at least 4.5:1, and large text (24px, or 18.7px bold) at least 3:1. Blend the alpha over the real background first.
- **Leave it when:** the control is disabled, or it is a scrim, shadow or decoration and not text. A second solid text color that passes contrast is a choice, not this habit.
- **Cure:** one solid ink. Build order with size, weight and position. If a second tone is truly needed, use one solid color that passes.

```css
/* before */ .sub { color: rgb(255 255 255 / .6) } .note { color: rgb(255 255 255 / .35) }
/* after  */ .sub { color: inherit; font-size: 1.125rem } .note { color: inherit; font-size: .875rem }
```

## radius

One corner value on a box and on everything inside it, so inner corners bulge and the gap thickens at each turn.

- **Costs:** little on its own, but it makes a careful layout look unfinished.
- **In code:** parent and child with the same `rounded-*` and padding between them.
- **Leave it when:** padding is as large as the outer radius or larger (the corners no longer relate), or the inner thing is a pill or circle by nature.
- **Cure:** inner radius = outer radius − padding, never below 0.

```css
.card { --r: 24px; --p: 8px; border-radius: var(--r); padding: var(--p); }
.card > .inner { border-radius: max(0px, calc(var(--r) - var(--p))); }
```

## serif

A condensed display serif, enormous and centered, tracked in until its letters touch. Often Instrument Serif.

- **Costs:** word shapes break up, and the page borrows someone else's personality.
- **In code:** `Instrument Serif`, `tracking-tighter`, `letter-spacing` of −0.04em or tighter. The spacing half of this habit applies to a sans headline too, if its letters touch.
- **Leave it when:** the face belongs to the brand or the subject and its letters do not collide. The typeface is not at fault. Reaching for it by default is.
- **Cure:** go back to the spacing it was drawn with, and tighten by eye until even, never until touching. Mostly that is between 0 and −0.02em. Then say why this face suits this subject. If you cannot, use the project's own face, or suggest alternatives and let the owner choose.

## tag

A small capsule announcing what the page could have said: "✨ Introducing 2.0 →", or a row of chips reading Fast, Secure, AI-native.

- **Costs:** the first thing read is a label, and qualities are claimed instead of shown.
- **In code:** `rounded-full` with small text and `px-3 py-1`, above an `h1` or on every card. `Sparkles` icons.
- **Leave it when:** it carries a state or does a job: Paid or Overdue on an invoice, a filter you can remove, a count, a category you can click.
- **Cure:** if it is news, write the news in a sentence and link it. If it is a quality, delete the chip and let the product show it.

```html
<!-- before --> <span class="pill">✨ New: Slack integration →</span>
<!-- after  --> <p>Fieldnote now posts summaries to Slack. <a href="/slack">See how it works</a></p>
```

---

# Behavior habits

You need the code or the running page to judge these. Test by doing what a visitor would do.

## accordion

Shut in one frame, open in the next, with everything below thrown down the page.

- **In code:** `{open && <Answer/>}`, toggled `hidden` or `display: none`, a bare `<details>`, `transition: height` toward `auto` (which does not animate).
- **Leave it when:** the person asked for reduced motion, or the app is dense and used all day, where instant is a fair choice.
- **Cure:** first ask whether anything needs hiding. Three short answers can simply be shown. Otherwise keep the panel in the page and animate a grid row, which works at any content length.

```css
.panel { display: grid; grid-template-rows: 0fr; visibility: hidden; transition: grid-template-rows .25s ease, visibility .25s; }
.panel[data-open="true"] { grid-template-rows: 1fr; visibility: visible; }
.panel > div { overflow: hidden; min-height: 0; } /* put padding on something inside this div */
@media (prefers-reduced-motion: reduce) { .panel { transition: none; } }
```

`visibility: hidden` keeps closed answers out of the tab order and away from screen readers. The trigger should be a `<button aria-expanded aria-controls>`.

## eclipse

A link jumps to a section and the heading ends up behind the sticky header.

- **In code:** a fixed or sticky header, in-page `#links`, and no `scroll-margin-top`, `scroll-padding-top` or `scroll-mt-*`.
- **Leave it when:** the link targets a section whose top padding is already taller than the header, so the heading clears it anyway.
- **Cure:** one line, using the header's real height plus a little air.

```css
html { scroll-padding-top: calc(var(--header-height, 72px) + 24px); }
/* or on each target: */ :is(h2, section)[id] { scroll-margin-top: 96px; }
```

Use one or the other, because the two add up. Check it by pressing each link, and at phone width if the header changes height.

## ghost

Two icons crossfading, both half there, like a photograph taken twice. Copy buttons are the usual place.

- **In code:** stacked icons that change only `opacity`.
- **Leave it when:** the swap is instant. That is plain, and it is fine.
- **Cure:** blur and shrink each icon as it leaves, and keep it under about 200ms.

```css
.swap { display: grid; }
.swap > * { grid-area: 1 / 1; transition: opacity .16s, filter .16s, transform .16s; }
.swap > [data-off] { opacity: 0; filter: blur(4px); transform: scale(.8); }
@media (prefers-reduced-motion: reduce) { .swap > * { transition: none; } }
```

While you are there: show the tick only after the copy has worked, not on the click.

## lag

The same delay before every tooltip in a toolbar, long after the reader has asked to see them.

- **In code:** each tooltip with its own timer, `transition-delay` on every tooltip, or a separate `TooltipProvider` around each one (they cannot share a warm-up, so each waits in full).
- **Leave it when:** there is a single tooltip with nothing near it. The first wait is right.
- **Cure:** wait once. While one is open, or just closed, show its neighbors at once with no animation. With Radix or shadcn, put one `TooltipProvider` around the app and leave `skipDelayDuration` above 0. Hand-rolled:

```js
let warmUntil = 0, timer;
function enter(tip) { const warm = performance.now() < warmUntil; tip.style.transitionDuration = warm ? '0ms' : ''; timer = setTimeout(() => show(tip), warm ? 0 : 400); }
function leave(tip) { clearTimeout(timer); if (isShown(tip)) { hide(tip); warmUntil = performance.now() + 300; } }
```

Tooltips must also open on keyboard focus.

## moat

A few pixels of nothing between a trigger and its card, which close the card on anyone who tries to cross.

- **In code:** a hover-shown panel with `margin-top`, `top: calc(100% + 8px)` or `mt-2`, closed on `mouseleave`, with nothing covering the gap.
- **Leave it when:** the panel opens on click, or holds nothing to reach.
- **Cure:** let the card own the gap. The card must be a child of the element that listens for hover.

```css
.menu { position: absolute; top: calc(100% + 8px); left: 0; } /* the parent is position: relative */
.menu::before { content: ""; position: absolute; inset: -8px 0 auto; height: 8px; }
```

A closing delay of 100 to 200ms helps diagonal paths. For keyboard users, open the card on `:focus-within` as well as `:hover`. Test by moving slowly from trigger to button.

## queue

The page slides in, stops, and only then does anything appear on it.

- **In code:** `AnimatePresence mode="wait"`, content delays equal to or longer than the page transition, `await animation.finished`, chained `onAnimationComplete`.
- **Leave it when:** the second motion depends on the first being over, such as a dialog closing before focus returns.
- **Cure:** start the content when the first motion is about 60% through. For a 500ms page, start at 300ms. Better still, ask whether the content needs its own entrance at all.

## vanish

A tab label that disappears as the highlight slides under it, because its color changes on its own clock.

- **In code:** a moving pill (`layoutId`, an animated `left` or `transform`) and labels with a separate `transition-colors`.
- **Leave it when:** the highlight does not slide, or the label is readable on both colors.
- **Cure:** lay a second copy of the labels, in the active color with the pill's background, exactly over the first, and clip it to the active tab. Move only the clip.

```html
<div class="tabs">
  <div class="row"><button>Day</button><button>Week</button></div>
  <div class="row over" aria-hidden="true"><span>Day</span><span>Week</span></div>
</div>
```
```css
.tabs { position: relative; width: max-content; }
.row { display: flex; }
.row > * { margin: 0; border: 0; padding: 8px 16px; font: inherit; background: none; }
.over { position: absolute; inset: 0; pointer-events: none; background: #111; color: #fff;
  clip-path: inset(0 var(--right, 50%) 0 var(--left, 0%) round 8px); transition: clip-path .25s ease; }
```

Set `--left` and `--right` in percent from the active tab's `offsetLeft` and `offsetWidth`. Both rows must share the same font, padding and border (buttons bring their own), or the letters will not line up.

Three details for real controls: keep `role="tab"` and `aria-selected` on the first row, give its buttons a `:focus-visible` outline with a positive `outline-offset` so the overlay does not hide it, and set the first position before turning the transition on, so the pill does not slide in as the page loads. If the track has padding, inset the overlay by the same amount.

## wash

Double-click a toggle and its label turns blue, as if it were being copied.

- **In code:** `<label>`, or clickable `div` and `span` tabs, with no `user-select: none`. Most browsers already protect a real `<button>`, but Safari may not, so the cure includes it.
- **Leave it when:** it is text a person might copy: paragraphs, prices, codes, errors, table cells. Never put it on `body`.
- **Cure:** controls only.

```css
button, [role="tab"], [role="switch"], label:has(input[type="checkbox"], input[type="radio"]) { -webkit-user-select: none; user-select: none; }
```

## yank

Each arrow key jerks the whole list while the highlight stays nailed to one spot.

- **In code:** `scrollIntoView()` with no options, or `block: 'start'` or `'center'`, called on every keypress. `scrollTop = index * rowHeight`.
- **Leave it when:** it runs once, to bring the current item into view as the list opens.
- **Cure:** move the highlight and hold the list still.

```js
option.scrollIntoView({ block: 'nearest' }); // scrolls only when the row is out of view
```

If the active row sits hard against the edge, a little `scroll-padding-block` helps. Leave it out when the list shows an exact number of whole rows. Skip smooth scrolling here, since it falls behind a held key.
