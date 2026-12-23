Apply this design to the interface I describe next. Keep the existing behaviour and texts; change only the presentation.

# Kaleidoscope mirror

## Idea

The interface has two sides that reflect each other: the source on the left, the result on the right, a mirror between them. Above them a kaleidoscope of coloured glass is built from the content itself: every kind of content adds shards of its own colour. The kaleidoscope and the mirrored word are the loud part; the working area is calm and flat.

## Colours

Five colours of glass, each with one meaning everywhere: in the kaleidoscope, in the source, in the result and in the counters.

| Glass | Shard | Text, light theme | Text, dark theme | Meaning in MarkMirror |
| --- | --- | --- | --- | --- |
| Ruby | #ff4d6d | #bd1a3d | #ff7d93 | headings |
| Amber | #ffb52e | #855200 | #ffc04f | lists |
| Leaf | #23c48e | #08704e | #45d9a5 | quotes |
| Sky | #3d9bff | #125cb8 | #77b8ff | code |
| Violet | #a96bff | #7030cc | #c79dff | links |

| Base | Light | Dark |
| --- | --- | --- |
| Page | #f1edfb | #17102b |
| Panel | #ffffff | #1f1739 |
| Well, hover | #e6dff5 | #2a204b |
| Line | #cfc4e8 | #3b2f63 |
| Control edge | #7d6ea6 | #8274ab |
| Ink | #1e1436 | #f4f0ff |
| Muted | #5a4d7c | #bcb0da |

The main button and the chosen item are filled with ink. The glass colours never paint a control: they mean content.

## Typography

- The word: Unbounded, weight 900, Latin only. Its size fills the width of the page.
- Interface and result: Onest, body 16px/1.5, titles 19–20px weight 700, buttons weight 600. The first heading of the result is 2.125em, weight 700, tracking -0.02em.
- Source: Martian Mono, 14px/1.75, width axis 75%.
- All three are SIL OFL and hosted with the project. Sentence case, no uppercase labels.

## The mirrored word

A word of four or five letters stands twice in one line: the second copy is flipped with `scaleX(-1)`, and both meet in the middle. On a phone the copy lies under the word, flipped with `scaleY(-1)` at half opacity. The word is decoration and is hidden from screen readers; the real name of the product is a small title in the corner.

## Layout

- Top row: the name on the left, language and theme on the right. Then the word, one centred sentence on a panel, a row of tools: files on the left, panels on the right.
- The working area is as high as the window and has two equal panels with a gap of 16px. In the gap runs a 2px line with the five colours of glass: the axis of the mirror.
- Shapes are mirrored too: the left panel has 40px corners on its outer side and 6px at the axis, the right one the other way round. Buttons on the left have corners 16px 5px, on the right 5px 16px.
- Below 768px one side is shown at a time, with two large tabs.
- Footer: years on the left, a small icon in the centre, the author on the right.

## Background

A WebGL fragment shader without libraries behind the first screen. The picture is symmetrical about the axis of the word and folded into twelve sectors of 30 degrees. Inside a sector lie Voronoi shards with a dark lead line between them in the dark theme and a white one in the light theme; one side of a shard is lit, the other is in the shade.

- A shard takes one of the five colours at random; the chances are the square roots of the numbers of elements in the content.
- Dark theme: glass at about 60% brightness. Light theme: glass mixed with 42–64% white.
- The chamber turns slowly by itself and a little more with every change of the content.
- The lower 38% of the picture melts into the page.
- At most 24 frames per second, 75% of the screen resolution, less on a slow device. It stops outside the screen and in a hidden tab, and stands still with reduced motion.

## Motion

Only answers to actions: a pressed button shrinks to 96%, a notice opens from its middle like two halves of a reflection. Nothing appears on scroll.

## Scrollbar

With a mouse the page scrollbar is a glass prism, a 22px diamond that turns by 180 degrees on the way down. Above it stays an 8px spectrum of the five colours, below it a 2px line. The native scrollbar is hidden only while the prism is visible; touch screens keep the native one.

## Accessibility

- Text contrast of at least 4.5:1, control edges 3:1, targets of 44px, a 3px focus outline in ink.
- Colour never works alone: every counter has a name, every element of the source keeps its Markdown sign.
- The two panels, the tabs, the settings and the search work from the keyboard.
