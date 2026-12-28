export function initGallery(projects, imageSources) {
  const gallery = document.querySelector('.gallery');
  const pin = gallery.querySelector('.gallery-pin');
  const scene = document.querySelector('#gallery-scene');
  const walls = document.querySelector('#gallery-walls');
  const previous = document.querySelector('#gallery-prev');
  const next = document.querySelector('#gallery-next');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const frameAngle = 90;
  let active = 0;
  let pending = false;

  walls.innerHTML = Array.from({ length: 12 }, (_, index) =>
    `<div class="room-wall" style="--wall-angle: ${index * 30}deg"></div>`
  ).join('');
  scene.insertAdjacentHTML('beforeend', projects.map((project, index) => `
    <div class="gallery-frame" style="--frame-angle: ${index * frameAngle}deg">
      <div class="gallery-frame-bar"><span>0${index + 1}</span> ${project.name}</div>
      <img src="${project.image}" ${imageSources(project.image, '(max-width: 760px) 80vw, 900px')}
        alt="" width="${project.width}" height="${project.height}">
    </div>
  `).join(''));

  const details = document.querySelector('#gallery-details');
  const live = document.querySelector('#gallery-live');
  function selectProject(index) {
    active = index;
    const project = projects[index];
    document.querySelector('#gallery-count').textContent = `0${index + 1} / 0${projects.length}`;
    document.querySelector('#gallery-name').textContent = project.name;
    document.querySelector('#gallery-category').textContent = project.category;
    details.href = '#case-' + project.id;
    live.href = project.url;
    previous.disabled = index === 0;
    next.disabled = index === projects.length - 1;
    scene.style.setProperty('--snap-turn', -index * frameAngle + 'deg');
  }
  function update() {
    pending = false;
    const bounds = gallery.getBoundingClientRect();
    const travel = Math.max(1, gallery.offsetHeight - pin.offsetHeight);
    const progress = Math.max(0, Math.min(1, -bounds.top / travel));
    const position = progress * (projects.length - 1);
    scene.style.setProperty('--turn', -position * frameAngle + 'deg');
    document.querySelector('#gallery-progress').style.transform = `scaleX(${progress})`;
    const index = Math.round(position);
    if (index !== active) selectProject(index);
  }
  function goTo(index) {
    const travel = gallery.offsetHeight - pin.offsetHeight;
    const top = window.scrollY + gallery.getBoundingClientRect().top;
    const target = top + travel * index / (projects.length - 1);
    window.scrollTo({
      top: target,
      behavior: reducedMotion.matches || document.documentElement.classList.contains('motion-paused') ? 'instant' : 'smooth'
    });
  }
  previous.addEventListener('click', () => goTo(Math.max(0, active - 1)));
  next.addEventListener('click', () => goTo(Math.min(projects.length - 1, active + 1)));
  document.querySelector('.gallery-view').addEventListener('click', () => {
    if (gallery.getBoundingClientRect().top <= 0) details.click();
  });
  window.addEventListener('scroll', () => {
    if (!pending) {
      pending = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  window.addEventListener('resize', update);
  selectProject(0);
  update();
}
