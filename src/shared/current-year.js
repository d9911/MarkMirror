/** Keeps the last project year in the footer up to date. */
export function showCurrentYear() {
  document.querySelectorAll('[data-current-year]').forEach((element) => {
    element.dateTime = element.textContent = String(new Date().getFullYear());
  });
}
