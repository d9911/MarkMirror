import { t } from '../../shared/i18n/index.js';

const COLORS = { dark: '#17102b', light: '#f1edfb' };

/** Applies the theme to the page. `getTheme` returns the chosen one: light, dark or auto. */
export function createTheme({ getTheme, onChange }) {
  const button = document.getElementById('theme-toggle');
  const system = matchMedia('(prefers-color-scheme: dark)');

  const current = () => (getTheme() === 'auto' ? (system.matches ? 'dark' : 'light') : getTheme());

  function show() {
    const theme = current();
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = COLORS[theme];
    const label = t(theme === 'dark' ? 'toLight' : 'toDark');
    button.title = label;
    button.setAttribute('aria-label', label);
  }

  function refresh() {
    show();
    onChange(current());
  }

  system.addEventListener('change', () => getTheme() === 'auto' && refresh());
  addEventListener('markMirrorLanguageChanged', show);
  show();
  return { current, refresh };
}
