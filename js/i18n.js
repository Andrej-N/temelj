/* ===========================================================================
   i18n.js — primenjuje SR/EN prevod na ceo sajt.
   Izvor teksta: i18n-data.js. Jezik se pamti u localStorage ("temelj-lang")
   i primenjuje pre prve boje preko inline skripte u <head> (html[lang]),
   da nema "flash-a" pogrešnog jezika kod povratnih poseta.
   =========================================================================== */
import { t as translate } from "./i18n-data.js";
import { $$ } from "./utils.js";

const STORAGE_KEY = "temelj-lang";
let currentLang = "sr";

export function t(key) {
  return translate(key, currentLang);
}

export function getLang() {
  return currentLang;
}

function applyStatic() {
  document.documentElement.lang = currentLang;
  document.title = t("meta.title");

  $$("[data-i18n]").forEach((el) => {
    const val = t(el.getAttribute("data-i18n"));
    if (val) el.textContent = val;
  });
  $$("[data-i18n-html]").forEach((el) => {
    const val = t(el.getAttribute("data-i18n-html"));
    if (val) el.innerHTML = val;
  });
  $$("[data-i18n-placeholder]").forEach((el) => {
    const val = t(el.getAttribute("data-i18n-placeholder"));
    if (val) el.setAttribute("placeholder", val);
  });
  $$("[data-i18n-aria-label]").forEach((el) => {
    const val = t(el.getAttribute("data-i18n-aria-label"));
    if (val) el.setAttribute("aria-label", val);
  });
  $$("[data-i18n-alt]").forEach((el) => {
    const val = t(el.getAttribute("data-i18n-alt"));
    if (val) el.setAttribute("alt", val);
  });
  $$("[data-i18n-content]").forEach((el) => {
    const val = t(el.getAttribute("data-i18n-content"));
    if (val) el.setAttribute("content", val);
  });

  $$("[data-lang-btn]").forEach((btn) => {
    const on = btn.getAttribute("data-lang-btn") === currentLang;
    btn.classList.toggle("is-active", on);
    btn.setAttribute("aria-pressed", String(on));
  });

  // Uskladi podrazumevani jezik PDF ponude u meni-modalu sa jezikom sajta
  // (samo kad modal NIJE otvoren — ne prekidamo korisnika koji ga već gleda).
  const pdfModal = document.querySelector("[data-pdf-modal]");
  if (pdfModal && !pdfModal.classList.contains("is-open")) {
    $$("[data-pdf-lang]", pdfModal).forEach((btn) => {
      const doc = btn.getAttribute("data-pdf-doc") || "";
      const isEn = doc.includes("-en.pdf");
      const on = isEn ? currentLang === "en" : currentLang === "sr";
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
  }
}

function setLang(lang) {
  currentLang = lang === "en" ? "en" : "sr";
  try {
    localStorage.setItem(STORAGE_KEY, currentLang);
  } catch (e) {
    /* privatni mod / blokiran storage — nastavi bez pamćenja */
  }
  applyStatic();
}

export function initI18n() {
  const stored = (() => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  })();
  currentLang = stored === "en" ? "en" : document.documentElement.lang === "en" ? "en" : "sr";

  applyStatic();

  $$("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang-btn");
      if (lang && lang !== currentLang) setLang(lang);
    });
  });
}
