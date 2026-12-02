/* ═══════════════════════════════════════════════════════════════════
   TARUN SAINI — PORTFOLIO
   THEME LOGOS · custom bronze SVG marks for home / work cards
   Each project maps to a hand-drawn bronze monogram. Rendered with
   currentColor so they adapt to dark/light themes automatically.
   ═══════════════════════════════════════════════════════════════════ */
(function (global) {
  'use strict';

  // bronze gradient id — shared across marks so fills stay consistent
  const GID = 'bronzeGrad';

  // helper: wrap an SVG body in a consistent, theme-aware <svg>
  function svg(body, viewBox) {
    return (
      '<svg viewBox="' + (viewBox || '0 0 48 48') + '" fill="none" xmlns="http://www.w3.org/2000/svg" ' +
      'class="tl-svg" aria-hidden="true" focusable="false">' +
      '<defs><linearGradient id="' + GID + '" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">' +
      '<stop offset="0" stop-color="var(--bronze-lt)"/>' +
      '<stop offset=".5" stop-color="var(--bronze)"/>' +
      '<stop offset="1" stop-color="var(--bronze-dp)"/>' +
      '</linearGradient></defs>' + body + '</svg>'
    );
  }

  const MARKS = {
    /* HappyTask — target + booking check */
    'target-booking': svg(
      '<circle cx="24" cy="24" r="18" stroke="url(#' + GID + ')" stroke-width="2.4"/>' +
      '<circle cx="24" cy="24" r="10.5" stroke="url(#' + GID + ')" stroke-width="2.4"/>' +
      '<circle cx="24" cy="24" r="4.4" fill="url(#' + GID + ')"/>' +
      '<path d="M24 31.5l6.2 6.2" stroke="url(#' + GID + ')" stroke-width="2.6" stroke-linecap="round"/>'
    ),

    /* IndreamPay — wallet + coin */
    'wallet-pay': svg(
      '<rect x="7" y="13" width="34" height="24" rx="5" stroke="url(#' + GID + ')" stroke-width="2.4"/>' +
      '<path d="M7 20h34" stroke="url(#' + GID + ')" stroke-width="2.2"/>' +
      '<rect x="31" y="19" width="8" height="6" rx="2.4" fill="url(#' + GID + ')"/>' +
      '<circle cx="16" cy="28.5" r="3.6" fill="url(#' + GID + ')"/>'
    ),

    /* GorillaTrades — rising chart + summit */
    'gorilla-trade': svg(
      '<path d="M8 33l8.5-9 6 5 7-11 9 7" stroke="url(#' + GID + ')" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M31 12h6v6" stroke="url(#' + GID + ')" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="34" cy="15" r="2" fill="url(#' + GID + ')"/>' +
      '<path d="M8 37h32" stroke="url(#' + GID + ')" stroke-width="2" stroke-linecap="round" opacity=".55"/>'
    ),

    /* TutorLock — book + padlock */
    'tutor-lock': svg(
      '<path d="M24 8c-4.5 3.2-7 7.4-7 12.5V24h14v-3.5C31 15.4 28.5 11.2 24 8z" stroke="url(#' + GID + ')" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<rect x="14.5" y="24" width="19" height="15" rx="3.4" stroke="url(#' + GID + ')" stroke-width="2.4"/>' +
      '<path d="M20 24v-3a4 4 0 0 1 8 0v3" stroke="url(#' + GID + ')" stroke-width="2.3"/>' +
      '<circle cx="24" cy="30.5" r="2.1" fill="url(#' + GID + ')"/>'
    ),

    /* UnisealCR — scan frame + seal dot */
    'scan-seal': svg(
      '<rect x="8" y="8" width="32" height="32" rx="4" stroke="url(#' + GID + ')" stroke-width="2.4"/>' +
      '<path d="M8 16h32M16 8v32" stroke="url(#' + GID + ')" stroke-width="2.2" opacity=".6"/>' +
      '<rect x="15.5" y="15.5" width="6" height="6" rx="1.4" stroke="url(#' + GID + ')" stroke-width="2"/>' +
      '<rect x="26.5" y="15.5" width="6" height="6" rx="1.4" stroke="url(#' + GID + ')" stroke-width="2"/>' +
      '<rect x="15.5" y="26.5" width="6" height="6" rx="1.4" stroke="url(#' + GID + ')" stroke-width="2"/>' +
      '<circle cx="29.5" cy="29.5" r="3" fill="url(#' + GID + ')"/>'
    ),

    /* BaOui — language globe */
    'language-globe': svg(
      '<circle cx="24" cy="24" r="16" stroke="url(#' + GID + ')" stroke-width="2.3"/>' +
      '<ellipse cx="24" cy="24" rx="6.5" ry="16" stroke="url(#' + GID + ')" stroke-width="2" opacity=".7"/>' +
      '<path d="M9 24h30M14 14c4 3 4 17 0 20M34 14c-4 3-4 17 0 20" stroke="url(#' + GID + ')" stroke-width="1.7" opacity=".55"/>' +
      '<path d="M24 12c2 4 2 20 0 24" stroke="url(#' + GID + ')" stroke-width="1.7" opacity=".55"/>'
    ),

    /* AlarmManager — alarm clock */
    'alarm-clock': svg(
      '<circle cx="24" cy="26" r="15" stroke="url(#' + GID + ')" stroke-width="2.4"/>' +
      '<path d="M18.5 8h11l-2 6M30.5 8h-11l2 6" stroke="url(#' + GID + ')" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M24 26V18" stroke="url(#' + GID + ')" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M24 26l4-2.5" stroke="url(#' + GID + ')" stroke-width="2.2" stroke-linecap="round"/>' +
      '<circle cx="24" cy="26" r="2" fill="url(#' + GID + ')"/>'
    )
  };

  // resolve a themeLogo token ("custom-svg:<key>") to SVG markup
  function getThemeLogo(token) {
    if (!token) return '';
    const key = token.indexOf('custom-svg:') === 0 ? token.slice('custom-svg:'.length) : token;
    return MARKS[key] || '';
  }

  global.ThemeLogos = { getThemeLogo: getThemeLogo, MARKS: MARKS };
})(window);
