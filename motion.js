const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
const toggle = document.querySelector('#motion-toggle');
let motionPaused = preference.matches;

function updateMotion() {
  document.documentElement.classList.toggle('motion-paused', motionPaused);
  toggle.textContent = motionPaused ? '▶' : 'Ⅱ';
  toggle.setAttribute('aria-label', motionPaused ? 'Play motion' : 'Pause motion');
  window.dispatchEvent(new CustomEvent('studio-motion', { detail: { paused: motionPaused } }));
}

toggle.addEventListener('click', () => {
  motionPaused = !motionPaused;
  updateMotion();
});
preference.addEventListener('change', event => {
  motionPaused = event.matches;
  updateMotion();
});
updateMotion();

export function initProjectMotion() {
  if (!window.matchMedia('(pointer: fine)').matches || preference.matches) return;
  for (const image of document.querySelectorAll('.project-image')) {
    let bounds;
    image.addEventListener('pointerenter', () => {
      bounds = image.getBoundingClientRect();
    });
    image.addEventListener('pointermove', event => {
      if (!bounds || document.documentElement.classList.contains('motion-paused')) return;
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      image.style.setProperty('--tilt-x', -y * 5 + 'deg');
      image.style.setProperty('--tilt-y', x * 5 + 'deg');
    });
    image.addEventListener('pointerleave', () => {
      bounds = null;
      image.style.removeProperty('--tilt-x');
      image.style.removeProperty('--tilt-y');
    });
  }
}

if (window.matchMedia('(pointer: fine)').matches && !preference.matches) {
  let pending = false;
  function updateParallax() {
    pending = false;
    if (document.documentElement.classList.contains('motion-paused')) return;
    for (const image of document.querySelectorAll('.project-image')) {
      const box = image.getBoundingClientRect();
      if (box.bottom < 0 || box.top > innerHeight) continue;
      const offset = (innerHeight / 2 - box.top - box.height / 2) / innerHeight;
      image.style.setProperty('--image-shift', Math.max(-10, Math.min(10, offset * 18)) + 'px');
    }
  }
  window.addEventListener('scroll', () => {
    if (!pending) {
      pending = true;
      requestAnimationFrame(updateParallax);
    }
  }, { passive: true });
}
