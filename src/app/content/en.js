export const sample = `# Two sides of one text

**Markdown** on the left, its *reflection* on the right. Change any word, and the mirror answers at once.

## Lists

- An item with **bold** text
- An item with *italics* and \`code\`
- An item with a ~~struck out~~ word

1. Open your own \`.md\` file
2. Download the finished page

- [x] Read the sample
- [ ] Write something of your own

## Quotes, links, images

> Every element of the text adds its own coloured glass to the kaleidoscope above.

[The project on GitHub](https://github.com/d9911/MarkMirror)

![MarkMirror logo](src/img/icon-192x192.png)

## Colours of the glass

| Markdown | Glass |
| --- | --- |
| \`# \` | ruby: headings |
| \`- \` | amber: lists |
| \`> \` | green: quotes |
| \`code\` | blue: code |
| \`[ ]( )\` | violet: links |

\`\`\`javascript
function reflect(text) {
  return [...text].reverse().join('');
}

reflect('MARK'); // KRAM
\`\`\`

<details>
<summary>Collapsible block</summary>
Its content stays hidden until you press it.
</details>

---

Delete this text and start your own. It is saved in your browser.
`;

export const help = `## Markdown

\`\`\`
# Heading
**bold**  *italic*  ~~struck out~~  \`code\`

- list item
1. list item
- [ ] task

> quote

[link](https://example.com)
![image](image.jpg)

| Column 1 | Column 2 |
| --- | --- |
| Cell | Cell |
\`\`\`

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| <kbd>Ctrl/⌘ + S</kbd> | Save in the browser |
| <kbd>Ctrl/⌘ + O</kbd> | Open a file |
| <kbd>Ctrl/⌘ + E</kbd> | Download .md |
| <kbd>Ctrl/⌘ + Shift + E</kbd> | Download .html |
| <kbd>Ctrl + F</kbd> | Search |
| <kbd>Ctrl + H</kbd> | Search and replace |
| <kbd>F1</kbd> | Help |
| <kbd>F2</kbd> | Statistics |
| <kbd>Esc</kbd> | Close the window |

## Statistics

MarkMirror counts the time of work, the characters typed and the Markdown used. The data stays in your browser only, and you can delete it in the statistics window.

## App

MarkMirror can be installed from the browser menu. After the first visit it works without the internet too.
`;
