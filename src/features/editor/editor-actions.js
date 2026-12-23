import { t, translatePage } from '../../shared/i18n/index.js';
import { showNotice } from '../../shared/notice.js';

const STORAGE_KEY = 'editor.settings';
const DEFAULTS = { actionBarVisible: true, highlightColor: '#ffb52e' };

function loadSettings() {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') };
  } catch (error) {
    console.error('Editor settings are damaged, the defaults are used:', error);
    return { ...DEFAULTS };
  }
}

/** The bar under the text (paste, copy, erase) and its two settings. */
export function createEditorActions({ editor, bar }) {
  const visibleToggle = document.querySelector('input[name="actionBarVisible"]');
  const colorInput = document.querySelector('input[name="highlightColor"]');
  let settings = loadSettings();

  function apply() {
    visibleToggle.checked = settings.actionBarVisible;
    colorInput.value = settings.highlightColor;
    bar.hidden = !settings.actionBarVisible;
    document.documentElement.style.setProperty('--found', settings.highlightColor);
  }

  function set(next) {
    settings = { ...settings, ...next };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    apply();
  }

  async function paste() {
    try {
      editor.replaceSelectedText(await navigator.clipboard.readText());
      editor.focus();
      showNotice(t('pasted'));
    } catch (error) {
      console.error('Paste failed:', error);
      showNotice(t('pasteFailed'), 'error');
    }
  }

  async function copy() {
    const selection = editor.getSelectedText();
    try {
      await navigator.clipboard.writeText(selection || editor.getContent());
      showNotice(t(selection ? 'copiedSelection' : 'copiedAll'));
    } catch (error) {
      console.error('Copy failed:', error);
      showNotice(t('copyFailed'), 'error');
    }
  }

  function erase() {
    if (editor.getSelectedText()) {
      editor.replaceSelectedText('');
      showNotice(t('erased'));
    } else if (confirm(t('clearConfirm'))) {
      editor.setContent('');
      showNotice(t('cleared'));
    }
  }

  bar.querySelector('.paste-btn').addEventListener('click', paste);
  bar.querySelector('.copy-btn').addEventListener('click', copy);
  bar.querySelector('.clear-btn').addEventListener('click', erase);
  visibleToggle.addEventListener('change', () => set({ actionBarVisible: visibleToggle.checked }));
  colorInput.addEventListener('input', () => set({ highlightColor: colorInput.value }));
  translatePage(bar);
  apply();

  return { reset: () => set(DEFAULTS) };
}
