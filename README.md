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

## 📨 Povezivanje forme (pravo slanje mejlova)

Forma trenutno radi **bez backenda** (prikazuje success poruku preko JS-a).
Da bi stvarno slala upite, najlakše je preko besplatnog servisa:

### Opcija A — [Formspree](https://formspree.io)
1. Napravi formu i uzmi endpoint (npr. `https://formspree.io/f/abcdefg`).
2. U `index.html` postavi: `<form ... action="https://formspree.io/f/abcdefg" method="POST">`.
3. U `js/form.js` odkomentariši `fetch` blok (označen u kodu) i ukloni `setTimeout` simulaciju.

### Opcija B — [Web3Forms](https://web3forms.com) (bez registracije)
1. Uzmi `access_key`.
2. Dodaj skriveno polje: `<input type="hidden" name="access_key" value="TVOJ-KLJUC">`.
3. Postavi `action="https://api.web3forms.com/submit"` i odkomentariši `fetch` u `form.js`.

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
- [ ] Zameni brend i kontakt podatke (vidi gore)
- [ ] Zameni demo slike svojim fotografijama + dodaj `og-cover.jpg`
- [ ] Poveži formu (Formspree/Web3Forms)
- [ ] Zameni domen u meta/robots/sitemap
- [ ] (Opciono) dodaj `apple-touch-icon.png` 180×180 u `assets/icons/`

---

## 🎨 Brza personalizacija boja

Sve boje su u `css/variables.css`. Promeni samo akcenat:

```css
--c-accent: #c0532e;       /* terakota → tvoja boja */
--c-accent-deep: #9c3f20;  /* tamnija varijanta za hover */
```

Paleta je namerno topla i minimalistička; hrana na slikama nosi ostatak boje.
# temelj
