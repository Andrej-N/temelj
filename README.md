# Vaš brend — Ketering (landing sajt)

Minimalističan, brz i SEO-spreman landing za ketering biznis.
Čist **HTML / CSS / JavaScript** — bez frameworka, bez build koraka.

> Vizuelni pravac: *topli editorial* — krem pozadina, espresso tekst, terakota
> akcenat, serif naslovi (Fraunces) + clean sans (Inter). Smooth scroll-reveal
> animacije, hover image-reveal na uslugama, horizontalna meni galerija.
> **Bez line-art pozadina** — čisti blokovi i tipografija nose dizajn.

---

## 📁 Struktura projekta

```
KETERING/
├── index.html              # Kompletna stranica (semantički HTML + SEO + JSON-LD)
├── css/
│   ├── reset.css           # Moderan CSS reset
│   ├── variables.css       # Design tokeni (boje, font, razmaci) ← MENJAJ OVDE
│   ├── base.css            # Tipografija, osnovni elementi, fokus
│   ├── layout.css          # Container, header, footer, grid-ovi
│   ├── components.css      # Dugmad, forma, media okviri, scroll progress
│   ├── sections.css        # Stilovi po sekciji (hero, usluge, meni...)
│   ├── animations.css      # Keyframes + scroll reveal klase
│   └── responsive.css      # Breakpoint-ovi (1024 / 860 / 768 / 520px)
├── js/
│   ├── main.js             # Ulazna tačka — pokreće sve module (ES modul)
│   ├── utils.js            # Pomoćne funkcije (lerp, throttle, $...)
│   ├── nav.js              # Sticky header, mobilni meni, scroll spy, to-top
│   ├── reveal.js           # IntersectionObserver scroll reveal + hero reveal
│   ├── services-hover.js   # Lebdeća slika koja prati kursor (usluge)
│   ├── gallery.js          # Drag-to-scroll horizontalna meni galerija
│   └── form.js             # Validacija + slanje kontakt forme
├── assets/
│   ├── favicon.svg
│   ├── images/             # (opciono) lokalne slike — vidi „Slike" niže
│   └── icons/
├── robots.txt
├── sitemap.xml
├── site.webmanifest
└── README.md
```

---

## ▶️ Pokretanje (lokalno)

Sajt koristi **ES module** (`<script type="module">`), zato ga treba servirati
preko lokalnog servera (otvaranje `index.html` duplim klikom neće učitati JS
zbog CORS pravila za module).

Izaberi bilo koju opciju:

```bash
# Node (preporučeno)
npx serve .

# ili Python 3
python -m http.server 8000

# ili VS Code ekstenzija "Live Server" → desni klik na index.html → Open with Live Server
```

Zatim otvori `http://localhost:8000` (ili port koji alat ispiše).

---

## ✏️ Zamena brenda (placeholder → tvoje ime)

Trenutni naziv je **„Vaš brend"**. Zameni ga na sledećim mestima:

| Fajl | Šta zameniti |
|------|--------------|
| `index.html` `<head>` | `<title>`, `meta description`, `og:*`, `twitter:*` |
| `index.html` JSON-LD | `name`, `telephone`, `email`, `address`, `geo`, `sameAs`, `aggregateRating` |
| `index.html` header/footer | `.brand__name` wordmark |
| `index.html` kontakt | telefon, email, WhatsApp (traži komentar `ZAMENI`) |
| `css/variables.css` | boje brenda (`--c-accent` itd.) ako želiš drugu paletu |
| `robots.txt`, `sitemap.xml`, manifest | zameni domen `vasbrend.rs` svojim |

> Sva mesta sa kontakt podacima su označena komentarom `ZAMENI` u `index.html`.

---

## 🖼️ Slike

Demo koristi **Unsplash** slike (preko CDN-a) radi brzog prikaza. Svaka slika
ima `onerror` zaštitu — ako se ne učita, ostaje topli blok umesto „slomljene"
slike, pa layout nikad ne izgleda pokvareno.

