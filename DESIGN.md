# Long View: the design

**Farrow Hill Planning**, a small financial planning practice in Edinburgh. The business is invented.

## The idea

A plan starts with a question, and the question is about a life. So the first screen has no charts and nobody shaking hands. It has one pen line along the top of a hill, with the things money is usually for standing on it: a cottage, four pairs of growing boots, a loaded bicycle, a hammock, a bench beside a young tree. A small flag walks along the line and says the answer out loud. The rest of the site is written in the same pen: it underlines, circles, crosses out and measures.

It should read like a letter from somebody clever and kind. When a sentence sounds like a bank, it is wrong.

## Colours

| Token | Value | Role |
|---|---|---|
| `--paper` | `#ECE9F2` | First light. The page, and the exact colour of the sky in the photographs |
| `--ink` / `--dark` | `#2C1A3B` | Aubergine. The pen, the type, the foot of every hill |
| `--soft` / `--muted` | `#43324F` / `#655671` | Reading text, and small text on paper only |
| `--accent` (mint) | `#A9E3C4` | The flag, and everything the flag marks: Book, lengths, the chosen day, the closing section. The owner can change it |
| `--rose` (dusk) | `#D9A7A0` | Used once, behind the crossed-out list |

Mint always means "this one". It is never decoration.

## Type

- **Petrona**, light and very large, close-set. Weights 300 to 400, never bold. It asks and answers.
- **Geologica** for everything that is read, 15 px and up.
- Emphasis is a pen stroke under a word (`*asterisks*` in the dashboard). No italics, no capitals.

## Composition

1. **First screen.** Headline in the sky, the line of years under it, the hill below with the practical part: two sentences, Book, length and price.
2. **You pay us for the meeting.** Two sentences on aubergine. The hill simply continues.
3. **How it goes** is four hills, one behind the other, and each name is set along its own crest. You read from the bottom, because that is where you stand.
4. **Fees, drawn to scale.** Each pen line is as long as its meeting. The lengths come from the booking system, so the drawing cannot be wrong.
5. **Bring it untidy.** A kitchen table seen from above, a pen loop round each thing. On phones the table is taken apart, plank by plank.
6. **What we don't do**, crossed out by hand on dusk rose.
7. **Questions** beside a dry stone wall with the boots drawn on top. **Book** on mint, with the thing you chose drawn large. **Visit** with the window seat and the whole week.

## Signature

The line of years (`src/components/YearLine.tsx`). Drag the handle, press Sooner or Later, or use the arrow keys. Things you have passed are inked, things ahead are faint, and the one you stop at is tinted. The answer goes with you: the closing section repeats it, and it is written into the note of the booking, where you can change it.

The hill's edge, the drawing and the handle all follow one curve (`src/content/ridge.ts`, made by `masters/financial-planning-long-view/make/ridge.mjs`). That is why the boots stand on the ground. The drawing itself was traced from an AI-generated pen drawing and re-set thing by thing along the curve (`make/trace.mjs`, `make/life.mjs`). The flag looks for its own height at every stop, so that it never covers the headline.

## Motion

One movement when the page opens: the flag walks from the cottage to the bicycle. After that, only what the visitor moves. With reduced motion everything stands in its place from the start. Nothing waits for scrolling to appear.

## What not to do

- No coins, jars, plants, rising lines, handshakes or skylines.
- No numbers about money except the fee of a meeting. No returns, savings, growth or "clients helped".
- No shadows, rounded corners, cards, icons in rows or labels over headings.
- Do not change `--paper` without grading the photographs again (`make/grade.mjs`).
- Do not put another photograph behind the hill names or the pen loops without measuring it: both follow the outlines in these pictures. With your own picture the loops are left out and the notes become a plain list.

## Review rounds

**Round 1, first screen, every stop at seven sizes.** Weakest: the flag covered the headline at three of five stops, the cottage's smoke ran through a word, "Booka meeting" lost its space, the bench sat half outside on phones. The flag now plans its height against the real lines of the headline, and the line slides under a fixed screen on phones and tablets.

**Round 2, whole page.** Weakest: hill names too faint on two slopes, notes on the table touching their loops, phone fees in a confusing order, thin strikes, an empty footer. All redrawn.

**Round 3, whole page again and the booking window.** Weakest: the booking window looked like any form, and on phones the pen loops missed their objects. The window got the flag as its step marker and its summary, ruled fields, the fee lines, and the whole line inked when the request is sent.

**Round 4, measured.** Every word over a photograph was measured against the pixels under its letters. Two failed: white text on the second hill, and the first words beside the mug, which lay in its shadow. The hills were graded apart and the shadow was shortened. Small laptops got wider hill texts, and the phone menu got the bicycle.

Score after round 4: 9/10. Weakest point: on phones you see one or two things at a time, so the sweep of a whole life along one hill, which makes the first screen on a desk, has to be discovered by dragging.
