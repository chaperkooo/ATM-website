// Generator szablonu ATM: składa statyczne strony HTML do folderu site/.
// Uruchomienie: node src/build.mjs   (bez zależności, działa offline)
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "site");
const kategorie = JSON.parse(readFileSync(join(root, "src/data/kategorie.json"), "utf8"));
const firma = JSON.parse(readFileSync(join(root, "src/data/firma.json"), "utf8"));
const wsparcie = JSON.parse(readFileSync(join(root, "src/data/wsparcie.json"), "utf8"));
const surowe = JSON.parse(readFileSync(join(root, "src/data/produkty-surowe.json"), "utf8"));

// ---------- pomocnicze ----------
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Twarde spacje po jednoliterowych wyrazach (polska typografia) — tylko w tekście, nie w atrybutach.
const sieroty = (html) =>
  html.replace(/>([^<]+)</g, (m, t) => ">" + t.replace(/(^|[\s(„])([aiouwzAIOUWZ]|[0-9]+) (?=\S)/g, "$1$2&nbsp;") + "<");
const kody = (t) => esc(t).replace(/\b([A-Z]{2,}-\d+[A-Za-z0-9/-]*)/g, '<span class="nw">$1</span>');
const todo = (t) => `<mark class="todo" title="Do uzupełnienia przez ATM">${t}</mark>`;
const img = (src, alt, w = 800, h = 800, cls = "", lazy = true) =>
  `<img src="assets/img/produkty/${src}" alt="${esc(alt)}" width="${w}" height="${h}"${cls ? ` class="${cls}"` : ""}${lazy ? ' loading="lazy" decoding="async"' : ""}>`;

// ---------- produkty ----------
const produkty = surowe.map((p) => {
  const seria = (p.name.match(/\b(TR|AS|CS|DS|QS)-\d+/) || [])[1] || "";
  const ramie = (p.name.match(/\b(?:TR|AS|CS|DS|QS)-(\d+)/) || [])[1] || "";
  return {
    tag: p.tag,
    nazwa: p.name.replace(/\s+/g, " ").trim(),
    kod: p.code,
    zdjecie: p.img,
    seria,
    wariant: ramie,
    cichy: /hydraul/i.test(p.name),
    stary: p.url.replace("https://atm.info.pl", ""),
  };
});
const zawiasy = produkty.filter((p) => p.tag === "zawias");
const wgTagu = Object.fromEntries(produkty.map((p) => [p.tag, p]));

// ---------- układ ----------
const nav = [
  ["oferta.html", "Oferta"],
  ["wsparcie.html", "Do pobrania"],
  ["gdzie-kupic.html", "Gdzie kupić"],
  ["o-firmie.html", "O firmie"],
  ["kontakt.html", "Kontakt"],
];

function layout({ plik, tytul, opis, tresc, okruszki = [], jsonld = null }) {
  const menu = nav
    .map(([h, t]) => `<li><a href="${h}"${h === plik ? ' aria-current="page"' : ""}>${t}</a></li>`)
    .join("");
  const crumbs = okruszki.length
    ? `<nav class="crumbs wrap" aria-label="Okruszki"><ol><li><a href="index.html">Strona główna</a></li>${okruszki
        .map(([h, t], i) => (i === okruszki.length - 1 ? `<li aria-current="page">${t}</li>` : `<li><a href="${h}">${t}</a></li>`))
        .join("")}</ol></nav>`
    : "";
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: firma.nazwa,
      url: firma.domena,
      logo: firma.domena + "assets/img/marka/atm-logo-240.png",
      email: firma.email,
      telephone: firma.telefon,
          },
  ];
  if (jsonld) ld.push(jsonld);
  const html = `<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="utf-8">
<script>document.documentElement.classList.add("js")</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(tytul)}</title>
<meta name="description" content="${esc(opis)}">
<meta property="og:title" content="${esc(tytul)}">
<meta property="og:description" content="${esc(opis)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pl_PL">
<meta name="theme-color" content="#000000">
<link rel="icon" href="assets/img/marka/favicon.png">
<link rel="stylesheet" href="assets/css/atm.css">
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body>
<a class="skip" href="#tresc">Przejdź do treści</a>
<header class="top">
  <div class="wrap top__in">
    <a class="logo" href="index.html" aria-label="ATM — strona główna">
      <img src="assets/img/marka/atm-logo.webp" alt="ATM" width="480" height="112">
    </a>
    <p class="top__claim">Okucia na miarę Twoich mebli</p>
    <button class="top__toggle" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
    <nav id="menu" class="top__nav" aria-label="Główne"><ul>${menu}</ul></nav>
  </div>
</header>
${crumbs}
<main id="tresc">
${tresc}
</main>
<footer class="foot">
  <div class="wrap foot__grid">
    <div class="foot__brand">
      <img src="assets/img/marka/atm-logo.webp" alt="ATM" width="240" height="56" loading="lazy">
      <p>${esc(firma.nazwa)}</p>
    </div>
    <address class="foot__contact">
      <p>${esc(firma.adres)} ${todo("kod pocztowy i miejscowość")}</p>
      <p><a href="tel:${firma.telefon.replace(/[^+\d]/g, "")}">${esc(firma.telefon)}</a></p>
      <p><a href="mailto:${firma.email}">${esc(firma.email)}</a></p>
      <p>${esc(firma.godziny)}</p>
    </address>
    <nav class="foot__nav" aria-label="Stopka">
      <ul>
        <li><a href="oferta.html">Oferta</a></li>
        <li><a href="wsparcie.html">Katalogi, instrukcje, certyfikaty</a></li>
        <li><a href="gdzie-kupic.html">Gdzie kupić</a></li>
        <li><a href="o-firmie.html">O firmie</a></li>
        <li><a href="kontakt.html">Kontakt</a></li>
      </ul>
      <ul>
        ${firma.social.map((s) => `<li><a href="${s.url}">${s.nazwa}</a></li>`).join("")}
      </ul>
      <ul>
        <li><a href="polityka-prywatnosci.html">Polityka prywatności i cookies</a></li>
      </ul>
    </nav>
  </div>
  <div class="wrap foot__legal"><p>© ATM ${new Date().getFullYear()}. ${todo("pełna nazwa firmy, NIP, KRS")}</p></div>
</footer>
<script src="assets/js/atm.js" defer></script>
</body>
</html>
`;
  writeFileSync(join(out, plik), sieroty(html));
  return plik;
}

