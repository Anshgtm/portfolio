import { studio } from './studio.js';
import { initProjectMotion } from './motion.js';
import { initGallery } from './gallery.js';

const projects = [
  {
    id: 'solen', name: 'SOLEN', category: 'Fashion e-commerce',
    image: '/solen.webp', width: 1440, height: 650,
    detailImage: '/solen-hero.webp',
    alt: 'SOLEN interactive clothing rail with garments hanging from a metal rail',
    url: 'https://solen-clo.vercel.app/',
    description: 'An editorial clothing storefront built around an interactive product rail and a curated shopping experience.',
    features: ['Interactive product rail', 'Collection browsing', 'Shopping bag interface', 'Responsive storefront'],
    style: 'solen'
  },
  {
    id: 'metro', name: 'Delhi Metro', category: 'Interactive web app',
    image: '/metro.webp', width: 1440, height: 900,
    alt: 'Delhi Metro route planner showing a multicoloured network map and route controls',
    url: 'https://delhi-metro-route-planner.pages.dev/',
    description: 'A route-planning interface for exploring the Delhi Metro network and comparing station connections.',
    features: ['Interactive network map', 'Station selection', 'Route planning interface', 'Line information'],
    style: 'metro'
  },
  {
    id: 'kiln', name: 'Kiln & Crema', category: 'Hospitality website',
    image: '/kiln.webp', width: 1440, height: 900,
    alt: 'Kiln & Crema café website showing its warm interior photography and editorial typography',
    url: 'https://kiln-and-crema.vercel.app/',
    description: 'A warm café website with an espresso-led visual identity, menu discovery and visitor information.',
    features: ['Brand-led homepage', 'Menu browsing', 'Visit information', 'Responsive layout'],
    style: 'kiln'
  }
];

function imageSources(path, sizes) {
  const small = path.replace('.webp', '-720.webp');
  const medium = path.replace('.webp', '-1440.webp');
  return `srcset="${small} 720w, ${medium} 1440w, ${path} 2880w" sizes="${sizes}"`;
}

initGallery(projects, imageSources);

const filmTrack = document.querySelector('#film-track');
const filmSequence = projects.map(project => `
  <div class="film-frame">
    <img src="${project.image}" ${imageSources(project.image, '(max-width: 760px) 240px, 34vw')} alt="" width="${project.width}" height="${project.height}">
    <span>${project.name}</span>
  </div>
`).join('');
filmTrack.innerHTML = `<div class="film-group">${filmSequence}</div><div class="film-group">${filmSequence}</div>`;

const stack = document.querySelector('#project-stack');
const stackScene = document.querySelector('#stack-scene');
let stackIndex = 0;
stackScene.innerHTML = projects.map(project => `
  <a class="stack-card" href="#case-${project.id}" aria-label="View ${project.name} project">
    <span class="stack-card-bar"><i></i><i></i><i></i><strong>${project.name}</strong></span>
    <img src="${project.image}" ${imageSources(project.image, '(max-width: 760px) 72vw, 36vw')} alt="" width="${project.width}" height="${project.height}">
  </a>
`).join('');
const stackCards = [...stackScene.children];
function updateStack(index) {
  stackIndex = (index + projects.length) % projects.length;
  stackCards.forEach((card, position) => {
    const depth = (position - stackIndex + projects.length) % projects.length;
    card.dataset.depth = depth;
    card.tabIndex = depth === 0 ? 0 : -1;
  });
}
stackCards.forEach((card, index) => {
  card.addEventListener('click', event => {
    if (index === stackIndex || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    updateStack(index);
  });
});
document.querySelector('#stack-prev').addEventListener('click', () => updateStack(stackIndex - 1));
document.querySelector('#stack-next').addEventListener('click', () => updateStack(stackIndex + 1));
let startX = null;
let dragged = false;
stackScene.addEventListener('pointerdown', event => {
  startX = event.clientX;
  dragged = false;
});
stackScene.addEventListener('pointerup', event => {
  if (startX === null) return;
  const distance = event.clientX - startX;
  if (Math.abs(distance) > 45) {
    dragged = true;
    updateStack(stackIndex + (distance < 0 ? 1 : -1));
  }
  startX = null;
});
stackScene.addEventListener('pointercancel', () => { startX = null; });
stackScene.addEventListener('click', event => {
  if (!dragged) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  dragged = false;
}, true);
stackScene.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || document.documentElement.classList.contains('motion-paused')) return;
  const bounds = stackScene.getBoundingClientRect();
  stackScene.style.setProperty('--scene-x', ((event.clientY - bounds.top) / bounds.height - .5) * -10 + 'deg');
  stackScene.style.setProperty('--scene-y', ((event.clientX - bounds.left) / bounds.width - .5) * 14 + 'deg');
});
stackScene.addEventListener('pointerleave', () => {
  startX = null;
  stackScene.style.removeProperty('--scene-x');
  stackScene.style.removeProperty('--scene-y');
});
updateStack(0);

