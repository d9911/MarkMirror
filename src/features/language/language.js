import { getLanguage, setLanguage } from '../../shared/i18n/index.js';

/** The menu that switches the language of the interface. */
export function createLanguageMenu() {
  const trigger = document.getElementById('language-trigger');
  const menu = document.getElementById('language-options');
  const options = [...menu.querySelectorAll('[data-language]')];

  function show() {
    document.getElementById('language-current').textContent = getLanguage().toUpperCase();
    options.forEach((option) => option.setAttribute('aria-selected', String(option.dataset.language === getLanguage())));
  }

  function close(focus = false) {
    menu.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    if (focus) trigger.focus();
  }

  function open() {
    menu.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    options.find((option) => option.dataset.language === getLanguage()).focus();
  }

  trigger.addEventListener('click', () => (menu.hidden ? open() : close()));
  options.forEach((option, index) => {
    option.addEventListener('click', () => {
      setLanguage(option.dataset.language);
      show();
      close(true);
    });
    option.addEventListener('keydown', (event) => {
      const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
      if (event.key === 'Escape') close(true);
      else if (step) options.at((index + step) % options.length).focus();
      else return;
      event.preventDefault();
      event.stopPropagation();
    });
  });
  document.addEventListener('pointerdown', ({ target }) => {
    if (!trigger.contains(target) && !menu.contains(target)) close();
  });

  setLanguage(getLanguage());
  show();
}