// ---------- komponenty ----------
const kartaProduktu = (p, extra = "") => `
<li class="pcard" ${extra}>
  <a href="${p.tag === "futura" ? "produkt-futura.html" : "#"}" class="pcard__link"${p.tag === "futura" ? "" : ' aria-disabled="true"'}>
    <span class="pcard__img">${img(p.zdjecie, p.nazwa, 800, 800)}</span>
    <span class="pcard__name">${kody(p.nazwa)}</span>
    <span class="pcard__code">Kod ${esc(p.kod)}</span>
  </a>
</li>`;

const obszarKafel = (o, i) => `
<li class="area${i === 0 ? " area--wide" : ""}">
  <a class="area__link" href="${o.id === "zawiasy" ? "zawiasy.html" : `oferta.html#${o.id}`}">
    <span class="area__img">${img(o.zdjecie, "", 800, 800)}</span>
    <span class="area__body">
      <span class="area__name">${o.nazwa}</span>
      <span class="area__desc">${o.opis}</span>
    </span>
  </a>
</li>`;

// ---------- strony ----------
const strony = [];

// 1. Strona główna
strony.push(
  layout({
    plik: "index.html",
    tytul: "ATM — okucia i akcesoria meblowe | Okucia na miarę Twoich mebli",
    opis: "Systemy szuflad, zawiasy, prowadnice, wyposażenie kuchni i garderoby, uchwyty i nogi meblowe ATM. Katalogi, instrukcje montażu, certyfikaty i bryły 3D do pobrania.",
    tresc: `
<section class="hero">
  <div class="wrap hero__grid">
    <div class="hero__text">
      <h1 class="hero__title">Okucia na miarę Twoich mebli</h1>
      <p class="hero__lead">Szuflady, zawiasy, prowadnice i wyposażenie kuchni oraz garderoby. Do każdego systemu dajemy dane techniczne, instrukcje montażu i bryły 3D.</p>
      <div class="hero__cta">
        <a class="btn btn--primary" href="oferta.html">Przeglądaj ofertę</a>
        <a class="btn" href="gdzie-kupic.html">Znajdź sprzedawcę</a>
      </div>
    </div>
    <figure class="spec" aria-labelledby="spec-cap">
      <div class="spec__stage">
        <img src="assets/img/produkty/futura-hero.webp" alt="Szuflada FUTURA PK-1600 w kolorze antracyt" width="1000" height="1000" fetchpriority="high">
        <svg class="spec__lines" viewBox="0 0 1000 1000" aria-hidden="true" preserveAspectRatio="none">
          <g class="dim">
            <line x1="64" y1="770" x2="620" y2="935"/>
            <line x1="56" y1="742" x2="72" y2="798"/><line x1="612" y1="907" x2="628" y2="963"/>
          </g>
          <g class="dim">
            <line x1="960" y1="420" x2="960" y2="640"/>
            <line x1="935" y1="420" x2="985" y2="420"/><line x1="935" y1="640" x2="985" y2="640"/>
          </g>
          <g class="lead"><circle cx="290" cy="640" r="9"/><polyline points="290,640 250,280 120,280"/></g>
          <g class="lead"><circle cx="760" cy="520" r="9"/><polyline points="760,520 820,250 900,250"/></g>
        </svg>
        <span class="spec__tag spec__tag--len">L 450 mm</span>
        <span class="spec__tag spec__tag--h">H 90 mm</span>
        <span class="spec__tag spec__tag--a">do 40 kg</span>
        <span class="spec__tag spec__tag--b">80 000 cykli domykania</span>
      </div>
      <figcaption id="spec-cap" class="spec__cap"><a href="produkt-futura.html"><strong>FUTURA PK-1600</strong> — szuflada do płyty 16 mm z cichym domykiem SoftClose i pełnym wysuwem.</a> Certyfikaty SGS i TÜV.</figcaption>
    </figure>
  </div>
