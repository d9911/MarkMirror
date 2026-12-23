// Features do not import each other; this file is the only place where they meet.
import { Analytics, AnalyticsPanel } from '../features/analytics/index.js';
import { createDesignPrompt } from '../features/design-prompt/index.js';
import { createEditor, createEditorActions } from '../features/editor/index.js';
import { createKaleidoscope } from '../features/kaleidoscope/index.js';
import { createLanguageMenu } from '../features/language/index.js';
import { PreviewPanel } from '../features/preview/index.js';
import { PWAManager } from '../features/pwa/index.js';
import { createPrismScrollbar } from '../features/scrollbar/index.js';
import { SearchReplace } from '../features/search-replace/index.js';
import { createTheme } from '../features/theme/index.js';
import { showCurrentYear } from '../shared/current-year.js';
import { FileHandler } from '../shared/file-handler.js';
import { t } from '../shared/i18n/index.js';
import { countElements, mixGlass } from '../shared/markdown-elements.js';
import { showNotice } from '../shared/notice.js';
import { Storage } from '../shared/storage.js';
import { getHelp, getSample } from './content/index.js';

const AUTO_SAVE_DELAY_MS = 1000;
const AUTO_SAVE_EVERY_MS = 30000;

/** Settings with a checkbox: its id, the name in the storage and what to do after a change. */
const TOGGLES = [
  ['auto-complete-toggle', 'autoComplete', (app, value) => app.editor.toggleAutoComplete(value)],
  ['sync-scroll-toggle', 'syncScroll', (app, value) => app.preview.setScrollSync(value)],
  ['use-external-parser-toggle', 'useExternalParser', (app, value) => app.preview.toggleParser(value)],
  ['embed-styles-toggle', 'embedStyles', () => {}],
  ['markdown-highlight-toggle', 'markdownHighlight', (app, value) => app.preview.toggleMarkdownHighlight(value)],
];

const byId = (id) => document.getElementById(id);

class MarkMirrorApp {
  constructor() {
    this.storage = new Storage();
    this.settings = { ...this.storage.getDefaultSettings(), ...this.storage.loadSettings() };
    this.fileHandler = new FileHandler();
    this.analytics = new Analytics();
    this.analyticsPanel = new AnalyticsPanel(this.analytics);
    this.lastContent = '';
    this.isSampleShown = false;
  }

  async start() {
    createLanguageMenu();
    this.kaleidoscope = createKaleidoscope();
    this.theme = createTheme({
      getTheme: () => this.settings.theme,
      onChange: (theme) => {
        this.editor?.updateTheme(theme);
        this.kaleidoscope.setTheme(theme);
      },
    });
    this.kaleidoscope.setTheme(this.theme.current());

    const wrapper = document.createElement('div');
    wrapper.className = 'editor-wrapper';
    byId('editor-container').prepend(wrapper);
    this.preview = new PreviewPanel({
      plainTextContainer: byId('plain-text-output'),
      htmlContainer: byId('html-output'),
      statsContainer: byId('document-stats'),
      syncScroll: this.settings.syncScroll,
      zoom: this.settings.previewZoom,
      useExternalParser: this.settings.useExternalParser,
      showMarkdownHighlight: this.settings.markdownHighlight,
    });
    this.editor = await createEditor(wrapper, {
      theme: this.theme.current(),
      autoComplete: this.settings.autoComplete,
      onChange: (content) => this.handleContentChange(content),
      onScroll: ({ percentage }) => this.settings.syncScroll && this.preview.scrollToPosition(percentage),
    });

    this.setUpFiles();
    this.setUpSettings();
    this.setUpPreviewWidth();
    this.setUpTabs();
    this.setUpHelp();
    this.setUpShortcuts();
    this.searchReplace = new SearchReplace(this.editor);
    this.actions = createEditorActions({ editor: this.editor, bar: byId('editor-actions') });
    byId('analytics-toggle').addEventListener('click', () => this.showAnalytics('analytics_open'));

    this.loadSavedContent();
    this.setUpAutoSave();
    addEventListener('markMirrorLanguageChanged', () => this.handleLanguageChange());

    this.pwaManager = new PWAManager();
  }

