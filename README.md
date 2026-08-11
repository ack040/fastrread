# Fast Reads

A speed-reading app. Instead of moving your eyes across a page, the text comes
to you: one word at a time, in the same spot, at a speed you choose.

Live at **https://ack040.github.io/fastrread/** (once GitHub Pages is enabled —
see below).

No build step, no dependencies, no server. Plain HTML, CSS and JavaScript, and
it works offline once opened.

## What it does

- **Fixed-point reading (RSVP).** Words are flashed in place, so the eyes never
  move and never jump backwards.
- **The pivot letter.** For every word there is a point slightly left of the
  middle where the eye lands most efficiently. That letter is coloured and held
  at exactly the same spot on screen, so nothing has to be re-aimed.
- **100–1000 wpm**, changeable mid-sentence with a slider, ± buttons, presets,
  or the arrow keys.
- **A speed that means what it says.** Punctuation pauses are paid for out of
  the time budget instead of added on top, so a text set to 400 wpm really does
  average 400 — the pauses only shift time towards the ends of sentences.
- **1, 2 or 3 words per flash**, never straddling a full stop.
- **Sentence context** under the word, always or only when paused.
- **Full-text view** — read it as ordinary text, and tap any word to start the
  flow from there.
- **Remembers where you stopped** in every text, and marks the ones you finished.
- **Paste your own text** — saved on the device, deletable, with undo.
- Text size, typeface, light/dark theme, and an ease-in that starts each play a
  few words slowly.
- Installable as an app on phones, and works with no connection.

## Controls

| | |
|---|---|
| Tap the word area | play / pause |
| Swipe left / right on it | skip a sentence |
| `Space` | play / pause |
| `←` `→` | one flash back / forward |
| `Shift` + `←` `→` | one sentence back / forward |
| `↑` `↓` | ±25 wpm |
| `R` | back to the start |
| `Esc` | back to the library |

## Adding texts

Fourteen texts ship with the app: six Dutch (A2–C1), three English and five
Turkish. All of them live in [`texts.js`](texts.js) as one array. Append an
object:

```js
{
  id: "nl-something",              // unique and permanent — it keys the saved position
  title: "Iets interessants",
  lang: "nl",                      // "nl" | "en" | "tr" | "other" — drives the filter chips
  level: "B1",                     // free-form badge
  tag: "One line shown under the title",
  body: `First paragraph.

Second paragraph — blank lines separate paragraphs.`
}
```

Word counts, time estimates, sentence splitting and paragraph breaks are all
derived at load time, so nothing else needs touching. After changing `texts.js`,
bump the `?v=` in `index.html` and the `CACHE` name in `sw.js` so the service
worker serves the new file instead of the cached one.

## How the timing works

`app.js` turns a text into words tagged with their sentence and paragraph, then
groups them into the units that get flashed. Each group gets a **beat count** —
a holding time expressed as a multiple of the base word time, so it does not
depend on the current speed:

- one beat per word in the group;
- longer-than-average words get up to 50% more;
- a comma, dash or colon at the end adds 40–60%;
- a full stop adds 90%, and the end of a paragraph another 40%.

The beats are summed once per text and scaled so the total matches
`words ÷ wpm`. Changing the speed mid-text just rescales the same schedule, and
the "time left" figure stays exact.

## Running it locally

Any static server will do:

```sh
npx http-server -p 8000 -c-1 .
# then open http://127.0.0.1:8000
```

Opening `index.html` straight from the filesystem also works, minus the service
worker.

## Deploying

GitHub Pages, from the repository root: **Settings → Pages → Source: Deploy from
a branch → `main` / `(root)`**. The `.nojekyll` file stops Jekyll from touching
anything.

## Files

| | |
|---|---|
| `index.html` | all six screens |
| `app.js` | the engine: tokenising, chunking, timing, transport, storage |
| `texts.js` | the text library — the only file you need to touch to add reading material |
| `style.css` | theme tokens, light/dark, layout |
| `sw.js` | offline cache |
| `scripts/make-icons.py` | regenerates `icons/` (pure stdlib, no Pillow) |

## A note on the claims

Speed reading does not multiply comprehension by five. What a display like this
removes is real — eye movement and backward jumps — but it also removes the
ability to go back when a sentence turns out to mean something else. It works
well as a pacer: set it slightly above comfortable and let it pull you along.
The first text in the library goes into this properly.

---

RockStonePebble Studios