</section>

<section class="section" aria-labelledby="h-obszary">
  <div class="wrap">
    <div class="section__head">
      <h2 id="h-obszary">Czego szukasz?</h2>
      <p>Ponad 3 tysiące pozycji w dziewięciu grupach. <a href="oferta.html">Zobacz wszystkie kategorie</a></p>
    </div>
    <ul class="areas">${kategorie.obszary.map(obszarKafel).join("")}</ul>
  </div>
</section>

<section class="section section--plate" aria-labelledby="h-systemy">
  <div class="wrap">
    <div class="section__head">
      <h2 id="h-systemy">Systemy, od których zaczyna się mebel</h2>
      <p>Nasze serie, do których przygotowaliśmy katalogi, instrukcje i modele 3D.</p>
    </div>
    <ul class="systems">
      ${[
        ["FUTURA", "Szuflady do płyty 16 mm z metalowym zaczepem frontu.", "futura-16mm-pk-1600-h90-l-450-antracyt-p32.webp", "produkt-futura.html"],
        ["Premium-Box", "Szuflady z relingami lub bez, w kilku wysokościach.", "premium-box-pk-102-h220-l-350-bia-y-bez-reling-w.webp", "oferta.html#szuflady"],
        ["DiBOX", "Szuflady z bokami 89 mm, kolor antracyt.", "dibox-16mm-pk-900-h89-l-500-antracyt.webp", "oferta.html#szuflady"],
        ["SYMPHONY", "Wyposażenie garderoby: wieszaki na spodnie, kosze na buty, organizery.", "wb-666-600-p35-kosz-na-buty-symphony.webp", "oferta.html#garderoba"],
        ["STELARIS", "Nogi i stelaże do stołów, biurek i ławek.", "noga-dn-810e-40x15-d600xh400-p2-stelaris.webp", "oferta.html#nogi"],
      ]
        .map(
          ([n, d, z, h]) => `<li class="system"><a href="${h}">${img(z, "", 800, 800)}<span class="system__name">${n}</span><span class="system__desc">${d}</span></a></li>`
        )
        .join("")}
    </ul>
  </div>
</section>

<section class="section" aria-labelledby="h-proj">
  <div class="wrap split">
    <div>
      <h2 id="h-proj">Dla projektantów i technologów</h2>
      <p class="measure">Wszystko, czego potrzebujesz, żeby zaprojektować mebel z okuciami ATM, pobierzesz bez logowania.</p>
      <a class="btn" href="wsparcie.html">Przejdź do plików</a>
    </div>
    <dl class="counts">
      <div><dt>Katalogi PDF</dt><dd>${wsparcie.katalogi.length}</dd></div>
      <div><dt>Instrukcje montażu</dt><dd>${wsparcie.instrukcje.length}</dd></div>
      <div><dt>Certyfikaty i karty</dt><dd>${wsparcie.certyfikaty.length}</dd></div>
      <div><dt>Bryły 3D</dt><dd>${wsparcie.bryly.length}</dd></div>
    </dl>
  </div>
</section>

<section class="section section--ink" aria-labelledby="h-kupic">
  <div class="wrap split">
    <div>
      <h2 id="h-kupic">Kup u naszych partnerów</h2>
      <p class="measure">Sprzedajemy przez sieć partnerów w Polsce, na Ukrainie, Litwie i Łotwie. Sprawdź, kto ma okucia ATM najbliżej Ciebie.</p>
      <a class="btn btn--primary" href="gdzie-kupic.html">Znajdź sprzedawcę</a>
    </div>
    <div>
      <h3>Prowadzisz firmę meblarską lub hurtownię?</h3>
      <p class="measure">Napisz, czego potrzebujesz. Przygotujemy ofertę i powiemy, jak zostać partnerem ATM.</p>
      <a class="btn btn--light" href="kontakt.html#zapytanie">Zapytaj o współpracę</a>
    </div>
  </div>
</section>`,
  })
);

// 2. Oferta — wszystkie kategorie
strony.push(
  layout({
    plik: "oferta.html",
    tytul: "Oferta okuć meblowych ATM — wszystkie kategorie",
    opis: "Pełna lista kategorii ATM: kuchnia, szuflady i prowadnice, zawiasy, garderoba, biuro, łóżka, uchwyty, nogi i elementy montażowe.",
    okruszki: [["oferta.html", "Oferta"]],
    tresc: `
