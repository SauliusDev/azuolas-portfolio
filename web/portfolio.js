const featuredOrder = ['mobile-apps', 'buff-scout-saas', 'etsy-ecommerce-automation'];
const projects = [...window.portfolioProjects].sort((a, b) => {
  const rank = item => featuredOrder.includes(item.slug) ? featuredOrder.indexOf(item.slug) : featuredOrder.length;
  return rank(a) - rank(b);
});
const search = new URLSearchParams(location.search);
const pathSlug = location.pathname.match(/^\/projects\/([^/]+)\/?$/)?.[1];
const screen = search.get('screen') === 'case' || pathSlug ? 'case' : 'studies';
const project = projects.find(item => item.slug === (pathSlug || search.get('project'))) || projects[0];
const url = (page, slug) => page === 'studies' ? '/' : `/?screen=case${slug ? `&project=${encodeURIComponent(slug)}` : ''}`;
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const icon = name => {
  const paths = {
    github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.4 6.4-1.5 6.4-7A5.5 5.5 0 0 0 19 5.8 5 5 0 0 0 18.9 2S17.7 1.7 15 4a13.4 13.4 0 0 0-7 0C5.3 1.7 4.1 2 4.1 2A5 5 0 0 0 4 5.8a5.5 5.5 0 0 0-1.5 3.8c0 5.4 3.3 6.6 6.4 7A3.4 3.4 0 0 0 8 19.1V23"/>',
    linkedin: '<rect x="2" y="2" width="20" height="20" rx="2"/><path d="M7 10v7M7 7h.01M11 17v-7h3v1a3 3 0 0 1 5 2.5V17M11 13a3 3 0 0 1 3-3"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 6 10 7 10-7"/>'
  };
  return `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
};
const header = `<header class="site-header"><div class="site-header-inner"><a class="site-brand" href="${url('studies')}">saulius<span>@d3v</span><i>:~</i></a><nav class="site-navigation" aria-label="Pages"><a class="${screen === 'studies' ? 'active' : ''}" href="${url('studies')}">case studies</a></nav><div class="social-links"><a href="https://github.com/SauliusDev" target="_blank" rel="noreferrer" aria-label="GitHub">${icon('github')}<span>GitHub</span></a><a href="https://www.linkedin.com/in/azuolas-saulius/" target="_blank" rel="noreferrer" aria-label="LinkedIn">${icon('linkedin')}<span>LinkedIn</span></a><a href="mailto:azuolasbalbieris@gmail.com" aria-label="Contact by email">${icon('mail')}<span>Contact</span></a></div></div></header>`;
const sidebar = `<aside class="explorer" aria-label="Case studies"><div class="explorer-label">EXPLORER</div>${projects.map(item => `<a class="${screen === 'case' && project.slug === item.slug ? 'active' : ''}" href="${url('case', item.slug)}">${escapeHTML(item.handle)}</a>`).join('')}</aside>`;
const row = item => `<a class="study-row" href="${url('case', item.slug)}"><div class="study-image"><img src="${escapeHTML(item.thumbnail)}" alt="${escapeHTML(item.title)} preview" loading="lazy"></div><div class="study-copy"><span class="study-meta">${escapeHTML(item.type)} <i>/</i> ${escapeHTML(item.year)}</span><h2>${escapeHTML(item.title)}</h2><p>${escapeHTML(item.description)}</p><span class="study-tags">${item.tags.map(escapeHTML).join(' · ')}</span></div></a>`;

function studies() {
  return `<div class="page-shell">${sidebar}<main class="page-main"><h1 class="page-eyebrow">~/portfolio/case_studies</h1><div class="study-list">${projects.map(row).join('')}</div></main></div>`;
}
function showcase() {
  const first = project.gallery[0];
  const count = project.gallery.length;
  const chevron = '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';
  return `<section class="project-showcase" aria-labelledby="showcase-title"><h2 id="showcase-title">Project showcase</h2><div class="gallery" aria-label="${escapeHTML(project.title)} image gallery"><div class="gallery-stage"><div class="gallery-view"><img class="gallery-image" src="${escapeHTML(first)}" alt="${escapeHTML(project.title)} — showcase image 1 of ${count}">${count > 1 ? `<button type="button" class="gallery-arrow gallery-prev" aria-label="Previous image">${chevron}</button><button type="button" class="gallery-arrow gallery-next" aria-label="Next image">${chevron}</button>` : ''}</div></div>${count > 1 ? `<div class="gallery-counter" aria-live="polite">01 / ${String(count).padStart(2, '0')}</div>` : ''}</div></section>`;
}
function caseStudy() {
  return `<div class="page-shell">${sidebar}<main class="page-main case-main"><a class="back-link" href="${url('studies')}">← Case studies</a><div class="case-tags">${project.tags.map(tag => `<span>${escapeHTML(tag)}</span>`).join('')}</div><h1>${escapeHTML(project.title)}</h1><p class="case-summary">${escapeHTML(project.description)}</p>${showcase()}<section class="project-story" aria-labelledby="story-title"><h2 id="story-title">About the project</h2><div>${project.body.map(paragraph => `<p>${escapeHTML(paragraph)}</p>`).join('')}</div></section></main></div>`;
}

document.getElementById('app').innerHTML = `<div class="site${screen === 'case' ? ' case-view' : ''}">${header}${screen === 'studies' ? '<canvas class="site-particles" aria-hidden="true"></canvas>' : ''}${screen === 'studies' ? studies() : caseStudy()}</div>`;
document.title = `${screen === 'studies' ? 'Case Studies' : project.title} | saulius d3v`;

const siteHeader = document.querySelector('.site-header');
function updateHeader() {
  siteHeader.classList.toggle('scrolled', window.scrollY > 8);
}
window.addEventListener('scroll', updateHeader, {passive: true});
updateHeader();

function startGallery() {
  const gallery = document.querySelector('.gallery');
  if (!gallery || project.gallery.length < 2) return;
  const image = gallery.querySelector('.gallery-image');
  const counter = gallery.querySelector('.gallery-counter');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let index = 0;
  let touchStart = 0;
  let busy = false;
  const wait = duration => new Promise(resolve => setTimeout(resolve, duration));
  const warmed = new Map();
  const warm = position => {
    const target = (position + project.gallery.length) % project.gallery.length;
    if (!warmed.has(target)) {
      const preload = new Image();
      preload.src = project.gallery[target];
      warmed.set(target, preload.decode().catch(() => {}));
    }
    return warmed.get(target);
  };
  warm(1);
  warm(project.gallery.length - 1);

  async function show(next) {
    if (busy) return;
    const nextIndex = (next + project.gallery.length) % project.gallery.length;
    if (nextIndex === index) return;
    busy = true;
    const direction = next > index ? 'next' : 'prev';
    const source = project.gallery[nextIndex];
    await warm(nextIndex);
    if (!reduceMotion) {
      image.classList.add('leaving', `to-${direction}`);
      await wait(150);
    }
    index = nextIndex;
    image.src = source;
    image.alt = `${project.title} — showcase image ${index + 1} of ${project.gallery.length}`;
    counter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(project.gallery.length).padStart(2, '0')}`;
    if (!reduceMotion) {
      image.className = `gallery-image entering from-${direction}`;
      requestAnimationFrame(() => requestAnimationFrame(() => image.className = 'gallery-image'));
      await wait(290);
    }
    busy = false;
    warm(index + 1);
    warm(index - 1);
  }

  gallery.querySelector('.gallery-prev').addEventListener('click', () => show(index - 1));
  gallery.querySelector('.gallery-next').addEventListener('click', () => show(index + 1));
  gallery.addEventListener('touchstart', event => { touchStart = event.changedTouches[0].clientX; }, {passive: true});
  gallery.addEventListener('touchend', event => {
    const travel = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(travel) > 50) show(index + (travel < 0 ? 1 : -1));
  }, {passive: true});
  document.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });
}
startGallery();

