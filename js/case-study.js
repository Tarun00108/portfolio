/* ═══════════════════════════════════════════════════════════════════
   TARUN SAINI — PORTFOLIO
   CASE-STUDY ENGINE
   Generic project.html?id=<id> reads window.PROJECTS, resolves the
   record, and injects every section (hero, gallery, overview, metrics,
   tech stack, features, app info, links, next-project). One renderer,
   all projects — data-driven, no per-project hand-coding.
   ═══════════════════════════════════════════════════════════════════ */
(function (global) {
  'use strict';

  const PROJECTS = global.PROJECTS || [];
  const TECH_ICONS = ['🏗️', '⚙️', '🧩', '🌐', '📡', '💾', '🔥', '🔒', '📦', '⚡'];

  function byId(id) { return PROJECTS.find(p => p.id === id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  /* ── resolve the logo for a given context ── */
  function logoMarkup(project, context) {
    if (context === 'real' && project.realLogo) {
      return '<img src="' + esc(project.realLogo) + '" alt="' + esc(project.name) + ' logo" loading="lazy">';
    }
    // themed (home/work cards) or fallback
    const svg = global.ThemeLogos ? global.ThemeLogos.getThemeLogo(project.themeLogo) : '';
    if (svg) return svg;
    if (project.realLogo) return '<img src="' + esc(project.realLogo) + '" alt="' + esc(project.name) + ' logo" loading="lazy">';
    return '<span>' + esc(project.name.charAt(0)) + '</span>';
  }

  /* ── tech stack blocks ── */
  function techStackMarkup(stack) {
    if (!stack) return '';
    const groups = Object.entries(stack).map(([name, tags], gi) => {
      const icon = TECH_ICONS[gi % TECH_ICONS.length];
      const tagsHtml = tags.map(t =>
        '<span class="skt" style="--hc:var(--bronze)">' + icon + ' ' + esc(t) + '</span>'
      ).join('');
      return '<div class="skb fi"><p class="skc">' + esc(name) + '</p><div class="skr">' + tagsHtml + '</div></div>';
    }).join('');
    return '<p class="sl fi">Built With</p><h2 class="st fi">Tech <span class="gr">Stack</span></h2>' + groups;
  }

  /* ── feature list ── */
  function featuresMarkup(features) {
    if (!features || !features.length) return '';
    const items = features.map(f => '<li>' + esc(f) + '</li>').join('');
    return '<p class="sl fi">What it delivers</p><h2 class="st fi" style="font-size:2.4rem">Built to <span class="gr">do the work</span></h2>' +
      '<ul class="feat-list fi">' + items + '</ul>';
  }

  /* ── app info card ── */
  function appInfoMarkup(info) {
    if (!info) return '';
    const rows = [
      ['Package', info.package],
      ['Version', info.version],
      ['Min SDK', info.minSdk],
      ['Compile / Target SDK', (info.compileSdk || '') + ' / ' + (info.targetSdk || '')],
      ['Build', info.build]
    ].filter(r => r[1]);
    const body = rows.map(r =>
      '<div class="ai-row"><span class="ai-k">' + esc(r[0]) + '</span><span class="ai-v">' + esc(r[1]) + '</span></div>'
    ).join('');
    return '<div class="ai-card fi">' + body + '</div>';
  }

  /* ── links ── */
  function linksMarkup(links) {
    if (!links) return '';
    const btns = [];
    if (links.playStore) btns.push('<a href="' + esc(links.playStore) + '" target="_blank" rel="noopener" class="bp">▶ View on Play Store</a>');
    if (links.website) btns.push('<a href="' + esc(links.website) + '" target="_blank" rel="noopener" class="bs">🌐 Visit Website</a>');
    if (links.github) btns.push('<a href="' + esc(links.github) + '" target="_blank" rel="noopener" class="bs">🐙 Source Code</a>');
    if (!btns.length) btns.push('<span class="bs" style="opacity:.7;cursor:default">Project brief — source on request</span>');
    return '<div class="cs-cta fi">' + btns.join('') + '</div>';
  }

  /* ── next project link ── */
  function nextMarkup(project) {
    if (!project.next) return '';
    const next = byId(project.next);
    if (!next) return '';
    return '<a href="project.html?id=' + esc(next.id) + '" class="cs-next fi">' +
      '<div><div class="nt">Next project</div>' +
      '<div class="nl">' + esc(next.name) + ' — ' + esc(next.tagline) + '</div></div>' +
      '<span class="bp">Continue →</span></a>';
  }

  /* ── GALLERY ── */
  function galleryMarkup(shots) {
    if (!shots || !shots.length) return '';
    const cards = shots.map((s, i) =>
      '<div class="gshot fi" data-gallery><img src="' + esc(s.src) + '" alt="' + esc(s.caption || s.src) + '" loading="lazy">' +
      '<div class="gcap">' + esc(s.caption || '') + '</div></div>'
    ).join('');
    return '<p class="sl fi">Screenshots</p><h2 class="st fi">The app, <span class="gr">in action</span></h2>' +
      '<div class="gallery">' + cards + '</div>';
  }

  /* ════════════════════════════════════════════════════════════
     RENDER — inject a full project record into the DOM
     ════════════════════════════════════════════════════════════ */
  function render(project) {
    if (!project) return;

    // ── HERO ──
    const heroIcon = document.getElementById('csIcon');
    const heroTitle = document.getElementById('csTitle');
    const heroSub = document.getElementById('csSub');
    const heroCta = document.getElementById('csCta');
    const crumb = document.getElementById('csCrumb');

    if (heroIcon) heroIcon.innerHTML = logoMarkup(project, 'real');
    if (heroTitle) {
      heroTitle.innerHTML = esc(project.name) +
        '<small>' + esc(project.tagline) + '</small>';
    }
    if (heroSub) {
      const lead = project.overview && project.overview[0] ? project.overview[0] : project.tagline;
      heroSub.textContent = lead;
    }
    if (heroCta) heroCta.innerHTML = linksMarkup(project.links);
    if (crumb) crumb.innerHTML = 'Work / ' + esc(project.name);

    document.title = project.name + ' | Tarun Saini — Android Developer';

    // ── GALLERY ──
    const gallery = document.getElementById('csGallery');
    if (gallery) gallery.innerHTML = galleryMarkup(project.screenshots);

    // ── OVERVIEW + METRICS ──
    const overview = document.getElementById('csOverview');
    if (overview) {
      const paras = (project.overview || []).map(p =>
        '<p class="fi">' + esc(p) + '</p>').join('');
      overview.innerHTML =
        '<p class="sl fi">The Build</p>' +
        '<h2 class="st fi">Engineered <span class="gr">end to end</span></h2>' + paras;
    }
    const metrics = document.getElementById('csMetrics');
    if (metrics) {
      const cells = (project.metrics || []).map(m =>
        '<div class="metric fi"><div class="n gr">' + esc(m.value) + '</div>' +
        '<div class="l">' + esc(m.label) + '</div></div>').join('');
      metrics.innerHTML =
        '<p class="sl fi" style="margin-top:0">Results</p>' +
        '<h2 class="st fi" style="font-size:2rem">By the <span class="gr">numbers</span></h2>' +
        '<div class="metrics">' + cells + '</div>';
    }

    // ── TECH STACK ──
    const tech = document.getElementById('csTech');
    if (tech) tech.innerHTML = techStackMarkup(project.techStack);

    // ── FEATURES ──
    const features = document.getElementById('csFeatures');
    if (features) features.innerHTML = featuresMarkup(project.features);

    // ── APP INFO + LINKS ──
    const infoWrap = document.getElementById('csInfo');
    if (infoWrap) {
      infoWrap.innerHTML =
        '<p class="sl fi">Project</p>' +
        '<h2 class="st fi" style="font-size:2rem">App <span class="gr">Details</span></h2>' +
        appInfoMarkup(project.appInfo);
    }

    // ── NEXT ──
    const next = document.getElementById('csNext');
    if (next) next.innerHTML = nextMarkup(project);

    // refresh reveal observers + lightbox binding for injected nodes
    if (global.CaseStudy) global.CaseStudy.refresh();
  }

  /* ── refresh reveals & lightbox for dynamically injected nodes ── */
  function refresh() {
    const io = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } });
    }, { threshold: .12 });
    document.querySelectorAll('.fi:not(.on)').forEach(el => io.observe(el));

    // rebind card-glow (none here) + lightbox gallery
    bindLightbox();
  }

  function bindLightbox() {
    const lb = document.getElementById('lb');
    if (!lb || lb.dataset.bound) return;
    lb.dataset.bound = '1';
    const lbImg = lb.querySelector('img');
    const lbClose = lb.querySelector('.close');
    const lbPrev = lb.querySelector('.prev');
    const lbNext = lb.querySelector('.next');
    let shots = [], idx = 0;
    function open(i) {
      shots = Array.from(document.querySelectorAll('[data-gallery] img'));
      idx = i;
      lbImg.src = shots[idx].src;
      lb.classList.add('on');
      document.body.style.overflow = 'hidden';
    }
    function close() { lb.classList.remove('on'); document.body.style.overflow = ''; }
    function step(d) { idx = (idx + d + shots.length) % shots.length; lbImg.src = shots[idx].src; }
    document.addEventListener('click', e => {
      const g = e.target.closest('[data-gallery]');
      if (g) {
        const all = Array.from(document.querySelectorAll('[data-gallery]'));
        open(all.indexOf(g));
      }
    });
    lbClose.addEventListener('click', close);
    lbPrev.addEventListener('click', e => { e.stopPropagation(); step(-1); });
    lbNext.addEventListener('click', e => { e.stopPropagation(); step(1); });
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('on')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
  }

  /* ── INIT: read ?id= and render ── */
  function init() {
    const params = new URLSearchParams(global.location.search);
    const id = params.get('id');
    const project = byId(id) || PROJECTS[0];
    if (!project) return;
    render(project);
    // also expose for debugging
    global.__currentProject = project;
  }

  global.CaseStudy = { init: init, render: render, refresh: refresh, byId: byId };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