<section class="section section--first">
  <div class="wrap">
    <h1>Oferta</h1>
    <p class="measure lead">Okucia funkcyjne i dekoracyjne pogrupowane według tego, do jakiego mebla ich szukasz.</p>
    <nav class="jump" aria-label="Grupy produktów"><ul>${kategorie.obszary.map((o) => `<li><a href="#${o.id}">${o.nazwa}</a></li>`).join("")}</ul></nav>
  </div>
</section>
${kategorie.obszary
  .map(
    (o) => `
<section class="section catrow" id="${o.id}" aria-labelledby="h-${o.id}">
  <div class="wrap catrow__grid">
    <div class="catrow__img">${img(o.zdjecie, "", 800, 800)}</div>
    <div>
      <h2 id="h-${o.id}">${o.nazwa}</h2>
      <p class="measure">${o.opis}</p>
      <ul class="catlist">${o.kategorie
        .map((k) => `<li><a href="${k.strona || "#"}"${k.strona ? "" : ' aria-disabled="true"'}>${k.nazwa}</a></li>`)
        .join("")}</ul>
    </div>
  </div>
</section>`
  )
  .join("")}
<p class="wrap note">W szablonie działa przykładowa kategoria <a href="zawiasy.html">Zawiasy</a>. Pozostałe kategorie powstaną z tego samego wzoru.</p>`,
  })
);

// 3. Kategoria — Zawiasy
const serie = [...new Set(zawiasy.map((p) => p.seria))].filter(Boolean).sort();
strony.push(
  layout({
    plik: "zawiasy.html",
    tytul: "Zawiasy meblowe puszkowe ATM — z cichym domykiem i regulacją 3D",
    opis: "Zawiasy puszkowe ATM serii TR, AS, CS i DS: hydrauliczne z cichym domykiem, z regulacją 3D, w wersjach nakładanych, półnakładanych i wpuszczanych.",
    okruszki: [["oferta.html", "Oferta"], ["oferta.html#zawiasy", "Zawiasy, podnośniki i zamki"], ["zawiasy.html", "Zawiasy"]],
    tresc: `
<section class="section section--first">
  <div class="wrap">
    <h1>Zawiasy</h1>
    <p class="measure lead">Zawiasy puszkowe z cichym domykiem (hydrauliczne) i regulacją 3D. Wybierz serię, a potem wariant ramienia pasujący do sposobu nałożenia frontu.</p>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap listing">
    <form class="filters" aria-label="Filtry" data-filter>
      <fieldset>
        <legend>Seria</legend>
        ${serie.map((s) => `<label><input type="checkbox" name="seria" value="${s}"> ${s}</label>`).join("")}
      </fieldset>
      <fieldset>
        <legend>Domykanie</legend>
        <label><input type="checkbox" name="cichy" value="1"> Z cichym domykiem</label>
      </fieldset>
      <p class="filters__count" aria-live="polite"><span data-count>${zawiasy.length}</span> z ${zawiasy.length} produktów</p>
      <button type="reset" class="btn btn--small">Wyczyść filtry</button>
    </form>
    <div>
      <ul class="products" data-products>${zawiasy
        .map((p) => kartaProduktu(p, `data-seria="${p.seria}" data-cichy="${p.cichy ? 1 : 0}"`))
        .join("")}</ul>
      <p class="empty" hidden data-empty>Żaden zawias nie pasuje do wybranych filtrów. <button type="button" class="linkbtn" data-clear>Wyczyść filtry</button></p>
      <p class="note">Przykładowe 16 z 75 zawiasów w katalogu. Pełna lista zostanie wygenerowana z eksportu danych.</p>
    </div>
  </div>
</section>`,
  })
);

