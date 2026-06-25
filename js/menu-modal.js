/* ===========================================================================
   menu-modal.js — modal sa ugrađenim PDF prikazom kompletne ponude.
   Otvara ga dugme [data-menu-open] ("Vidi kompletnu ponudu").

   • PDF se učitava tek pri prvom otvaranju (data-pdf-src → iframe.src) — brže.
   • Više jezika: svako [data-pdf-lang] dugme nosi svoj data-pdf-src.
   • Na dodirnim/uskim ekranima (npr. iOS Safari ne ume da ugradi PDF u iframe)
     umesto praznog okvira prikazujemo poruku sa dugmetom „Otvori PDF".
   =========================================================================== */
import { $, $$ } from "./utils.js";

export function initMenuModal() {
  const modal = $("[data-pdf-modal]");
  if (!modal) return;

  const frame = $("[data-pdf-frame]", modal);
  const frameWrap = $("[data-pdf-framewrap]", modal);
  const fallback = $("[data-pdf-fallback]", modal);
  const fallbackLink = $("[data-pdf-fallback-link]", modal);
  const openers = $$("[data-menu-open]");
  const closers = $$("[data-pdf-close]", modal);
  const langBtns = $$("[data-pdf-lang]", modal);
  const directLinks = $$("[data-pdf-direct]", modal);

  // Ugrađeni PDF prikaz nije pouzdan na dodirnim/uskim ekranima → fallback poruka.
  const cantEmbed = window.matchMedia("(max-width: 820px), (pointer: coarse)").matches;

  let lastFocus = null;

  const activeBtn = () =>
    langBtns.find((b) => b.classList.contains("is-active")) || langBtns[0] || null;

  const srcFor = (btn) => btn?.getAttribute("data-pdf-src") || "";

  const showLang = (btn) => {
    const src = srcFor(btn);
    if (!src) return;

    // Ažuriraj direktne linkove (otvori/preuzmi) na izabrani jezik
    directLinks.forEach((a) => a.setAttribute("href", src));
    if (fallbackLink) fallbackLink.setAttribute("href", src);

    if (cantEmbed) {
      if (frameWrap) frameWrap.hidden = true;
      if (fallback) fallback.style.display = "block";
      return;
    }
    if (frameWrap) frameWrap.hidden = false;
    if (fallback) fallback.style.display = "none";
    if (frame) {
      // #view=FitH → prikaz po širini strane
      const next = src + "#view=FitH";
      if (frame.getAttribute("src") !== next) frame.setAttribute("src", next);
    }
  };

  const open = () => {
    lastFocus = document.activeElement;
    showLang(activeBtn());
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $(".pdf-modal__close", modal)?.focus();
  };

  const close = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus instanceof HTMLElement) lastFocus.focus();
  };

  openers.forEach((b) =>
    b.addEventListener("click", (e) => {
      e.preventDefault();
      open();
    })
  );
  closers.forEach((b) => b.addEventListener("click", close));

  // Prebacivanje jezika (SR / EN …)
  langBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      langBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      showLang(btn);
    })
  );

  // Escape zatvara
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      close();
      lastFocus instanceof HTMLElement && lastFocus.focus();
    }
  });

  // Jednostavan focus-trap unutar modala
  modal.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const focusables = $$(
      'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])',
      modal
    ).filter((el) => !el.hasAttribute("hidden") && el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}
