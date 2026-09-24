/* ===========================================================================
   i18n-data.js — SR/EN rečnik za ceo sajt.
   Struktura: ugnježdeni objekti, svaki list ima { sr, en }.
   Ime brenda "Темељ" se NE prevodi — uvek se piše na ćirilici, u oba jezika
   (eksplicitan zahtev klijenta), pa je već ugrađeno u tekstove ispod.
   =========================================================================== */
export const translations = {
  meta: {
    title: {
      sr: "Темељ — Gde ketering postaje iskustvo",
      en: "Темељ — Where catering becomes an experience",
    },
    description: {
      sr: "Темељ je ketering koji veruje u kvalitet koji ne traži objašnjenje. Sezonska jela, pažljivo osmišljen meni i besprekorno posluženje u Novom Sadu i okolini.",
      en: "Темељ is a catering studio that believes in quality that speaks for itself. Thoughtfully composed seasonal menus and flawless service in Novi Sad and beyond.",
    },
  },

  skip: { sr: "Preskoči na sadržaj", en: "Skip to content" },

  brand: {
    home: { sr: "Темељ — početna", en: "Темељ — home" },
    logoAlt: { sr: "Темељ", en: "Темељ" },
  },

  nav: {
    about: { sr: "O nama", en: "About" },
    selection: { sr: "Ponuda", en: "Selection" },
    menu: { sr: "Meni", en: "Menu" },
    contact: { sr: "Kontakt", en: "Contact" },
    ariaMain: { sr: "Glavna navigacija", en: "Main navigation" },
    ariaMobile: { sr: "Mobilna navigacija", en: "Mobile navigation" },
    open: { sr: "Otvori meni", en: "Open menu" },
    close: { sr: "Zatvori meni", en: "Close menu" },
  },

  cta: {
    primary: { sr: "Zatraži ponudu", en: "Get in touch" },
    secondary: { sr: "Pogledaj meni", en: "View menu" },
  },

  hero: {
    title: {
      sr: "Gde ketering postaje iskustvo",
      en: "Where catering becomes an experience",
    },
    intro1a: {
      sr: "Темељ je nastao iz ideje da ono što ostavlja utisak nikada nije slučajno. Da iza svakog detalja postoji namera, iza svake odluke stoji razlog, a iza svakog iskustva pažnja koja se možda ne vidi odmah, ali se oseća.",
      en: "Темељ was born from the belief that the things that leave a lasting impression are never accidental. That behind every detail there is intention, behind every decision a reason, and behind every experience the kind of care that may not be seen immediately, but can always be felt.",
    },
    intro1b: {
      sr: "Verujemo u kvalitet koji ne traži objašnjenje. U jednostavnost koja nastaje tek kada se ukloni sve suvišno. U stvari koje imaju smisao, trajanje i razlog da postoje.",
      en: "We believe in quality that speaks for itself. In simplicity that emerges only when everything unnecessary is removed. In things that have meaning, purpose, and a reason to exist.",
    },
    intro2a: {
      sr: "Zato je Темељ više od imena. To je način na koji pristupamo svemu što stvaramo. Sve počinje od odluke da se stvari rade kako treba, čak i kada je to teži put.",
      en: "That is why Темељ is more than a name. It is the way we approach everything we create. It all begins with the decision to do things the right way, even when it is the harder path.",
    },
    intro2b: {
      sr: "Темељ je nastao upravo iz tog uverenja. Ne da ostavi najglasniji utisak, već onaj koji traje.",
      en: "Темељ was built on that very belief. Not to make the loudest impression, but to leave one that lasts.",
    },
    imageAlt: {
      sr: "Bistro rolnice punjene slaninom i sirom, sveže iz rerne",
      en: "Freshly baked bistro rolls filled with bacon and cheese",
    },
    scroll: { sr: "Skroluj", en: "Scroll" },
  },

  pause: {
    built: { sr: "Građeno s namerom", en: "Built with intention" },
    foundation: {
      sr: "Sve što traje počinje od dobrog temelja.",
      en: "Everything built to last starts with a strong foundation.",
    },
    thoughtful: {
      sr: "Verujemo u promišljenost više nego u prečice.",
      en: "We believe in doing things right rather than taking shortcuts.",
    },
  },

  ponuda: {
    title: { sr: "Ono što stvaramo", en: "What we create" },
    hint: { sr: "Prevuci", en: "Swipe" },
    cta: { sr: "Vidi kompletnu ponudu", en: "View full selection" },
  },

  dish: {
    d1: {
      cat: { sr: "Složeno", en: "Sandwiches & Sliders" },
      name: { sr: "Siguran – juneći", en: "Siguran" },
      alt: {
        sr: "Tri mini burgera naslagana jedan pored drugog na dasci",
        en: "Three mini sliders lined up on a wooden board",
      },
    },
    d2: {
      cat: { sr: "Otkriveno", en: "Spreads" },
      name: { sr: "Fruškogorska – pašteta", en: "Fruškogorska Pâté" },
      alt: {
        sr: "Tri vrste paštete servirane na slanim keksićima",
        en: "Three kinds of pâté served on savory crackers",
      },
    },
    d3: {
      cat: { sr: "Od kuće", en: "Темељ Originals" },
      name: { sr: "Marinara zalogaj", en: "Marinara Bite" },
      alt: {
        sr: "Mini zalogaji sa sosom i sirom na drvenoj dasci",
        en: "Mini bites topped with sauce and cheese on a wooden board",
      },
    },
    d4: {
      cat: { sr: "Složeno", en: "Sandwiches & Sliders" },
      name: { sr: "Na sprat – focaccia", en: "Na sprat – Focaccia" },
      alt: {
        sr: "Sendvič od focacce sa šunkom, mocarelom i rukolom",
        en: "Focaccia sandwich with ham, mozzarella and arugula",
      },
    },
    d5: {
      cat: { sr: "Iz kore", en: "Phyllo Pies" },
      name: { sr: "Sirna, mesna, biljna", en: "Sirna, Mesna, Biljna" },
      alt: {
        sr: "Tri vrste rolnica od kore na drvenoj dasci",
        en: "Three kinds of phyllo rolls on a wooden board",
      },
    },
    d6: {
      cat: { sr: "Iz testa", en: "Classics" },
      name: { sr: "Zlatni klasik", en: "Zlatni klasik" },
      alt: {
        sr: "Zlatno zapečene rolnice posute parmezanom",
        en: "Golden-baked rolls dusted with parmesan",
      },
    },
    d7: {
      cat: { sr: "Od kuće", en: "Темељ Originals" },
      name: { sr: "Bistro rolnica", en: "Bistro roll" },
      alt: {
        sr: "Bistro rolnice punjene slaninom i sirom",
        en: "Bistro rolls filled with bacon and cheese",
      },
    },
  },

  gallery: {
    title: { sr: "Galerija", en: "Gallery" },
    cta: { sr: "Više na Instagramu →", en: "More on Instagram →" },
    img1: {
      sr: "Slajderi sa čupanim mesom i pečenom piletinom",
      en: "Sliders with pulled meat and crispy chicken",
    },
    img2: {
      sr: "Rolnice od testa sa susamom, sveže pečene",
      en: "Freshly baked pastry rolls with sesame",
    },
    img3: {
      sr: "Mini čizburgeri sa kiselim krastavčićima",
      en: "Mini cheeseburgers with pickles",
    },
    img4: {
      sr: "Slane rolnice od lisnatog testa, izbor od tri vrste",
      en: "Savory puff pastry pinwheels, three varieties",
    },
    img5: {
      sr: "Viršle umotane u testo, naslagane na dasci",
      en: "Sausage rolls stacked on a board",
    },
    img6: {
      sr: "Selekcija paštete servirane na keksićima",
      en: "A selection of pâté served on crackers",
    },
  },

  contact: {
    title: { sr: "Ispričajte nam šta ste zamislili", en: "Tell us what you have in mind" },
    lead: {
      sr: "Pošaljite nam nekoliko detalja o događaju, a mi ćemo vam se javiti sa predlogom.",
      en: "Send us a few details, and we’ll get back to you with a proposal.",
    },
    phoneLabel: { sr: "Telefon", en: "Phone" },
    emailLabel: { sr: "Email", en: "Email" },
    waLabel: { sr: "WhatsApp", en: "WhatsApp" },
    waLink: { sr: "Pišite nam direktno", en: "Message us directly" },
  },

  form: {
    nameLabel: { sr: "Ime i prezime", en: "Full Name" },
    namePlaceholder: { sr: "Petar Petrović", en: "John Smith" },
    emailLabel: { sr: "Email", en: "Email" },
    emailPlaceholder: { sr: "petar@email.rs", en: "john@email.com" },
    phoneLabel: { sr: "Telefon", en: "Phone" },
    phonePlaceholder: { sr: "06x xxx xxxx", en: "+381 6x xxx xxxx" },
    guestsLabel: { sr: "Broj gostiju", en: "Number of guests" },
    guestsPlaceholder: { sr: "Unesite broj", en: "Enter number" },
    dateLabel: { sr: "Datum događaja", en: "Date" },
    messageLabel: { sr: "Poruka", en: "Message" },
    messagePlaceholder: {
      sr: "Ispričajte nam ukratko o događaju…",
      en: "Tell us a little about what you need…",
    },
    submit: { sr: "Pošalji upit", en: "Send inquiry" },
    sending: { sr: "Šaljem…", en: "Sending…" },
    success: {
      sr: "Hvala! Vaš upit je primljen — javljamo se u roku od 24h.",
      en: "Thank you! Your inquiry has been received — we’ll be in touch within 24h.",
    },
    error: {
      sr: "Došlo je do greške. Pokušajte ponovo ili nas pozovite direktno.",
      en: "Something went wrong. Please try again or call us directly.",
    },
    checkFields: { sr: "Proverite označena polja.", en: "Please check the highlighted fields." },
    required: { sr: "Ovo polje je obavezno.", en: "This field is required." },
    invalidEmail: { sr: "Unesite ispravnu email adresu.", en: "Enter a valid email address." },
    selectOption: { sr: "Izaberite opciju.", en: "Please select an option." },
  },

  footer: {
    tagline: {
      sr: "Gde ketering postaje iskustvo",
      en: "Where catering becomes an experience",
    },
    location: { sr: "Novi Sad, Srbija", en: "Novi Sad, Serbia" },
    navHeading: { sr: "Sadržaj", en: "Explore" },
    contactHeading: { sr: "Kontakt", en: "Contact" },
    copyright: {
      sr: "Sva prava zadržana.",
      en: "All rights reserved.",
    },
  },

  pdfmodal: {
    title: { sr: "Темељ — kompletna ponuda", en: "Темељ — full offer" },
    openNewTab: { sr: "Otvori u novom tabu ↗", en: "Open in new tab ↗" },
    close: { sr: "Zatvori ponudu", en: "Close offer" },
    imageAlt: { sr: "Темељ — kompletan meni", en: "Темељ — full menu" },
  },

  toTop: { sr: "Nazad na vrh", en: "Back to top" },
};

/**
 * Vrati prevod za ključ u obliku "a.b.c". Ako fali za traženi jezik,
 * vrati SR verziju (nikad prazno).
 */
export function t(key, lang) {
  const leaf = key.split(".").reduce((node, part) => (node ? node[part] : undefined), translations);
  if (!leaf) return "";
  return leaf[lang] ?? leaf.sr ?? "";
}