// 4. Produkt — FUTURA
const futura = wgTagu.futura;
const daneFutura = [
  ["Seria", "FUTURA"], ["Model", "PK-1600"], ["Długość", "450 mm"], ["Wysokość", "90 mm"],
  ["Kolor", "antracyt (P32)"], ["Materiał", "stal"], ["Grubość płyty", "16 mm"], ["Ładowność", "do 40 kg"],
  ["Trwałość", "do 80 000 cykli domykania"], ["Wysuw", "pełny"], ["Domykanie", "SoftClose"], ["Certyfikaty", "SGS, TÜV"],
];
strony.push(
  layout({
    plik: "produkt-futura.html",
    tytul: "Szuflada FUTURA PK-1600 L-450 H-90 antracyt — 16 mm, cichy domyk | ATM",
    opis: "Szuflada FUTURA PK-1600 do płyty 16 mm: cichy domyk SoftClose, pełny wysuw, udźwig do 40 kg, trwałość do 80 000 cykli, certyfikaty SGS i TÜV.",
    okruszki: [["oferta.html", "Oferta"], ["oferta.html#szuflady", "Szuflady i prowadnice"], ["produkt-futura.html", "FUTURA PK-1600 L-450"]],
    jsonld: {
      "@context": "https://schema.org",
      "@type": "Product",
      name: futura.nazwa,
      sku: futura.kod,
      brand: { "@type": "Brand", name: "ATM" },
      image: firma.domena + "assets/img/produkty/futura-hero.webp",
      description: "Szuflada do płyty 16 mm z cichym domykiem SoftClose, pełnym wysuwem i udźwigiem do 40 kg.",
    },
    tresc: `
<section class="section section--first">
  <div class="wrap product">
    <div class="gallery" data-gallery>
      <div class="gallery__main">${img("futura-hero.webp", "Szuflada FUTURA PK-1600 antracyt", 1000, 1000, "", false)}</div>
      <ul class="gallery__thumbs">
        ${[["futura-hero.webp", "Szuflada złożona"], ["futura-elementy.webp", "Elementy zestawu"], ["futura-instrukcja.webp", "Fragment instrukcji montażu"]]
          .map(([f, a], i) => `<li><button type="button" data-src="assets/img/produkty/${f}" data-alt="${a}"${i === 0 ? ' aria-current="true"' : ""}>${img(f, a, 1000, 1000)}</button></li>`)
          .join("")}
      </ul>
    </div>
    <div class="product__info">
      <p class="product__series">Seria FUTURA</p>
      <h1 class="product__title">Szuflada FUTURA <span class="nw">PK-1600</span>, <span class="nw">L 450</span>, <span class="nw">H 90</span>, antracyt</h1>
      <p class="product__code">Kod produktu ${futura.kod}, kolor P32</p>
      <p class="lead">Szuflada do płyty meblowej 16 mm do szafek kuchennych i innych mebli do przechowywania. Cichy domyk, pełny wysuw i metalowy zaczep frontu.</p>
      <div class="product__cta">
        <a class="btn btn--primary" href="kontakt.html?produkt=${encodeURIComponent(futura.kod)}#zapytanie">Zapytaj o cenę i dostępność</a>
        <a class="btn" href="gdzie-kupic.html">Gdzie kupić</a>
      </div>
      <ul class="facts">
        <li><strong>16 mm</strong> grubość płyty</li>
        <li><strong>40 kg</strong> ładowności</li>
        <li><strong>80 000</strong> cykli domykania</li>
      </ul>
    </div>
  </div>
</section>
<section class="section section--plate">
  <div class="wrap product__more">
    <div class="prose">
      <h2>Dlaczego FUTURA</h2>
      <h3>Cichy domyk</h3>
      <p>Wbudowany system SoftClose wyhamowuje szufladę w końcowej fazie zamykania i delikatnie ją domyka.</p>
      <h3>Pełny wysuw</h3>
      <p>Szuflada wysuwa się na całą głębokość, więc łatwo wyjąć i ułożyć to, co leży z tyłu.</p>
      <h3>Równa praca prowadnic</h3>
      <p>Prowadnice synchronizują ruch obu boków. Szuflada otwiera się i zamyka równo, bez przekoszenia.</p>
      <h3>Metalowy zaczep frontu</h3>
      <p>Front mocujesz na metalowych zaczepach zamiast plastikowych, które z czasem pękają. Złączki ścianki tylnej pozwalają szybko i stabilnie zmontować korpus szuflady.</p>
      <h3>Sprawdzona trwałość</h3>
      <p>Mechanizm przeszedł testy do 80 000 cykli domykania. Jakość potwierdzają certyfikaty SGS i TÜV.</p>
    </div>
    <div>
      <h2>Dane techniczne</h2>
      <table class="specs"><tbody>${daneFutura.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join("")}</tbody></table>
      <h2>W zestawie</h2>
      <ul class="kit">
        <li>Prowadnice z systemem SoftClose — 2 szt. (lewa i prawa)</li>
        <li>Boki szuflady — 2 szt. (lewy i prawy)</li>
        <li>Metalowe zaczepy do montażu frontu — 2 szt.</li>
        <li>Mocowania ścianki tylnej — 2 szt.</li>
        <li>Zaślepki systemu regulacji z logo FUTURA — 2 szt.</li>
      </ul>
      <h2>Do pobrania</h2>
      <ul class="files">
        <li><a href="pliki/instrukcje/FUTURA_instrukcja.zip">Instrukcja montażu FUTURA <span>ZIP</span></a></li>
        <li><a href="pliki/katalogi/ATM_catalog_futura.pdf">Katalog FUTURA <span>PDF</span></a></li>
        <li><a href="wsparcie.html#bryly">Bryła 3D FUTURA <span>strona plików</span></a></li>
      </ul>
    </div>
  </div>
</section>`,
  })
);

// 5. Do pobrania
const plikLista = (lista, folder) =>
  lista
    .map((f) => `<li><a href="pliki/${folder}/${f.plik}">${esc(f.nazwa)} <span>${f.plik.split(".").pop().toUpperCase()}</span></a></li>`)
    .join("");
