/* ===========================================================================
   main.js — ulazna tačka. Inicijalizuje sve module nakon učitavanja DOM-a.
   Učitava se kao ES modul: <script type="module" src="js/main.js">
   =========================================================================== */
import { initNav } from "./nav.js";
import { initReveal } from "./reveal.js";
import { initServicesHover } from "./services-hover.js";
import { initGallery } from "./gallery.js";
import { initMenuModal } from "./menu-modal.js";
import { initForm } from "./form.js";
import { $ } from "./utils.js";

function boot() {
  // Tekuća godina u footeru
  const yearEl = $("[data-year]");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Moduli — svaki je zaštićen unutar svoje provere, ali ih bezbedno omotamo
  const modules = [initNav, initReveal, initServicesHover, initGallery, initMenuModal, initForm];
  modules.forEach((init) => {
    try {
      init();
    } catch (err) {
      // Jedan modul ne sme da obori ostale
      console.error("[init] modul nije uspeo:", err);
    }
  });

  document.documentElement.classList.add("js-ready");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