**Za produkciju** zameni `src` svojim fotografijama:
1. Stavi slike u `assets/images/`.
2. Promeni `src="https://images.unsplash.com/..."` u `src="assets/images/tvoja-slika.jpg"`.
3. Zadrži `width`/`height` atribute (sprečavaju „skakanje" layouta — CLS).
4. Dodaj `assets/images/og-cover.jpg` (1200×630px) za deljenje na društvenim mrežama.

> Saveti: koristi **WebP/AVIF**, kompresuj slike (npr. [squoosh.app](https://squoosh.app)),
> drži hero sliku ispod ~200KB.

---

## 📨 Kontakt forma (FormSubmit → info@temelj.rs)

Forma šalje upite na **info@temelj.rs** preko besplatnog servisa
[FormSubmit](https://formsubmit.co) — bez backenda i bez naloga.

- Endpoint je u `js/form.js` (`FORM_ENDPOINT = "https://formsubmit.co/ajax/info@temelj.rs"`).
- Skrivena polja u `index.html`: `_subject` (naslov mejla), `_template=table`,
  `_captcha=false` i `_honey` (honeypot protiv spam botova).
- Polje `email` FormSubmit automatski koristi kao *Reply-To* — odgovor na mejl ide direktno klijentu.

**Aktivacija (jednom, posle objave):**
1. Pošalji jedan probni upit sa objavljenog sajta.
2. Na **info@temelj.rs** stiže mejl od FormSubmit-a — klikni **„Activate Form"**.
3. Od tada svi upiti stižu na taj mejl. Dok forma nije aktivirana, sajt prikazuje poruku o grešci.

> Opciono: posle aktivacije FormSubmit šalje i „random string" adresu — može da zameni
> `info@temelj.rs` u endpoint-u da mejl ne bude vidljiv u kodu.

---

## 🚀 Deploy

Statički sajt — radi na bilo kom hostingu. Najlakše:

- **Vercel:** `npx vercel` (ili prevuci folder na vercel.com) — bez konfiguracije.
- **Netlify:** prevuci folder na app.netlify.com/drop.
- **GitHub Pages:** push na repo → Settings → Pages → izvor `main /root`.
- **Klasičan hosting:** uploaduj sve fajlove u `public_html/`.

Posle deploy-a:
- Zameni `https://www.vasbrend.rs/` svojim domenom u `index.html`, `robots.txt`,
  `sitemap.xml` i manifestu.
- Pošalji `sitemap.xml` u [Google Search Console](https://search.google.com/search-console).

---

## ✅ Šta je već urađeno (SEO + kvalitet)

- ✅ Semantički HTML5 (`header/nav/main/section/article/footer`, h1–h3 hijerarhija)
- ✅ Meta description, Open Graph, Twitter Card, canonical, theme-color
- ✅ **JSON-LD** strukturirani podaci (`Caterer` schema → rich rezultati u Google-u)
- ✅ `robots.txt` + `sitemap.xml` + `site.webmanifest`
- ✅ Pristupačnost: skip-link, `:focus-visible`, ARIA labele, label-ovi za polja
- ✅ `prefers-reduced-motion` — animacije se gase za korisnike koji to traže
- ✅ Performanse: `preconnect`, `font-display: swap`, lazy slike, `width/height`
- ✅ Responsive: testirano na 1440 / 1024 / 768 / 520 / 375px
- ✅ Bez eksternih JS biblioteka (0 dependency) — sve vanilla

### Pre nego što objaviš (kratka lista)
- [x] Kontakt podaci (telefon, email, Instagram) — adresa u JSON-LD je još placeholder
- [ ] Zameni demo slike svojim fotografijama + dodaj `og-cover.jpg`
- [x] Forma povezana (FormSubmit → info@temelj.rs) — [ ] aktivirati preko mejla
- [ ] Zameni domen u meta/robots/sitemap
- [ ] (Opciono) dodaj `apple-touch-icon.png` 180×180 u `assets/icons/`

---

## 🔤 Slova „j" i „f" u naslovima

Fraunces (font naslova) ima upadljivo drugačije `j` i `f`. Ta dva slova se zato
uzimaju iz **Playfair Display**, a sva ostala ostaju Fraunces:

- `index.html` učitava Playfair samo za ta dva slova (`&text=jf` → `unicode-range: U+66, U+6A`).
- `css/variables.css`: `--font-display: "Playfair Display", "Fraunces", …` — browser uzima
  j/f iz Playfair-a, a za sve ostale znakove pada na Fraunces.

Za povratak na originalno j/f: ukloni `"Playfair Display"` iz `--font-display` (i `<link>` u `index.html`).

---

## 🎨 Brza personalizacija boja

Sve boje su u `css/variables.css`. Promeni samo akcenat:

```css
--c-accent: #c0532e;       /* terakota → tvoja boja */
--c-accent-deep: #9c3f20;  /* tamnija varijanta za hover */
```

Paleta je namerno topla i minimalistička; hrana na slikama nosi ostatak boje.
# temelj
