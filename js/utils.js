/* ===========================================================================
   utils.js — male pomoćne funkcije (deljene između modula)
   =========================================================================== */

/** Da li korisnik traži smanjeni pokret? */
export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Da li je uređaj sa preciznim pokazivačem (miš)? */
export const hasFinePointer = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Linearna interpolacija */
export const lerp = (start, end, t) => start + (end - start) * t;

/** Ograniči vrednost na opseg */
export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

/** requestAnimationFrame throttle — poziva fn najviše jednom po frame-u */
export function rafThrottle(fn) {
  let ticking = false;
  return function (...args) {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      fn.apply(this, args);
      ticking = false;
    });
  };
}

/** Debounce */
export function debounce(fn, wait = 150) {
  let t;
  return function (...args) {
    clearTimeout(t);
    t = setTimeout(() => fn.apply(this, args), wait);
  };
}

/** Bezbedan querySelector (ne baca grešku ako element ne postoji) */
export const $ = (sel, ctx = document) => ctx.querySelector(sel);
export const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
