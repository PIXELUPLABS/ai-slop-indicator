# The Almanack of AI Design Slop

A dictionary of twenty AI design habits, with specimens, cures and cross-references. By Pixelup.

The whole book is one static file, `index.html`, with no build step and no dependencies apart from Google Fonts.

## Run it locally

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.

## Controls

- Drag a page or use the arrow keys to turn it.
- Press a letter to open its entry.
- Press K to kill the slop in every specimen at once.

## Use it on your own designs

The book is also a skill for Claude Code and other coding agents. It finds the twenty habits in your pages, says which ones are really hurting the reader, and fixes them if you ask. It leaves a pattern alone when it is doing a job.

Install it in your project:

```bash
npx skills add PIXELUPLABS/ai-slop-indicator
```

Or copy the folder [`skills/design-slop`](skills/design-slop) into `~/.claude/skills/`.

For the Claude app, zip that folder and upload it where you manage your skills.

Then ask in your own words:

- "Is this landing page AI slop? Be honest."
- "Clean up `src/Hero.tsx`, it looks vibe coded."
- "Build me a landing page for a pottery studio that doesn't look generated."

A review changes nothing. The skill edits files only when you ask it to fix or build something.

The scanner inside also works by itself, with Node and nothing else:

```bash
node skills/design-slop/scripts/scan.mjs path/to/your/src
```

It points at places to look. It does not give verdicts.
