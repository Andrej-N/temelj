/* ===========================================================================
   services-hover.js — lebdeća slika jela koja prati kursor preko liste usluga
   Samo na uređajima sa mišem; mekano prati kursor (lerp) za premium osećaj.
   =========================================================================== */
import { $, $$, hasFinePointer, lerp, prefersReducedMotion } from "./utils.js";

export function initServicesHover() {
  const cursor = $("[data-service-cursor]");
  const img = $("[data-service-cursor-img]");
  const services = $$("[data-service]");

  if (!cursor || !img || !services.length) return;
  if (!hasFinePointer()) return; // touch → preskoči (CSS već sakriva)

  let targetX = window.innerWidth / 2,
    targetY = window.innerHeight / 2,
    curX = targetX,
    curY = targetY,
    curScale = 0.85,
    visible = false,
    rafId = null;

  const reduce = prefersReducedMotion();

  const render = () => {
    // Mekano praćenje (ili trenutno ako je reduced-motion)
    const ease = reduce ? 1 : 0.14;
    curX = lerp(curX, targetX, ease);
    curY = lerp(curY, targetY, ease);
    curScale = lerp(curScale, visible ? 1 : 0.85, reduce ? 1 : 0.18);
    cursor.style.transform = `translate(${curX}px, ${curY}px) translate(-50%, -50%) scale(${curScale})`;
    rafId = requestAnimationFrame(render);
  };

  const start = () => {
    if (rafId == null) rafId = requestAnimationFrame(render);
  };
  const stop = () => {
    if (rafId != null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  window.addEventListener(
    "mousemove",
    (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    },
    { passive: true }
  );

  services.forEach((service) => {
    const src = service.getAttribute("data-img");
    if (src) {
      // Pre-učitaj sliku da nema treperenja
      const pre = new Image();
      pre.src = src;
    }

    service.addEventListener("mouseenter", () => {
      const url = service.getAttribute("data-img");
      if (url) img.src = url;
      visible = true;
      cursor.classList.add("is-visible");
      start();
    });

    service.addEventListener("mouseleave", () => {
      visible = false;
      cursor.classList.remove("is-visible");
      // Zaustavi rAF kad se animacija smiri
      setTimeout(stop, 400);
    });
  });
}
