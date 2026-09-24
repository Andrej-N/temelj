/* ===========================================================================
   menu-modal.js — modal sa prikazom kompletnog menija kao slike.
   Otvara ga dugme/link [data-menu-open] ("Meni", "Vidi kompletnu ponudu").

   • Meni se prikazuje kao ČISTA SLIKA (unapred renderovana iz PDF-a) — bez
     PDF viewer chrome-a (zoom, thumbnails, sive margine). Radi identično na
     svim uređajima, uključujući iOS Safari koji ne ume da ugradi PDF u iframe.
   • Više jezika: svako [data-pdf-lang] dugme nosi svoju sliku (data-pdf-src)
     i pravi PDF fajl za "Otvori u novom tabu" (data-pdf-doc).
   =========================================================================== */
import { $, $$ } from "./utils.js";

export function initMenuModal() {
  const modal = $("[data-pdf-modal]");
  if (!modal) return;

  const image = $("[data-pdf-image]", modal);
  const openers = $$("[data-menu-open]");
  const closers = $$("[data-pdf-close]", modal);
  const langBtns = $$("[data-pdf-lang]", modal);
  const directLinks = $$("[data-pdf-direct]", modal);

  let lastFocus = null;

  const activeBtn = () =>
    langBtns.find((b) => b.classList.contains("is-active")) || langBtns[0] || null;

  // Na mobilnom se prikazuje vertikalna verzija menija (data-pdf-src-mobile)
  const mobileMq = window.matchMedia("(max-width: 768px)");

  const showLang = (btn) => {
    const imgSrc =
      (mobileMq.matches && btn?.getAttribute("data-pdf-src-mobile")) ||
      btn?.getAttribute("data-pdf-src") ||
      "";
    const docHref = btn?.getAttribute("data-pdf-doc") || "";
    if (!imgSrc) return;

    // Ažuriraj "Otvori u novom tabu" na pravi PDF fajl za izabrani jezik
    if (docHref) directLinks.forEach((a) => a.setAttribute("href", docHref));

    if (image && image.getAttribute("src") !== imgSrc) image.setAttribute("src", imgSrc);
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

  // Promena širine (rotacija telefona, resize) — zameni sliku ako je modal otvoren
  mobileMq.addEventListener?.("change", () => {
    if (modal.classList.contains("is-open")) showLang(activeBtn());
  });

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
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