  // Document

  handleContentChange(content) {
    if (content === this.lastContent) return;
    this.analytics.trackContentChange(this.lastContent, content);
    this.lastContent = content;
    this.isSampleShown = false;
    this.showDocument();
    clearTimeout(this.autoSaveTimer);
    this.autoSaveTimer = setTimeout(() => this.saveContent(), AUTO_SAVE_DELAY_MS);
  }

  showDocument() {
    byId('char-count').textContent = t('characters', { count: this.lastContent.length });
    this.preview.updatePreview(this.lastContent);
    this.kaleidoscope.turn(mixGlass(countElements(this.lastContent)));
  }

  loadSavedContent() {
    const saved = this.storage.loadContent();
    if (saved) this.editor.setContent(saved);
    else this.showSample();
    this.showDocument();
  }

  showSample() {
    this.editor.setContent(getSample());
    this.isSampleShown = true;
  }

  handleLanguageChange() {
    // The untouched sample follows the language; the text of a person never changes.
    if (this.isSampleShown) this.showSample();
    this.showDocument();
  }

  saveContent() {
    // The sample is not saved, so the next visit can show it in another language.
    if (!this.isSampleShown) this.storage.saveContent(this.editor.getContent());
  }

  setUpAutoSave() {
    addEventListener('pagehide', () => this.saveContent());
    setInterval(() => this.saveContent(), AUTO_SAVE_EVERY_MS);
  }

  clearEditor() {
    if (!confirm(t('clearConfirm'))) return;
    this.editor.setContent('');
    this.saveContent();
    showNotice(t('cleared'));
  }

  // Files

  setUpFiles() {
    const input = byId('import-file');
    byId('import-btn').addEventListener('click', () => input.click());
    input.addEventListener('change', () => this.importFile(input));
    byId('export-md-btn').addEventListener('click', () => this.exportMarkdown());
    byId('export-html-btn').addEventListener('click', () => this.exportHTML());
    byId('clear-btn').addEventListener('click', () => this.clearEditor());
  }

  async importFile(input) {
    const [file] = input.files;
    if (!file) return;
    try {
      this.editor.setContent(await this.fileHandler.readFileAsText(file));
      this.analytics.trackImport(true, file.size, file.name);
      showNotice(t('imported', { name: file.name }));
    } catch (error) {
      console.error('Import failed:', error);
      this.analytics.trackImport(false);
      showNotice(t('importFailed'), 'error');
    }
    input.value = '';
  }

  exportMarkdown() {
    const content = this.editor.getContent();
    this.exportAs('md', content, 'exportedMd', (name) => this.fileHandler.exportMarkdown(content, name));
  }

  exportHTML() {
    const html = this.preview.getHTMLContent();
    this.exportAs('html', html, 'exportedHtml', (name) => this.fileHandler.exportHTML(html, name, this.settings.embedStyles));
  }

  exportAs(type, content, doneKey, save) {
    try {
      save(`markmirror-${new Date().toISOString().split('T')[0]}.${type}`);
      this.analytics.trackExport(type, true, content.length);
      showNotice(t(doneKey));
    } catch (error) {
      console.error('Export failed:', error);
      this.analytics.trackExport(type, false);
      showNotice(t('exportFailed'), 'error');
    }
  }

  // Settings

  setUpSettings() {
    const toggle = byId('settings-toggle');
    const panel = byId('settings-panel');
    const show = (isShown) => {
      panel.classList.toggle('hidden', !isShown);
      toggle.setAttribute('aria-expanded', String(isShown));
    };
    toggle.addEventListener('click', () => show(panel.classList.contains('hidden')));
    document.addEventListener('click', ({ target }) => {
      if (!panel.contains(target) && !toggle.contains(target)) show(false);
    });
    this.hideSettings = () => show(false);

    byId('theme-toggle').addEventListener('click', () => this.toggleTheme());
    byId('reset-settings').addEventListener('click', () => this.resetSettings());

    for (const [id, name, apply] of TOGGLES) {
      byId(id).addEventListener('change', ({ target }) => {
        this.analytics.trackSettingChange(name, this.settings[name], target.checked);
        this.settings[name] = target.checked;
        this.storage.saveSettings(this.settings);
        apply(this, target.checked);
      });
    }
    byId('preview-zoom').addEventListener('input', ({ target }) => {
      this.settings.previewZoom = Number(target.value);
      this.storage.saveSettings(this.settings);
      this.applyZoom();
    });
    this.showSettings();
  }

