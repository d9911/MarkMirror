import { t } from '../../../shared/i18n/index.js';
import { countElements, GLASS } from '../../../shared/markdown-elements.js';
import { MarkdownParser } from '../domain/markdown-parser.js';

const SYNC_PAUSE_MS = 100;
const EXTRA_COUNTS = ['images', 'tasks'];

const escapeHtml = (text) => text.replace(/[&<>"]/g, (sign) => `&#${sign.charCodeAt(0)};`);

/** Colours the marks of a Markdown text. The text itself is escaped first, so its HTML is shown, not run. */
function highlightMarks(text) {
  return escapeHtml(text)
    .replace(/^(#{1,6}\s.+)$/gm, '<b class="glass-headings">$1</b>')
    .replace(/^(\s*)([-*+]|\d+[.)])(\s)/gm, '$1<b class="glass-lists">$2</b>$3')
    .replace(/^(&#62;.*)$/gm, '<span class="glass-quotes">$1</span>')
    .replace(/(`[^`\n]+`|^```.*$)/gm, '<span class="glass-code">$1</span>')
    .replace(/(!?\[[^\]\n]*\]\([^)\n]+\))/g, '<span class="glass-links">$1</span>');
}

/** The other side of the mirror: the finished page, the source text and the figures of the document. */
export class PreviewPanel {
  constructor({ plainTextContainer, htmlContainer, statsContainer, syncScroll, zoom, useExternalParser, showMarkdownHighlight }) {
    this.plainText = plainTextContainer;
    this.html = htmlContainer;
    this.stats = statsContainer;
    this.options = { syncScroll, useExternalParser, showMarkdownHighlight };
    this.parser = new MarkdownParser();
    this.lastContent = '';
    this.isSyncing = false;
    this.syncPair(this.plainText, this.html);
    this.syncPair(this.html, this.plainText);
    this.updateZoom(zoom);
  }

  updatePreview(content) {
    this.lastContent = content;
    this.updateStats();
    this.updatePlainText();
    this.updateHTML();
  }

  updateStats() {
    const elements = countElements(this.lastContent);
    const items = [
      ...['lines', 'words'].map((name) => [name, t(name), '']),
      ...GLASS.map((name) => [name, t(name), `glass-dot glass-${name}`]),
      ...EXTRA_COUNTS.filter((name) => elements[name]).map((name) => [name, t(name), '']),
    ];
    this.stats.replaceChildren(
      ...items.map(([name, label, className]) => {
        const item = document.createElement('li');
        item.className = className;
        const figure = document.createElement('b');
        figure.textContent = elements[name];
        item.append(`${label} `, figure);
        return item;
      }),
    );
  }

  updatePlainText() {
    if (this.options.showMarkdownHighlight) this.plainText.innerHTML = highlightMarks(this.lastContent);
    else this.plainText.textContent = this.lastContent;
  }

  updateHTML() {
    this.html.innerHTML = this.render(this.lastContent);
    if (typeof hljs !== 'undefined') this.html.querySelectorAll('pre code').forEach((block) => hljs.highlightElement(block));
  }

  /** Markdown to clean HTML. */
  render(content) {
    const html = this.options.useExternalParser && typeof marked !== 'undefined' ? marked.parse(content) : this.parser.parse(content);
    return typeof DOMPurify === 'undefined' ? html : DOMPurify.sanitize(html);
  }

  syncPair(source, target) {
    source.addEventListener('scroll', () => {
      if (!this.options.syncScroll || this.isSyncing) return;
      this.pauseSync();
      const room = source.scrollHeight - source.clientHeight;
      this.setScroll(target, room > 0 ? source.scrollTop / room : 0);
    });
  }

  /** The panel that follows must not answer with a scroll of its own. */
  pauseSync() {
    this.isSyncing = true;
    clearTimeout(this.syncTimer);
    this.syncTimer = setTimeout(() => {
      this.isSyncing = false;
    }, SYNC_PAUSE_MS);
  }

  setScroll(element, position) {
    element.scrollTop = (element.scrollHeight - element.clientHeight) * position;
  }

  scrollToPosition(position) {
    this.pauseSync();
    this.setScroll(this.plainText, position);
    this.setScroll(this.html, position);
  }

  setScrollSync(enabled) {
    this.options.syncScroll = enabled;
  }

  updateZoom(zoom) {
    for (const element of [this.html, this.plainText]) element.style.setProperty('--zoom', zoom / 100);
  }

  toggleParser(useExternal) {
    this.options.useExternalParser = useExternal;
    this.updateHTML();
  }

  toggleMarkdownHighlight(enabled) {
    this.options.showMarkdownHighlight = enabled;
    this.updatePlainText();
  }

  getHTMLContent() {
    return this.html.innerHTML;
  }
}
