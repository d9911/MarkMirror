import en from './en.js';
import es from './es.js';
import ru from './ru.js';

const DICTIONARIES = { ru, en, es };
const STORAGE_KEY = 'markMirrorLanguage';
const RUSSIAN_READERS = ['ru', 'uk', 'be', 'kk'];

const isSupported = (language) => Object.hasOwn(DICTIONARIES, language ?? '');

/** ?lang= in the link, then the saved choice, then the browser language. */
function pickLanguage() {
  const query = new URLSearchParams(location.search).get('lang');
  if (isSupported(query)) return query;
  const saved = localStorage.getItem(STORAGE_KEY);
  if (isSupported(saved)) return saved;
  const browser = (navigator.language || 'en').slice(0, 2).toLowerCase();
  if (RUSSIAN_READERS.includes(browser)) return 'ru';
  return browser === 'es' ? 'es' : 'en';
}

let current = pickLanguage();

export const getLanguage = () => current;

/** Text in the current language; `{name}` is replaced with a value. */
export function t(key, values = {}) {
  const text = DICTIONARIES[current][key];
  if (text === undefined) throw new Error(`No translation: ${key}`);
  return text.replace(/\{(\w+)\}/g, (_, name) => values[name]);
}

/** Translates elements marked with data-i18n, data-i18n-title, data-i18n-placeholder and data-i18n-aria-label. */
export function translatePage(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  for (const name of ['title', 'placeholder', 'aria-label']) {
    root.querySelectorAll(`[data-i18n-${name}]`).forEach((element) => {
      element.setAttribute(name, t(element.getAttribute(`data-i18n-${name}`)));
    });
  }
}

export function setLanguage(language) {
  current = language;
  localStorage.setItem(STORAGE_KEY, language);
  document.documentElement.lang = language;
  document.title = t('pageTitle');
  document.querySelector('meta[name="description"]').content = t('pageDescription');
  translatePage();
  dispatchEvent(new CustomEvent('markMirrorLanguageChanged', { detail: { language } }));
}
