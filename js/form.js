/* ===========================================================================
   form.js — validacija kontakt forme + simulirano slanje (bez backenda)
   Za pravo slanje: vidi README → "Povezivanje forme" (Formspree/Web3Forms).
   =========================================================================== */
import { $, $$ } from "./utils.js";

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
      message = "Ovo polje je obavezno.";
    } else if (input.type === "email" && input.value && !EMAIL_RE.test(input.value)) {
      message = "Unesite ispravnu email adresu.";
    } else if (input.tagName === "SELECT" && input.hasAttribute("required") && !input.value) {
      message = "Izaberite opciju.";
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
        statusEl.textContent = "Proverite označena polja.";
        statusEl.classList.add("is-error");
      }
      // Fokusiraj prvo neispravno polje
      form.querySelector(".has-error input, .has-error select, .has-error textarea")?.focus();
      return;
    }

    /* ---- Simulacija slanja ----
       ZAMENI ovaj blok stvarnim fetch-om kada povežeš endpoint:

       const res = await fetch(form.action, {
         method: "POST",
         headers: { Accept: "application/json" },
         body: new FormData(form),
       });
       if (!res.ok) throw new Error("Network");
    */
    submitBtn?.classList.add("is-loading");
    if (submitLabel) submitLabel.textContent = "Šaljem…";

    try {
      await new Promise((r) => setTimeout(r, 900)); // simulacija mreže

      form.reset();
      delete form.dataset.touched;
      if (statusEl) {
        statusEl.textContent =
          "Hvala! Vaš upit je primljen — javljamo se u roku od 24h.";
        statusEl.classList.add("is-success");
      }
    } catch (err) {
      if (statusEl) {
        statusEl.textContent =
          "Došlo je do greške. Pokušajte ponovo ili nas pozovite direktno.";
        statusEl.classList.add("is-error");
      }
    } finally {
      submitBtn?.classList.remove("is-loading");
      if (submitLabel) submitLabel.textContent = "Pošalji upit";
    }
  });
}