strony.push(
  layout({
    plik: "wsparcie.html",
    tytul: "Katalogi, instrukcje montażu, certyfikaty i bryły 3D | ATM",
    opis: "Pobierz katalogi PDF, instrukcje montażu, certyfikaty, karty charakterystyki i bryły 3D okuć ATM.",
    okruszki: [["wsparcie.html", "Do pobrania"]],
    tresc: `
<section class="section section--first">
  <div class="wrap">
    <h1>Do pobrania</h1>
    <p class="measure lead">Katalogi, instrukcje montażu, certyfikaty i modele 3D. Pliki pobierzesz bez logowania.</p>
    <nav class="jump" aria-label="Rodzaje plików"><ul>
      <li><a href="#katalogi">Katalogi</a></li><li><a href="#instrukcje">Instrukcje montażu</a></li>
      <li><a href="#certyfikaty">Certyfikaty i karty</a></li><li><a href="#bryly">Bryły 3D</a></li>
    </ul></nav>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap downloads">
    <div id="katalogi"><h2>Katalogi</h2><ul class="files">${plikLista(wsparcie.katalogi, "katalogi")}</ul></div>
    <div id="instrukcje"><h2>Instrukcje montażu</h2><ul class="files">${plikLista(wsparcie.instrukcje, "instrukcje")}</ul></div>
    <div id="certyfikaty"><h2>Certyfikaty i karty</h2><ul class="files">${plikLista(wsparcie.certyfikaty, "certyfikaty")}</ul></div>
    <div id="bryly"><h2>Bryły 3D</h2><ul class="files">${wsparcie.bryly
      .map((b) => `<li><a href="#" aria-disabled="true">${esc(b)} <span>${todo("plik")}</span></a></li>`)
      .join("")}</ul></div>
  </div>
  <p class="wrap note">Pliki trzeba wgrać do folderu <code>site/pliki/</code> (katalogi, instrukcje, certyfikaty). Szablon niczego nie pobiera z internetu.</p>
</section>`,
  })
);

// 6. Gdzie kupić
strony.push(
  layout({
    plik: "gdzie-kupic.html",
    tytul: "Gdzie kupić okucia ATM — partnerzy handlowi",
    opis: "Lista partnerów handlowych ATM w Polsce, na Ukrainie, Litwie i Łotwie. Znajdź sprzedawcę okuć meblowych ATM w swojej okolicy.",
    okruszki: [["gdzie-kupic.html", "Gdzie kupić"]],
    tresc: `
<section class="section section--first">
  <div class="wrap">
    <h1>Gdzie kupić</h1>
    <p class="measure lead">Okucia ATM kupisz u partnerów handlowych. Wybierz kraj i wpisz miasto, żeby znaleźć najbliższego.</p>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap listing">
    <form class="filters" aria-label="Szukaj partnera" data-partners-filter>
      <fieldset>
        <legend>Kraj</legend>
        ${["Polska", "Ukraina", "Litwa", "Łotwa"].map((k, i) => `<label><input type="radio" name="kraj" value="${k}"${i === 0 ? " checked" : ""}> ${k}</label>`).join("")}
      </fieldset>
      <label class="field"><span>Miasto</span><input type="search" name="miasto" autocomplete="address-level2"></label>
      <fieldset>
        <legend>Status partnera</legend>
        ${["Gold", "Silver", "Brown"].map((s) => `<label><input type="checkbox" name="status" value="${s}"> ${s}</label>`).join("")}
      </fieldset>
    </form>
    <div>
      <ul class="partners" data-partners>
        ${firma.partnerzy
          .map(
            (p) => `<li class="partner" data-kraj="${p.kraj}" data-miasto="${esc(p.miasto.toLowerCase())}" data-status="${p.status}">
          <p class="partner__status partner__status--${p.status.toLowerCase()}">${p.status}</p>
          <h2 class="partner__name">${todo(p.nazwa)}</h2>
          <p>${todo(p.adres)}<br>${esc(p.miasto)}</p>
        </li>`
          )
          .join("")}
      </ul>
      <p class="empty" hidden data-partners-empty>W tym miejscu nie mamy jeszcze partnera. Zadzwoń <a href="tel:${firma.telefon.replace(/[^+\d]/g, "")}">${esc(firma.telefon)}</a>, wskażemy najbliższego sprzedawcę.</p>
      <p class="note">Wpisy są przykładowe. Lista partnerów ze starej strony wczytuje się z mapy Google i trzeba ją dostać od ATM.</p>
    </div>
  </div>
</section>`,
  })
);

