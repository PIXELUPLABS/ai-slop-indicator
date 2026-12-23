---
name: design-slop
description: Find and fix AI design slop in websites, apps and UI code, using twenty named habits from The Almanack of AI Design Slop (pill badges above headlines, cards in cards, faded grey text, sloped serif words, fake dashboards, 01/02/03 labels, snapping accordions, headings hidden behind sticky headers and more). Use this whenever someone says a design looks AI-generated, vibe-coded, generic, templated, cluttered or "off", asks to make a page look more human, polished or professional, wants a landing page, component or screenshot reviewed or critiqued, or asks for slop to be checked, scored, removed or cured. Also use it while building or restyling any landing page, marketing site or interface, so the habits never get in.
---

# Design slop

Slop is a design choice nobody made. It arrives because a component was nearby or because the last page had one, and it costs the reader something: a slower read, a lost place, a message buried under decoration.

The twenty habits below come from [The Almanack of AI Design Slop](https://ai-design-slop.vercel.app), by Pixelup. Each has a page there with a specimen, at `https://ai-design-slop.vercel.app/#<habit>`, which is handy when someone wants to see what a name means. The goal is a page that is easier to read and use. It is not a page with every pill deleted.

## The one test

For anything you suspect, ask: **if this were removed or made plain, what would the reader lose?**

- Nothing: it is slop. Cure it.
- Something real: it is design. Leave it, and do not report it.

A matching pattern is only a reason to look. Numbers on three real steps, a path in a file browser, an italic book title and a border around a separate thing are all doing work. False alarms cost more than misses here: one wrong finding and the person stops trusting the other nine.

## The twenty habits

Page habits can be judged from a screenshot, markup or a live page.

| Habit | Sign | Cure |
|---|---|---|
| breadcrumb | `~/path`, `// comment` or `</>` on a page that is not code | Say it in plain words |
| container | Bordered boxes inside bordered boxes | Group with space, box only what is separate |
| diagram | Boxes, arrows and glowing dots instead of an explanation | Write the sentence it avoids |
| filigree | Fake metrics, status dots, sparklines, window controls | One real number, and what it means |
| hairline | Rules between things already apart | Delete them all, restore the ones you miss |
| italic | One sloped serif word in a headline | A headline that stands upright on its own |
| numbering | 01, (02), §03 on things with no order | Names. Number only real sequences |
| opacity | Text made quiet by making it see-through | Smaller, not fainter |
| radius | Same corner on a box and the box inside it, with padding smaller than the corner | Inner = outer − padding |
| serif | Huge display serif squeezed until letters touch | The spacing it was drawn with, chosen for a reason |
| tag | Pill, sparkle or badge announcing instead of saying | Put the news in a sentence |

Behavior habits only show in use or in code.

| Habit | Sign | Cure |
|---|---|---|
| accordion | Panels snap from shut to open | Animate a grid row from 0fr to 1fr |
| eclipse | A link lands with its heading under the sticky header | `scroll-margin-top` |
| ghost | Two icons visible at once mid-swap | Small blur and scale, kept short |
| lag | Full delay before every tooltip in a row | Wait once, then show neighbors at once |
| moat | Hover card closes while the pointer crosses the gap | Bridge the gap with `::before` |
| queue | Content waits for the page transition to finish | Overlap them |
| vanish | Tab label unreadable as the highlight passes | Clip a second copy of the labels to the pill |
| wash | Double-clicking a control turns its label blue | `user-select: none` on controls only |
| yank | Arrow keys scroll the list, highlight stays put | `scrollIntoView({ block: 'nearest' })` |

`references/habits.md` has an entry for each: how to spot it in code, when to leave it alone, and a working fix. Read the entry before you report or fix a habit, because the "leave it" notes prevent most mistakes.

## Work out what is being asked

- **"Check", "review", "is this slop?"**: report only. Change nothing.
- **"Fix", "clean up", "make it better"**: find, then fix, then report what changed.
- **Building something new**: use the section on building, below.

## Checking

1. **See it before judging it.** Look at the real thing in whatever way you can: a screenshot, a browser, the running app. Code shows what was written; only the page shows what the reader gets. If it will not run, work from the code and say in the report that you did not see it. Read the headline and first screen the way a visitor would and note what the page is trying to say.

2. **Find suspects.** For code, run the scanner that sits in this skill's folder:

   ```bash
   node <this skill's folder>/scripts/scan.mjs <file or folder to check>
   ```

   It prints likely spots by habit with file and line. It has no dependencies and changes nothing. It reads patterns, not meaning, so expect some hits to be innocent, and expect to find things it missed: headlines, diagrams and fake metrics need a reader. Without Node, search using the "In code" notes in `references/habits.md`.

3. **Judge each one** with the test above. Open `references/habits.md` now and read the "Leave it when" line for every suspect: the table here is too short to judge from. Behavior habits need the interaction itself or the code that drives it. If you only have a picture, say those nine were not checked instead of guessing.

4. **Rank by harm to the reader**, not by how AI-looking it is:
   - **Gets in the way**: something cannot be read, reached or followed. Usually eclipse, moat, yank, vanish, and opacity below readable contrast.
   - **Hides the message**: the page is harder to understand. Usually diagram, filigree, tag, numbering, container.
   - **Surface**: it looks borrowed. Usually serif, italic, hairline, radius, ghost.

5. **Look up from the list.** Slop is rarely the only problem, and a page can lose every habit and still fail. Ask what a visitor would need next: is there anything to click, does it hold together on a phone, do the facts agree with each other, could the numbers be made up? Something like a missing sign-up button matters more than any habit here, so say it first.

### The report

Lead with the thing worth fixing first, in plain words. Use this shape, and drop any part that has nothing in it:

```markdown
**Slop count: N of 20 habits.** <One or two sentences: the honest verdict, and the single most useful change.>

## Bigger than slop
<Problems outside the twenty that would hurt more, if there are any.>

## Gets in the way
**<habit>** · <file:line, or where on the page>
<What the reader runs into.> → <The specific change, with the new copy, value or code.>

## Hides the message
...

## Surface
...

## Worth keeping
<One or two things that look like slop but earn their place, or that work well.>

Not checked: <what you could not judge, and why. Leave out things the page simply does not have.>
```

Count habits, not instances: twelve faded lines are one habit, listed once with all its places. If the page is clean, say so first, explain in a line each why the suspicious-looking parts are fine, and do not hunt for something to fill the gap.

Describe what is on the page. Do not claim an AI made it: people have these habits too, and you cannot tell from the outside. Be direct about the work and kind to whoever made it.

## Fixing

Fix in the order you ranked, within the project's own framework, tokens and components.

- **Cure the cause, not the symptom.** Deleting a pill that carried real news loses the news, so move it into a sentence. A headline that needed an italic word probably needs rewriting.
- **Never invent facts.** The cure for a fake dashboard is one real number, and you do not have it unless it is in the project or the person gives it to you. Use only claims already on the page, or cut the block and say what you need. The same goes for customers, quotes and dates.
- **Do not swap one habit for another.** Removing cards and adding dividers, or replacing a badge with an eyebrow label, moves the slop. Reach for space, size, weight, alignment and better words.
- **Keep what works.** Leave behavior, links, form fields, accessible names, focus styles and brand decisions intact. Respect `prefers-reduced-motion` in any motion you add.
- **Report dead controls.** Buttons that do nothing, inputs nothing reads and tabs that change no view are a large part of why a page feels vibe coded. List them and ask what each should do. Do not invent behavior to fill them.
- **Stay in scope.** If the cure needs a decision that belongs to them, such as a new typeface or a rewritten promise, make the smallest good change and offer the larger one.

Then check your own work: run the scanner again, look at the page again at desktop and phone width, and use anything interactive you touched. If you have no browser, say plainly that nobody has looked at it yet and name what to click through. The page should now be quieter **and** still say everything true that it said before. If it has become bland, you removed something that was doing a job, so put it back.

Finish with the changes grouped by habit, what you left alone on purpose, and anything you need from them.

## Building something new

Most slop comes from styling before there is anything to say. So settle three things first, from the brief or the project:

1. The one sentence the page must get across, in words the reader would use.
2. The one real thing you can show: a screenshot, a number, an example, the product itself.
3. One reason for each visual choice that belongs to this subject. "It looks premium" is not a reason. If the same page would suit any other company, keep going.

Then build with space, size and weight before adding any border, badge, icon or effect, and write in full sentences instead of labels. Use facts you were given. Where one is missing, leave a placeholder that is visibly unfinished on the page, mark dead links with a comment, and list both when you hand over. A made-up metric is the first habit on its way in.

Get the behavior right as you go: `scroll-margin-top` under a sticky header, accordions that open instead of snapping, inner corners calculated from outer ones, arrow keys that move the highlight.

Before showing it, run the check above on your own page and cure what you find. A clean scan only means none of twenty known patterns turned up. Whether the page looks made for this subject is still your judgment, so look for the choices you would have made for anyone: the default palette, three equal cards, copy that could sell something else.

Hand it over with a short summary: what the page says, what is still a placeholder, which facts you assumed, and what you have not seen or tested.
