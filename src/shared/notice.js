const VISIBLE_MS = 3000;
const LEAVE_MS = 250;

/** Shows a short message in the corner and reads it to screen readers. */
export function showNotice(message, type = 'info') {
  const notice = document.createElement('div');
  notice.className = `notice notice--${type}`;
  notice.setAttribute('role', type === 'error' ? 'alert' : 'status');
  document.body.append(notice);
  notice.textContent = message;
  setTimeout(() => {
    notice.classList.add('notice--leaving');
    setTimeout(() => notice.remove(), LEAVE_MS);
  }, VISIBLE_MS);
}
