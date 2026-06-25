/* ===========================================================================
   reveal.js — scroll-triggered reveal animacije + hero line reveal
   Koristi IntersectionObserver (performantno, bez scroll listenera)
   =========================================================================== */
import { $, $$, prefersReducedMotion } from "./utils.js";

export function initReveal() {
  /* ---------- Hero: mask line reveal pri učitavanju ---------- */
  const hero = $(".hero");
  if (hero) {
    // Postavi indeks svakoj liniji (za stepenasti delay u CSS-u)
    $$("[data-hero-line]", hero).forEach((line, i) => {
      line.parentElement.style.setProperty("--line-i", i);
    });
    // Pokreni nakon što fontovi/layout legnu
    requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add("is-ready")));
  }

  /* ---------- Opšti scroll reveal ---------- */
  const items = $$("[data-reveal]");
  if (!items.length) return;

  // Primeni custom delay iz data atributa
  items.forEach((el) => {
    const d = el.getAttribute("data-reveal-delay");
    if (d) el.style.setProperty("--reveal-delay", `${d}ms`);
  });

  // Reduced motion ili nema podrške → prikaži odmah
  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target); // animiraj samo jednom
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  items.forEach((el) => observer.observe(el));
}
