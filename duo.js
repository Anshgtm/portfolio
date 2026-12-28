const menu = document.querySelector('#menu');
const toggle = document.querySelector('.menu-toggle');
function setMenu(open) { menu.hidden = !open; toggle.setAttribute('aria-expanded', String(open)); toggle.textContent = open ? 'Close' : 'Menu'; document.body.classList.toggle('menu-open', open); }
toggle.addEventListener('click', () => setMenu(menu.hidden));
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !menu.hidden) setMenu(false); });
const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

// Keep the scene tied to scroll, using only transforms for smooth playback.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const showcase = document.querySelector('.showcase');
const scene = document.querySelector('.showcase-scene');
const heading = document.querySelector('.showcase-heading');
const hero = document.querySelector('.hero');
const projects = [...document.querySelectorAll('.project-image')];
let scheduled = false;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const lerp = (a, b, p) => a + (b - a) * p;
function renderMotion() {
  scheduled = false;
  if (reducedMotion.matches) return;
  const viewport = window.innerHeight;
  const rect = showcase.getBoundingClientRect();
  const progress = clamp(-rect.top / Math.max(1, rect.height - viewport), 0, 1);
  // Fan the three real projects out from a layered stack into a wide composition.
  const fan = clamp(progress * 1.65, 0, 1);
  const exit = clamp((progress - .65) / .35, 0, 1);
  const mobile = window.innerWidth < 701;
  const spread = mobile ? .62 : 1;
  const set = (name, value) => scene.style.setProperty(name, value);
  set('--x1', `${lerp(-8, -48 * spread, fan)}%`); set('--y1', `${lerp(8, 10, fan) - exit * 14}%`); set('--z1', `${lerp(130, 170, fan)}px`); set('--r1', `${lerp(-3, -10, fan)}deg`);
  set('--x2', `${lerp(0, 0, fan)}%`); set('--y2', `${lerp(0, -20, fan) - exit * 6}%`); set('--z2', `${lerp(20, 20, fan)}px`); set('--r2', `${lerp(0, 2, fan)}deg`);
  set('--x3', `${lerp(8, 48 * spread, fan)}%`); set('--y3', `${lerp(-8, 13, fan) - exit * 10}%`); set('--z3', `${lerp(-100, -130, fan)}px`); set('--r3', `${lerp(3, 10, fan)}deg`);
  heading.style.setProperty('--heading-y', `${(progress - .5) * -60}px`);
  const heroProgress = clamp(-hero.getBoundingClientRect().top / viewport, 0, 1);
  hero.style.setProperty('--hero-y', `${heroProgress * 90}px`);
  hero.style.setProperty('--hero-scale', `${1 - heroProgress * .12}`);
  hero.style.setProperty('--side-y', `${heroProgress * -65}px`);
  projects.forEach(project => { const box = project.getBoundingClientRect(); if (box.bottom > 0 && box.top < viewport) { const p = clamp((viewport - box.top) / (viewport + box.height), 0, 1); project.style.setProperty('--image-y', `${(p - .5) * -20}px`); project.style.setProperty('--image-scale', '1.04'); } });
}
function requestMotion() { if (!scheduled) { scheduled = true; requestAnimationFrame(renderMotion); } }
window.addEventListener('scroll', requestMotion, { passive: true });
window.addEventListener('resize', requestMotion);
reducedMotion.addEventListener('change', requestMotion);
requestMotion();
