/* ═══════════════════════════════════════════════════════════════════
   TARUN SAINI — PORTFOLIO
   SCROLL SHADOW · Android device silhouette
   A floating Android phone outline that drifts on scroll and casts a
   bronze "shadow" glow — a tactile Android-developer motif that moves
   with the page rather than sitting static.
   ═══════════════════════════════════════════════════════════════════ */
(function (global) {
  'use strict';
  const reduceMotion = global.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // inline Android-style phone: rounded frame, notch, screen, side buttons
  function deviceMarkup() {
    return (
      '<div class="ds" id="deviceShadow" aria-hidden="true">' +
        '<div class="ds-halo"></div>' +
        '<div class="ds-phone">' +
          '<div class="ds-screen">' +
            '<div class="ds-bar"></div>' +
            '<div class="ds-tile t1"></div>' +
            '<div class="ds-tile t2"></div>' +
            '<div class="ds-tile t3"></div>' +
            '<div class="ds-row"></div>' +
            '<div class="ds-row"></div>' +
          '</div>' +
          '<span class="ds-btn bl"></span>' +
          '<span class="ds-btn br"></span>' +
        '</div>' +
      '</div>'
    );
  }

  function build() {
    if (document.getElementById('deviceShadow')) return;
    // only on pages wide enough to host it without clutter
    if (global.innerWidth < 1024 && reduceMotion) return;
    const node = document.createElement('div');
    node.innerHTML = deviceMarkup();
    const el = node.firstElementChild;
    el.classList.add('ds-built');
    document.body.appendChild(el);

    const phone = el.querySelector('.ds-phone');
    const halo = el.querySelector('.ds-halo');

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = global.scrollY || 0;
        const wh = global.innerHeight;
        // drift across x, settle as page height proportions shift
        const t = Math.min(1, y / (wh * 3));
        const xShift = Math.sin(t * Math.PI) * 46;
        const yShift = Math.sin(t * Math.PI * 1.1) * 30;
        const rot = Math.sin(t * Math.PI) * -4;
        const opacity = 0.10 + Math.sin(t * Math.PI) * 0.16;
        el.style.setProperty('--dxp', xShift + 'px');
        el.style.setProperty('--dyp', yShift + 'px');
        el.style.setProperty('--drot', rot + 'deg');
        el.style.setProperty('--dsop', opacity.toFixed(3));
        el.style.setProperty('--dssh', (14 + Math.sin(t * Math.PI) * 26) + 'px');
        ticking = false;
      });
    }

    global.addEventListener('scroll', onScroll, { passive: true });
    global.addEventListener('resize', onScroll, { passive: true });
    onScroll();
  }

  global.DeviceShadow = { build: build };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})(window);
