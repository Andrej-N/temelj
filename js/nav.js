/* ===========================================================================
   nav.js — header stanje, mobilni meni, scroll progress, active link,
            smooth anchor scroll i "nazad na vrh"
   =========================================================================== */
import { $, $$, rafThrottle } from "./utils.js";

export function initNav() {
  const header = $("[data-header]");
  const progress = $("[data-progress]");
  const toTop = $("[data-to-top]");
  const navLinks = $$(".nav__link");
  // Neki nav linkovi (npr. "Meni") vode na PDF, ne na #anchor — preskoči ih.
  const sections = navLinks
    .map((l) => {
      const href = l.getAttribute("href") || "";
      return href.startsWith("#") ? document.querySelector(href) : null;
    })
    .filter(Boolean);

  const headerH = () => header?.offsetHeight ?? 80;

  /* ---------- Scroll: header stanje + progress + to-top ---------- */
  const onScroll = rafThrottle(() => {
    const y = window.scrollY;

    header?.classList.toggle("is-scrolled", y > 24);
    toTop?.classList.toggle("is-visible", y > 600);

    if (progress) {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docH > 0 ? y / docH : 0;
      progress.style.width = `${Math.min(ratio * 100, 100)}%`;
    }
  });
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobilni meni ----------
     Hamburger se vodi iz malog inline skripta u index.html (nije modul),
     da radi i kada se ovaj ES modul ne učita (file://). Ovde namerno NEMA
     vezivanja za toggle — inače bi se dvostruko okidalo i poništavalo. */

  /* ---------- Smooth scroll za sve anchor linkove (sa offsetom) ---------- */
  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (id === "#" || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      const top =
        target.getBoundingClientRect().top + window.scrollY - headerH() + 2;
      window.scrollTo({ top, behavior: "smooth" });
      // Ažuriraj URL bez skoka
      history.pushState(null, "", id);
    });
  });

  /* ---------- Active link (scroll spy) ---------- */
  if (sections.length && "IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((l) =>
            l.classList.toggle("is-active", l.getAttribute("href") === id)
          );
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => spy.observe(s));
  }
}
