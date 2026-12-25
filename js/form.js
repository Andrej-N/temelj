/* ===========================================================================
   form.js — validacija kontakt forme + slanje upita na info@temelj.rs
   preko FormSubmit-a (formsubmit.co) — bez backenda.
   Prvi upit šalje "Activate Form" mejl na info@temelj.rs; dok se forma ne
   aktivira, slanje vraća grešku. Vidi README → "Kontakt forma".
   =========================================================================== */
import { $, $$ } from "./utils.js";
import { t } from "./i18n.js";

const FORM_ENDPOINT = "https://formsubmit.co/ajax/info@temelj.rs";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function initForm() {
  const form = $("[data-contact-form]");
  if (!form) return;

  const statusEl = $("[data-form-status]", form);
  const submitBtn = $("[data-submit]", form);
  const submitLabel = $("[data-submit-label]", form);

  /* ---------- Validacija jednog polja ---------- */
  const validateField = (input) => {
    const field = input.closest(".field");
    const errorEl = field?.querySelector(".field__error");
    let message = "";

    if (input.hasAttribute("required") && !input.value.trim()) {
      message = t("form.required");
    } else if (input.type === "email" && input.value && !EMAIL_RE.test(input.value)) {
      message = t("form.invalidEmail");
    } else if (input.tagName === "SELECT" && input.hasAttribute("required") && !input.value) {
      message = t("form.selectOption");
    }

    if (field) field.classList.toggle("has-error", Boolean(message));
    if (errorEl) errorEl.textContent = message;
    return !message;
  };

  // Validacija "uživo" nakon prvog pokušaja
  $$("input, select, textarea", form).forEach((input) => {
    input.addEventListener("blur", () => {
      if (form.dataset.touched) validateField(input);
    });
    input.addEventListener("input", () => {
      const field = input.closest(".field");
      if (field?.classList.contains("has-error")) validateField(input);
    });
  });

  /* ---------- Submit ---------- */
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    form.dataset.touched = "true";

    const inputs = $$("input, select, textarea", form);
    const valid = inputs.map(validateField).every(Boolean);

    if (statusEl) {
      statusEl.className = "contact-form__status";
      statusEl.textContent = "";
    }

    if (!valid) {
      if (statusEl) {
        statusEl.textContent = t("form.checkFields");
        statusEl.classList.add("is-error");
      }
      // Fokusiraj prvo neispravno polje
      form.querySelector(".has-error input, .has-error select, .has-error textarea")?.focus();
      return;
    }

    /* ---- Slanje preko FormSubmit-a (upiti stižu na info@temelj.rs) ----
       AJAX endpoint vraća JSON umesto preusmeravanja na formsubmit.co stranicu. */
    submitBtn?.classList.add("is-loading");
    if (submitLabel) submitLabel.textContent = t("form.sending");

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const data = await res.json().catch(() => ({}));
      // FormSubmit vraća success kao string ("true"/"false")
      if (!res.ok || String(data.success) !== "true") {
        throw new Error(data.message || `HTTP ${res.status}`);
      }

      form.reset();
      delete form.dataset.touched;
      if (statusEl) {
        statusEl.textContent = t("form.success");
        statusEl.classList.add("is-success");
      }
    } catch (err) {
      if (statusEl) {
        statusEl.textContent = t("form.error");
        statusEl.classList.add("is-error");
      }
    } finally {
      submitBtn?.classList.remove("is-loading");
      if (submitLabel) submitLabel.textContent = t("form.submit");
    }
  });
}