const projectList = document.querySelector('#projects');
projectList.innerHTML = projects.map((project, index) => `
  <article class="project ${project.style}" id="project-${project.id}">
    <div class="project-meta">
      <div class="project-name"><span class="number">0${index + 1}</span><h2><a href="#case-${project.id}">${project.name}</a></h2></div>
      <span class="category">${project.category}</span>
      <a class="details-link" href="#case-${project.id}">View project <span aria-hidden="true">↗</span></a>
    </div>
    <a class="project-image" href="#case-${project.id}" aria-label="View ${project.name} project details">
      <img src="${project.image}" ${imageSources(project.image, '100vw')} width="${project.width}" height="${project.height}"
        alt="${project.alt}" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}>
      <span class="image-arrow" aria-hidden="true">↗</span>
    </a>
    <p class="project-description">${project.description}</p>
  </article>
`).join('');

initProjectMotion();

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-revealed');
      revealObserver.unobserve(entry.target);
    }
  }, { threshold: .08 });
  document.querySelectorAll('.project, .studio-grid, .contact').forEach(element => {
    element.classList.add('reveal');
    revealObserver.observe(element);
  });
}

const dialog = document.querySelector('#project-dialog');
let activeProject = null;
let previousFocus = null;

function syncProject() {
  const project = projects.find(item => location.hash === '#case-' + item.id);
  if (!project) {
    if (dialog.open) dialog.close();
    return;
  }
  activeProject = project;
  if (!dialog.open) previousFocus = document.activeElement;
  document.querySelector('#dialog-content').innerHTML = `
    <div class="eyebrow">${project.category}</div>
    <h2 id="dialog-title">${project.name}</h2>
    <a class="primary dialog-visit" href="${project.url}" target="_blank" rel="noopener noreferrer">Visit live site ↗</a>
    <img class="detail-image" src="${project.detailImage || project.image}" ${imageSources(project.detailImage || project.image, '(max-width: 850px) 90vw, 800px')} alt="${project.alt}">
    <p>${project.description}</p>
    <div class="services">${project.features.map(feature => `<span>${feature}</span>`).join('')}</div>
  `;
  if (!dialog.open) dialog.showModal();
}

function closeProject() {
  if (activeProject && location.hash.startsWith('#case-')) {
    history.replaceState(null, '', '#project-' + activeProject.id);
  }
  dialog.close();
}
document.querySelector('.close').addEventListener('click', closeProject);
dialog.addEventListener('click', event => {
  if (event.target === dialog) closeProject();
});
dialog.addEventListener('cancel', event => {
  event.preventDefault();
  closeProject();
});
dialog.addEventListener('close', () => {
  previousFocus?.focus({ preventScroll: true });
  activeProject = null;
});
window.addEventListener('hashchange', syncProject);
syncProject();

const founders = document.querySelector('#founders');
for (const founder of studio.founders) {
  const row = document.createElement('div');
  const name = document.createElement('strong');
  name.textContent = founder.name;
  row.append(name);
  if (founder.github) {
    const link = document.createElement('a');
    link.href = founder.github;
    link.textContent = 'GitHub ↗';
    row.append(link);
  } else {
    const label = document.createElement('span');
    label.textContent = 'GitHub to be added';
    row.append(label);
  }
  founders.append(row);
}
const actions = document.querySelector('#contact-actions');
for (const [index, email] of studio.emails.entries()) {
  const link = document.createElement('a');
  link.className = index === 0 ? 'primary' : 'secondary';
  link.href = 'mailto:' + email;
  link.textContent = 'Email ' + studio.founders[index].name + ' ↗';
  actions.append(link);
}
if (studio.whatsapp) {
  const link = document.createElement('a');
  link.className = 'secondary';
  link.href = 'https://wa.me/' + studio.whatsapp;
  link.textContent = 'WhatsApp ↗';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  actions.append(link);
} else {
  const label = document.createElement('span');
  label.className = 'pending';
  label.textContent = 'WhatsApp to be added';
  actions.append(label);
}