// 7. O firmie
strony.push(
  layout({
    plik: "o-firmie.html",
    tytul: "O firmie ATM — akcesoria i okucia meblowe",
    opis: "ATM Akcesoria meblowe: okucia funkcyjne i dekoracyjne dla producentów mebli, stolarzy i projektantów.",
    okruszki: [["o-firmie.html", "O firmie"]],
    tresc: `
<section class="section section--first">
  <div class="wrap prose prose--page">
    <h1>O firmie</h1>
    <p class="lead">ATM dostarcza okucia i akcesoria meblowe: systemy szuflad, zawiasy, prowadnice, wyposażenie kuchni i garderoby, uchwyty i nogi. ${todo("rok założenia i jedno zdanie o tym, skąd się wzięliście")}</p>
    <h2>Co robimy</h2>
    <p>${todo("Czy ATM produkuje, zleca produkcję pod własną marką, czy dystrybuuje? Od tego zależy ten akapit.")}</p>
    <h2>Dla kogo</h2>
    <p>Pracujemy z producentami mebli, stolarniami, studiami kuchennymi i hurtowniami. Klienci indywidualni kupują nasze okucia u partnerów handlowych w Polsce, na Ukrainie, Litwie i Łotwie.</p>
    <h2>Jakość</h2>
    <p>Mechanizmy testujemy w cyklach otwierania i zamykania. Szuflady FUTURA przeszły testy do 80 000 cykli i mają certyfikaty SGS oraz TÜV. Certyfikaty kolejnych produktów znajdziesz w zakładce <a href="wsparcie.html#certyfikaty">Do pobrania</a>.</p>
    <h2>W liczbach</h2>
    <dl class="counts counts--inline">
      <div><dt>pozycji w katalogu</dt><dd>3 400</dd></div>
      <div><dt>kraje z partnerami</dt><dd>4</dd></div>
      <div><dt>lat na rynku</dt><dd>${todo("?")}</dd></div>
      <div><dt>m² magazynu</dt><dd>${todo("?")}</dd></div>
    </dl>
  </div>
</section>`,
  })
);

// 8. Kontakt
strony.push(
  layout({
    plik: "kontakt.html",
    tytul: "Kontakt — ATM Akcesoria meblowe",
    opis: "Telefon, e-mail i formularz zapytania ofertowego ATM. Pracujemy od poniedziałku do piątku w godzinach 8:00–16:00.",
    okruszki: [["kontakt.html", "Kontakt"]],
    tresc: `
<section class="section section--first">
  <div class="wrap contact">
    <div>
      <h1>Kontakt</h1>
      <p class="lead measure">Zadzwoń lub napisz. Odpowiadamy w dni robocze, ${esc(firma.godziny.replace("Pon.–pt. ", "od poniedziałku do piątku w godzinach "))}.</p>
      <dl class="contact__data">
        <div><dt>Telefon</dt><dd><a href="tel:${firma.telefon.replace(/[^+\d]/g, "")}">${esc(firma.telefon)}</a></dd></div>
        <div><dt>E-mail</dt><dd><a href="mailto:${firma.email}">${esc(firma.email)}</a></dd></div>
        <div><dt>Adres</dt><dd>${esc(firma.adres)}<br>${todo("kod pocztowy i miejscowość")}</dd></div>
        <div><dt>Godziny pracy</dt><dd>${esc(firma.godziny)}</dd></div>
      </dl>
    </div>
    <form class="form" id="zapytanie" data-form novalidate>
      <h2>Zapytanie ofertowe</h2>
      <p>Wiadomość otworzy się w Twoim programie pocztowym. ${todo("docelowo: wysyłka przez serwer")}</p>
      <label class="field"><span>Imię i nazwisko</span><input name="imie" autocomplete="name"></label>
      <label class="field"><span>Firma</span><input name="firma" autocomplete="organization"></label>
      <label class="field"><span>E-mail <em>(wymagany)</em></span><input name="email" type="email" autocomplete="email" required aria-describedby="err-email"><small class="field__err" id="err-email" hidden>Wpisz adres e-mail, na który mamy odpowiedzieć, np. jan@firma.test.</small></label>
      <label class="field"><span>Telefon</span><input name="telefon" type="tel" autocomplete="tel"></label>
      <label class="field"><span>Temat</span>
        <select name="temat"><option>Zapytanie o produkt</option><option>Współpraca handlowa</option><option>Pytanie techniczne</option><option>Reklamacja</option><option>Inne</option></select>
      </label>
      <label class="field"><span>Kod lub nazwa produktu</span><input name="produkt"></label>
      <label class="field"><span>Wiadomość <em>(wymagana)</em></span><textarea name="tresc" rows="6" required aria-describedby="err-tresc"></textarea><small class="field__err" id="err-tresc" hidden>Napisz, czego potrzebujesz: produkty, ilości, termin.</small></label>
      <label class="check"><input type="checkbox" name="rodo" required aria-describedby="err-rodo"> <span>Zgadzam się na przetwarzanie moich danych w celu odpowiedzi na zapytanie. <a href="polityka-prywatnosci.html">Polityka prywatności</a></span></label>
      <small class="field__err" id="err-rodo" hidden>Zaznacz zgodę, żebyśmy mogli odpowiedzieć.</small>
      <button class="btn btn--primary" type="submit">Wyślij zapytanie</button>
      <p class="form__ok" hidden data-ok role="status">Otworzyliśmy wiadomość w programie pocztowym. Wyślij ją stamtąd, a odpowiemy na adres z formularza.</p>
    </form>
  </div>
</section>`,
  })
);

