/* ═══════════════════════════════════════════════════════════════════
   TARUN SAINI — PORTFOLIO
   PROJECT CARD RENDERER
   Shared by home & work grids. Reads window.PROJECTS and injects
   themed-logo cards (custom bronze SVG marks), data-driven.
   ═══════════════════════════════════════════════════════════════════ */
   (function (global) {
    'use strict';
    const PROJECTS = global.PROJECTS || [];
  
    function esc(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, c =>
        ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }
  
    function logoMarkup(project) {
      // themed bronze SVG mark on home/work cards
      const svg = global.ThemeLogos ? global.ThemeLogos.getThemeLogo(project.themeLogo) : '';
      if (svg) return svg;
      if (project.realLogo) return '<img src="' + esc(project.realLogo) + '" alt="' + esc(project.name) + ' logo" loading="lazy">';
      return '<span>' + esc(project.name.charAt(0)) + '</span>';
    }
  
    function techTags(stack) {
      if (!stack) return '';
      const all = Object.values(stack).flat();
      // show first 4 distinct tags
      const seen = [], out = [];
      for (const t of all) { if (seen.indexOf(t) === -1) { seen.push(t); out.push(t); } if (out.length >= 4) break; }
      return out.map(t => '<span class="tp">' + esc(t) + '</span>').join('');
    }
  
    // Themed design-system preview mockup for each project (matches home-page
    // theme). One custom SVG per project — never the real app screenshot.
    const PREVIEWS = {
      happytask:    'images/previews/happytask.svg',
      indreampay:   'images/previews/indreampay.svg',
      gorillatrades:'images/previews/gorillatrades.svg',
      tutorlock:    'images/previews/tutorlock.svg',
      unisealcr:    'images/previews/unisealcr.svg',
      baoui:        'images/previews/baoui.svg',
      alarmmanager: 'images/previews/alarmmanager.svg'
    };
  
    function card(project, featured) {
      // Custom themed preview mockup per project (Espresso & Bronze design system)
      // instead of the real app screenshot. The bronze theme-logo + name carry
      // project identity; the preview keeps the grid visually consistent on theme.
      const preview = PREVIEWS[project.id] || 'images/theme-preview.png';
      const shotHtml =
        '<div class="pshot"><img src="' + esc(preview) + '" alt="' + esc(project.name) + ' design preview" loading="lazy"></div>';
  
      const ctaText = featured ? 'Open case study →' : 'View case study →';
  
      return (
        '<div class="pc fi">' +
        '<div class="glr"></div>' +
        '<a href="project.html?id=' + esc(project.id) + '" style="text-decoration:none;color:inherit">' +
          shotHtml +
          '<div class="phead"><div class="pce">' + logoMarkup(project) + '</div>' +
          '<span class="pcs">' + esc(project.status) + '</span></div>' +
          '<div class="pcn">' + esc(project.name) + '</div>' +
          '<p class="pcd">' + esc(project.tagline) + '</p>' +
          '<div class="tr">' + techTags(project.techStack) + '</div>' +
          '<div class="pls"><span class="pl pp">' + ctaText + '</span></div>' +
        '</a></div>'
      );
    }
  
    /* Render into a container; optional limit for "featured" */
    function renderInto(selector, limit) {
      const host = document.querySelector(selector);
      if (!host) return;
      const sorted = PROJECTS.slice().sort((a, b) => (a.order || 0) - (b.order || 0));
      const list = limit ? sorted.slice(0, limit) : sorted;
      host.innerHTML = list.map(p => card(p, false)).join('');
      bindGlow(host);
    }
  
    function bindGlow(scope) {
      (scope || document).querySelectorAll('.pc').forEach(cardEl => {
        const glr = cardEl.querySelector('.glr');
        if (!glr || (global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
        cardEl.addEventListener('mousemove', e => {
          const r = cardEl.getBoundingClientRect();
          glr.style.opacity = '1';
          glr.style.setProperty('--mx', (e.clientX - r.left) + 'px');
          glr.style.setProperty('--my', (e.clientY - r.top) + 'px');
        });
        cardEl.addEventListener('mouseleave', () => { glr.style.opacity = '0'; });
      });
    }
  
    global.ProjectCards = { renderInto: renderInto, card: card, bindGlow: bindGlow };
  })(window);

  