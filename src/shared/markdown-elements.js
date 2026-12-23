// Counts what a Markdown text is made of. No browser APIs.

const FENCE = /^(```|~~~)[^\n]*\n[\s\S]*?(?:^\1[^\n]*$|(?![\s\S]))/gm;
const count = (text, pattern) => (text.match(pattern) ?? []).length;

/** Elements that have their own glass colour, in the order of the colours. */
export const GLASS = ['headings', 'lists', 'quotes', 'code', 'links'];

export function countElements(text) {
  // Signs inside a code block are code, not Markdown.
  const prose = text.replace(FENCE, '');
  const lists = count(prose, /^\s*(?:[-*+]|\d+[.)])\s/gm);
  return {
    headings: count(prose, /^#{1,6}\s/gm),
    lists,
    quotes: count(prose, /^\s*>/gm),
    code: count(text, FENCE) + count(prose, /`[^`\n]+`/g),
    links: count(prose, /\[[^\]\n]*\]\([^)\n]+\)/g),
    images: count(prose, /!\[[^\]\n]*\]\([^)\n]+\)/g),
    tasks: count(prose, /^\s*[-*+]\s+\[[ xX]\]\s/gm),
    lines: text ? text.split('\n').length : 0,
    words: count(text, /\S+/g),
    characters: text.length,
  };
}

/** Shares of the five colours, 0–1 in total. An empty document gets all of them equally. */
export function mixGlass(elements) {
  // A square root keeps a rare element visible next to a hundred list items.
  const weights = GLASS.map((name) => Math.sqrt(elements[name]));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  return weights.map((weight) => (total ? weight / total : 1 / GLASS.length));
}