// 9. Polityka prywatności (szkielet)
strony.push(
  layout({
    plik: "polityka-prywatnosci.html",
    tytul: "Polityka prywatności i cookies | ATM",
    opis: "Zasady przetwarzania danych osobowych i plików cookies na stronie ATM.",
    okruszki: [["polityka-prywatnosci.html", "Polityka prywatności"]],
    tresc: `
<section class="section section--first">
  <div class="wrap prose prose--page">
    <h1>Polityka prywatności i cookies</h1>
    <p>${todo("Treść do przygotowania przez ATM lub prawnika: administrator danych, cele, podstawy prawne, okres przechowywania, prawa osób, odbiorcy danych.")}</p>
    <h2>Pliki cookies</h2>
    <p>Ta wersja strony nie używa plików cookies ani narzędzi analitycznych. ${todo("Uzupełnić po decyzji o analityce.")}</p>
  </div>
</section>`,
  })
);

// 10. 404
strony.push(
  layout({
    plik: "404.html",
    tytul: "Nie znaleźliśmy tej strony | ATM",
    opis: "Strona nie istnieje.",
    tresc: `
<section class="section section--first">
  <div class="wrap prose prose--page">
    <h1>Nie znaleźliśmy tej strony</h1>
    <p class="lead">Adres mógł się zmienić po przebudowie strony. Zacznij od oferty albo wpisz kod produktu w zapytaniu.</p>
    <p><a class="btn btn--primary" href="oferta.html">Przejdź do oferty</a> <a class="btn" href="kontakt.html">Zapytaj o produkt</a></p>
  </div>
</section>`,
  })
);

// Mapa przekierowań ze starych adresów
const redirects = [
  ["/onas", "/o-firmie.html"], ["/pl/i/Firma/2", "/o-firmie.html"], ["/pl/i/Kontakt/1", "/kontakt.html"],
  ["/gdzie_kupic_pl", "/gdzie-kupic.html"], ["/gdziekupic.html", "/gdzie-kupic.html"],
  ["/wsparcie.html", "/wsparcie.html"], ["/wsparcie-do-pobrania", "/wsparcie.html"], ["/katalogi-list.html", "/wsparcie.html#katalogi"],
  ["/instrukcje-list.html", "/wsparcie.html#instrukcje"], ["/certyfikaty-list.html", "/wsparcie.html#certyfikaty"], ["/bryly3d.html", "/wsparcie.html#bryly"],
  ...kategorie.obszary.flatMap((o) => o.kategorie.map((k) => [k.stary, k.strona ? "/" + k.strona : `/oferta.html#${o.id}`])),
  ...produkty.filter((p) => p.tag === "futura").map((p) => [p.stary, "/produkt-futura.html"]),
];
writeFileSync(join(root, "docs/przekierowania.csv"), "stary,nowy\n" + redirects.map((r) => r.join(",")).join("\n") + "\n");

console.log(`Zbudowano ${strony.length} stron w site/: ${strony.join(", ")}`);

// ---------- Wersja podglądowa: każda strona jako jeden samodzielny plik ----------
// Do podglądu w aplikacjach, które otwierają sam plik HTML bez folderu assets/.
import { mkdirSync, readdirSync } from "node:fs";
const pod = join(root, "podglad");
mkdirSync(pod, { recursive: true });
const mime = { webp: "image/webp", png: "image/png", jpg: "image/jpeg", woff2: "font/woff2" };
const dataUri = (rel) => {
  const ext = rel.split(".").pop();
  return `data:${mime[ext]};base64,${readFileSync(join(out, rel)).toString("base64")}`;
};
let css = readFileSync(join(out, "assets/css/atm.css"), "utf8").replace(/url\("\.\.\/(fonts\/[^"]+)"\)/g, (m, f) => `url("${dataUri("assets/" + f)}")`);
const js = readFileSync(join(out, "assets/js/atm.js"), "utf8");
for (const plik of readdirSync(out).filter((f) => f.endsWith(".html"))) {
  let h = readFileSync(join(out, plik), "utf8");
  h = h.replace('<link rel="stylesheet" href="assets/css/atm.css">', () => `<style>${css}</style>`);
  h = h.replace('<script src="assets/js/atm.js" defer></script>', () => `<script>${js}</script>`);
  h = h.replace(/(src|href|data-src)="(assets\/img\/[^"]+)"/g, (m, a, p) => `${a}="${dataUri(p)}"`);
  writeFileSync(join(pod, plik), h);
}
console.log("Wersja podglądowa: podglad/*.html");