  showSettings() {
    for (const [id, name] of TOGGLES) byId(id).checked = this.settings[name];
    byId('preview-zoom').value = this.settings.previewZoom;
    this.applyZoom();
  }

  applyZoom() {
    byId('zoom-value').textContent = `${this.settings.previewZoom}%`;
    this.preview.updateZoom(this.settings.previewZoom);
  }

  toggleTheme() {
    const theme = this.theme.current() === 'dark' ? 'light' : 'dark';
    this.analytics.trackThemeChange(this.settings.theme, theme);
    this.settings.theme = theme;
    this.storage.saveSettings(this.settings);
    this.theme.refresh();
  }

  resetSettings() {
    if (!confirm(t('resetConfirm'))) return;
    this.settings = this.storage.getDefaultSettings();
    this.storage.saveSettings(this.settings);
    this.showSettings();
    for (const [, name, apply] of TOGGLES) apply(this, this.settings[name]);
    this.theme.refresh();
    this.actions.reset();
    this.analytics.trackFunctionUsage('settings_reset');
    showNotice(t('resetDone'));
  }

  // Panels

  setUpPreviewWidth() {
    const toggle = byId('preview-mode-toggle');
    toggle.addEventListener('click', () => {
      const isPhone = byId('html-output').classList.toggle('markdown-body--phone');
      toggle.setAttribute('aria-pressed', String(isPhone));
    });
  }

  /** On a narrow screen only one side of the mirror is visible. */
  setUpTabs() {
    const tabs = [...document.querySelectorAll('.tab-btn')];
    const show = (name) => {
      byId('main-content').dataset.side = name;
      tabs.forEach((tab) => tab.setAttribute('aria-pressed', String(tab.dataset.tab === name)));
    };
    tabs.forEach((tab) => tab.addEventListener('click', () => show(tab.dataset.tab)));
  }

  setUpHelp() {
    const modal = byId('help-modal');
    byId('help-toggle').addEventListener('click', () => {
      byId('help-content').innerHTML = this.preview.render(getHelp());
      modal.showModal();
    });
    byId('close-help').addEventListener('click', () => modal.close());
    modal.addEventListener('click', ({ target }) => target === modal && modal.close());
  }

  showAnalytics(action) {
    this.analyticsPanel.show();
    this.analytics.trackFunctionUsage(action);
  }

  setUpShortcuts() {
    document.addEventListener('keydown', (event) => {
      const isCommand = event.ctrlKey || event.metaKey;
      const action =
        // event.code names the key itself, so the shortcuts work with any keyboard layout.
        (isCommand && { KeyS: 'save', KeyO: 'open', KeyE: event.shiftKey ? 'html' : 'md' }[event.code]) ||
        { F1: 'help', F2: 'analytics', Escape: 'close' }[event.key];
      if (!action) return;
      if (action !== 'close') event.preventDefault();
      ({
        save: () => {
          this.saveContent();
          showNotice(t('saved'));
        },
        open: () => byId('import-file').click(),
        md: () => this.exportMarkdown(),
        html: () => this.exportHTML(),
        help: () => !byId('help-modal').open && byId('help-toggle').click(),
        analytics: () => this.showAnalytics('analytics_hotkey'),
        close: () => {
          this.hideSettings();
          this.analyticsPanel.hide();
        },
      })[action]();
    });
  }

  /** Used by the install and shortcut code of the app. */
  showMessage(message) {
    showNotice(message);
  }
}

showCurrentYear();
createPrismScrollbar();
createDesignPrompt({ translate: t });

const app = new MarkMirrorApp();
window.app = app;
app.start().catch((error) => {
  console.error('MarkMirror did not start:', error);
  showNotice(t('startFailed'), 'error');
});
