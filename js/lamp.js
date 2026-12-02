/* ═══════════════════════════════════════════════════════════════════
   TARUN SAINI — PORTFOLIO
   THEME SWITCH · brass lamp pull-cord (artwork, not a plain button)
   A pendant lamp with a hanging cord + brass bead. Drag / pull the
   bead (or click it) to flip theme — the bulb flares on each toggle.
   Modeled on Rishi Thakor's rope switcher.
   ═══════════════════════════════════════════════════════════════════ */
(function (global) {
  'use strict';
  const reduceMotion = global.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const SVG =
    '<svg viewBox="0 0 80 120" xmlns="http://www.w3.org/2000/svg" class="lamp-svg" aria-hidden="true" focusable="false">' +
    // ceiling mount
    '<rect x="34" y="2" width="12" height="5" rx="2" fill="var(--bronze-dp)"/>' +
    // cord
    '<path d="M40 7 C40 30 40 60 40 86" stroke="var(--bronze)" stroke-width="2" stroke-linecap="round" fill="none" opacity=".85"/>' +
    // lampshade
    '<path d="M22 20 L58 20 L50 42 L30 42 Z" fill="var(--bronze-dp)" stroke="var(--bronze)" stroke-width="1.4" stroke-linejoin="round"/>' +
    '<path d="M30 42 L50 42 L48 47 L32 47 Z" fill="var(--card2)" stroke="var(--bronze)" stroke-width="1" opacity=".8"/>' +
    // bulb glow (color shifts with theme via CSS var)
    '<circle cx="40" cy="50" r="6.5" class="lamp-bulb" fill="var(--bronze-lt)"/>' +
    '<circle cx="40" cy="50" r="11" class="lamp-halo" fill="var(--bronze-lt)"/>' +
    // pull bead
    '<circle cx="40" cy="88" r="7.5" class="lamp-bead" fill="url(#lampBead)"/>' +
    '<defs><radialGradient id="lampBead" cx=".35" cy=".3" r=".8">' +
    '<stop offset="0" stop-color="var(--bronze-lt)"/>' +
    '<stop offset="1" stop-color="var(--bronze-dp)"/>' +
    '</radialGradient></defs>' +
    '</svg>';

  function build() {
    if (document.getElementById('lampSwitch')) return;
    const wrap = document.createElement('div');
    wrap.id = 'lampSwitch';
    wrap.className = 'lamp-switch';
    wrap.innerHTML = SVG;
    wrap.setAttribute('role', 'button');
    wrap.setAttribute('tabindex', '0');
    wrap.setAttribute('aria-label', 'Toggle theme');
    document.body.appendChild(wrap);

    const bead = wrap.querySelector('.lamp-bead');
    const bulb = wrap.querySelector('.lamp-bulb');
    const halo = wrap.querySelector('.lamp-halo');
    const cordPath = wrap.querySelector('svg path:nth-of-type(2)');

    let pullY = 0, pulling = false, startY = 0;

    function flare() {
      if (reduceMotion) return;
      // bulb flares then settles; intensity tied to current theme
      const on = document.documentElement.getAttribute('data-theme') !== 'light';
      halo.style.opacity = on ? '1' : '0.4';
      bulb.style.filter = 'drop-shadow(0 0 8px var(--bronze-lt))';
      setTimeout(() => {
        bulb.style.filter = '';
        halo.style.opacity = '';
      }, 650);
    }

    function toggle() {
      const cur = document.documentElement.getAttribute('data-theme');
      if (typeof global.toggleTheme === 'function') global.toggleTheme();
      flare();
    }

    // click / key toggle
    wrap.addEventListener('click', e => {
      if (pulling) return;
      toggle();
    });
    wrap.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });

    // pull gesture: drag the bead down a touch, then release to flip
    wrap.addEventListener('pointerdown', e => {
      pulling = true;
      startY = e.clientY;
      wrap.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    wrap.addEventListener('pointermove', e => {
      if (!pulling) return;
      pullY = Math.max(0, e.clientY - startY);
      bead.setAttribute('cy', 88 + pullY * 1.6);
      // shorten cord visually
      if (cordPath) cordPath.setAttribute('d', 'M40 7 C40 30 40 ' + (60 + pullY) + ' 40 ' + (86 + pullY) + '');
    });
    wrap.addEventListener('pointerup', e => {
      if (!pulling) return;
      pulling = false;
      try { wrap.releasePointerCapture(e.pointerId); } catch (_) {}
      if (pullY > 14) {
        toggle();
      }
      // spring back
      bead.setAttribute('cy', 88);
      if (cordPath) cordPath.setAttribute('d', 'M40 7 C40 30 40 60 40 86');
      pullY = 0;
    });
  }

  // expose flare for theme changes made elsewhere (e.g. nav button)
  function flareExternal() {
    const halo = document.querySelector('.lamp-halo');
    if (halo) halo.style.opacity = document.documentElement.getAttribute('data-theme') !== 'light' ? '0.4' : '0.4';
  }

  global.LampSwitch = { build: build, flare: flareExternal };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})(window);
