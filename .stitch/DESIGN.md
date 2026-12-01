# Tushar & Satakshi

Design system taken from the printed invitation. Tokens live here so every screen stays one card, not a new theme.

## Vibe

A North Indian wedding card on a table. Warm uncoated paper, maroon line art, and a little watercolor. Quiet, formal, and floral. Not a nightclub, not a hotel brochure.

## Color

| Role | Hex | Use |
| --- | --- | --- |
| Paper | `#f7f2e8` | Card stock |
| Flap | `#fbf7f0` | The top sheet of the card |
| Table | `#e6dfd2` | Page behind the cards |
| Ink | `#6e2a34` | All text, rules, and line art |
| Ink soft | `#8a4450` | Secondary lines |
| Blush | `#e7b7c4` | Watercolor petals |
| Powder | `#d5e3f0` | Watercolor petals |
| Butter | `#f0e2b8` | Watercolor petals and kalash bands |
| Sage | `#d7e4cc` | Leaves, and the sheet peeking behind the card |

Pastel colors are fills only. Text is ink on paper.

## Type

- Names and the hosts, when they are written by hand on the card: Pinyon Script.
- Invitation line, address, and interface: Cormorant Garamond, italic for the printed lines.
- Blessing: Tiro Devanagari Hindi.

## Shape

Corners are square, like a cut card. Borders are a double hairline, inset, in ink. Shadows are soft and short, the shadow of paper on a table.

The page is drawn for a phone first. On a narrow screen the card is one column, the countdown is four cells, and the address sits in its own measure. From the small breakpoint up, the card gains the stacked sheets behind it and a wider line length.

## Motion

The top flap settles. Florals ease in. A procession frieze walks. Petals drift on the table, never on the type. Reduced motion keeps every state still and fully visible.

## What the card actually says

The cream floral card is the visual system only. This wedding is Tushar and Satakshi, hosted by Pradeep Sharma and Beena Sharma. Dinner is from 8pm on Sunday, 14 February 2027, at Dreamland Banquet, Sector-121, Gadhi Chukhandi Noida, near Tikona Park Parthla Bridge. All of that copy lives in `src/content/wedding.ts`.
