const EDGE = 14;
const PRISM = 22;

/** Page scrollbar: a glass prism slides down and leaves a spectrum behind it. */
export function createPrismScrollbar() {
  const root = document.querySelector('[data-prism-scrollbar]');
  const prism = root.querySelector('[data-prism]');
  const page = document.documentElement;
  const mouse = matchMedia('(hover: hover) and (pointer: fine)');

  const range = () => page.scrollHeight - innerHeight;
  const track = () => innerHeight - EDGE * 2 - PRISM;

  function draw() {
    const share = Math.min(1, Math.max(0, scrollY / Math.max(1, range())));
    root.style.setProperty('--place', `${EDGE + share * track()}px`);
    root.style.setProperty('--turn', `${45 + share * 180}deg`);
  }

  function update() {
    const isActive = mouse.matches && range() > 0;
    page.classList.toggle('has-prism', isActive);
    root.hidden = !isActive;
    if (isActive) draw();
  }

  prism.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    prism.setPointerCapture(event.pointerId);
    const from = event.clientY;
    const start = scrollY;
    const move = ({ clientY }) => scrollTo({ top: start + ((clientY - from) / track()) * range(), behavior: 'instant' });
    prism.addEventListener('pointermove', move);
    prism.addEventListener('lostpointercapture', () => prism.removeEventListener('pointermove', move), { once: true });
  });
  root.addEventListener('pointerdown', ({ target, clientY }) => {
    if (target === prism) return;
    const isBelow = clientY > prism.getBoundingClientRect().top;
    scrollBy({ top: innerHeight * (isBelow ? 0.9 : -0.9), behavior: 'smooth' });
  });

  addEventListener('scroll', () => !root.hidden && draw(), { passive: true });
  addEventListener('resize', update);
  mouse.addEventListener('change', update);
  new ResizeObserver(update).observe(document.body);
  update();
}