function startConstellation() {
  const canvas = document.querySelector('.site-particles');
  if (!canvas) return;
  const context = canvas.getContext('2d');
  if (!context) return;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0, height = 0, points = [], frame = 0;

  function resize() {
    cancelAnimationFrame(frame);
    const bounds = canvas.getBoundingClientRect();
    const ratio = Math.min(devicePixelRatio || 1, 2);
    width = bounds.width;
    height = bounds.height;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(52, Math.max(18, Math.round(width * height / 29000)));
    points = Array.from({length: count}, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      dx: (Math.random() - .5) * .055,
      dy: (Math.random() - .5) * .055,
      size: .55 + Math.random() * .65
    }));
    draw();
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    for (let i = 0; i < points.length; i++) {
      const a = points[i];
      if (!reduceMotion) {
        a.x += a.dx;
        a.y += a.dy;
        if (a.x < 0 || a.x > width) a.dx *= -1;
        if (a.y < 0 || a.y > height) a.dy *= -1;
      }
      for (let j = i + 1; j < points.length; j++) {
        const b = points[j];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (distance > 190) continue;
        context.strokeStyle = `rgba(96, 165, 250, ${(1 - distance / 190) * .14})`;
        context.lineWidth = .7;
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.stroke();
      }
      context.fillStyle = 'rgba(146, 193, 252, .32)';
      context.beginPath();
      context.arc(a.x, a.y, a.size, 0, Math.PI * 2);
      context.fill();
    }
    if (!reduceMotion && !document.hidden) frame = requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  document.addEventListener('visibilitychange', () => {
    cancelAnimationFrame(frame);
    if (!document.hidden && !reduceMotion) frame = requestAnimationFrame(draw);
  });
}
startConstellation();
