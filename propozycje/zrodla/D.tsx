import { useEffect, useMemo, useRef, useState } from "react";
import { FIRMA, OBSZARY, PLIKI, SYSTEMY, ZAWIASY } from "../data";
import { useSierotki, im, Strip, Ikona, Formularz } from "./common";
import "./fonts-D.css";
import "./D.css";

const SLAJDY = [
  { id: "futura", nad: "Systemy szuflad", tyt: "FUTURA. Szuflada na 80 000 cykli", txt: "Do płyty 16 mm, cichy domyk SoftClose, pełny wysuw, udźwig do 40 kg. Certyfikaty SGS i TÜV.", img: "futura-hero", cta: "Zapytaj o FUTURA", href: "#zapytanie" },
  { id: "zawiasy", nad: "Zawiasy puszkowe", tyt: "16 zawiasów z cichym domykiem. Dobierz swój w minutę", txt: "Serie TR, DS, AS i CS: nakładane, bliźniacze, wpuszczane i kątowe, z prowadnikiem CLIP-ON.", img: "zawias-puszk-atm-3d-tr-08-hydrauliczny", cta: "Przejdź do doboru", href: "#dobor" },
  { id: "symphony", nad: "Garderoba", tyt: "SYMPHONY. Garderoba na pełnym wysuwie", txt: "Kosze na buty, wieszaki na spodnie i organizery w kolorze antracyt, z cichym domykiem.", img: "wb-666-600-p35-kosz-na-buty-symphony", cta: "Zobacz garderobę", href: "#oferta" },
  { id: "stelaris", nad: "Nogi i stelaże", tyt: "STELARIS. Stal pod blat stołu i biurka", txt: "Nogi i stelaże o prostej, geometrycznej formie do stołów, biurek i ławek.", img: "noga-dn-810e-40x15-d600xh400-p2-stelaris", cta: "Zobacz STELARIS", href: "#oferta" },
];
const FRONTY = ["nakładany", "bliźniaczy", "wpuszczany", "kątowy 45°", "równoległy", "uzupełniający", "narożny"];
const fmt = (n: number) => n.toLocaleString("pl-PL");

function Slider() {
  const tor = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [pauza, setPauza] = useState(false);
  const [nad, setNad] = useState(false);
  const idz = (n: number) => { const t = tor.current; if (!t) return; const k = (n + SLAJDY.length) % SLAJDY.length; t.scrollTo({ left: k * t.clientWidth, behavior: "smooth" }); };
  useEffect(() => {
    const t = tor.current; if (!t) return;
    const on = () => setI(Math.round(t.scrollLeft / t.clientWidth));
    t.addEventListener("scroll", on, { passive: true });
    return () => t.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (pauza || nad || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => idz(i + 1), 6000);
    return () => window.clearTimeout(id);
  }, [i, pauza, nad]);
  return (
    <section className="d-hero" aria-roledescription="karuzela" aria-label="Wyróżnione produkty"
      onMouseEnter={() => setNad(true)} onMouseLeave={() => setNad(false)} onFocus={() => setNad(true)} onBlur={() => setNad(false)}
      onKeyDown={(e) => { if (e.key === "ArrowRight") idz(i + 1); if (e.key === "ArrowLeft") idz(i - 1); }}>
      <div className="d-pas" aria-hidden="true"><span /></div>
      <div className="d-tor" ref={tor}>
        {SLAJDY.map((s, k) => (
          <div className="d-slajd" key={s.id} role="group" aria-roledescription="slajd" aria-label={`${k + 1} z ${SLAJDY.length}`} aria-hidden={k !== i}>
            <div className="d-slajd__txt">
              <p className="d-nad">{s.nad}</p>
              <h2>{s.tyt}</h2>
              <p>{s.txt}</p>
              <a className="d-btn d-btn--z" href={s.href} tabIndex={k === i ? 0 : -1}>{s.cta}</a>
            </div>
            <div className="d-slajd__img"><img src={im(s.img)} alt="" /></div>
          </div>
        ))}
      </div>
      <div className="d-ster">
        <button type="button" className="d-str" onClick={() => idz(i - 1)} aria-label="Poprzedni slajd"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg></button>
        <div className="d-kropki">{SLAJDY.map((s, k) => <button key={s.id} type="button" aria-label={"Slajd " + (k + 1) + ": " + s.nad} aria-current={k === i} onClick={() => idz(k)}><span /></button>)}</div>
        <button type="button" className="d-str" onClick={() => idz(i + 1)} aria-label="Następny slajd"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg></button>
        <button type="button" className="d-pauza" onClick={() => setPauza(!pauza)} aria-pressed={pauza}>{pauza ? "Wznów przewijanie" : "Zatrzymaj przewijanie"}</button>
      </div>
    </section>
  );
}

export default function D() {
  useSierotki();
  const [front, setFront] = useState<string | null>(null);
  const [seria, setSeria] = useState<string | null>(null);
  const wyniki = useMemo(() => ZAWIASY.filter((z) => (!front || z.front === front) && (!seria || z.seria === seria)), [front, seria]);
  return (
    <div className="D">
      <Strip litera="D" nazwa="Nowoczesna. Przesuwane banery, zielony pas, rozbudowane karty produktów" tlo="#00702f" kolor="#fff" />
      <header className="d-top">
        <img src={im("logoLight")} alt="ATM" width={108} height={25} />
        <nav aria-label="Główna"><a href="#oferta">Oferta</a><a href="#dobor">Dobór zawiasów</a><a href="#pliki">Do pobrania</a><a href="#zapytanie">Gdzie kupić</a><a href="#zapytanie">Kontakt</a></nav>
        <a className="d-btn d-btn--z d-btn--s" href="#zapytanie">Zapytanie ofertowe</a>
      </header>

      <h1 className="sr">{FIRMA.nazwa}: {FIRMA.haslo}</h1>
      <Slider />

      <section className="d-sek" id="oferta" aria-labelledby="h-of">
        <div className="d-glowa"><h2 id="h-of">Oferta w dziewięciu grupach</h2><p>Ok. 3 400 produktów: okucia funkcyjne i dekoracyjne do kuchni, garderoby, biura i sypialni.</p></div>
        <ul className="d-karty">
          {OBSZARY.map((o) => (
            <li key={o.id} className="d-karta">
              <div className="d-karta__img"><img src={im(o.img)} alt="" /></div>
              <h3>{o.nazwa}</h3>
              <p>{o.opis}</p>
              <ul className="d-tagi">{o.serie.slice(0, 5).map((s) => <li key={s}>{s}</li>)}</ul>
              <a className="d-wiecej" href="#oferta">Zobacz kategorię<span className="sr">: {o.nazwa}</span></a>
            </li>
          ))}
        </ul>
      </section>

      <section className="d-sek d-sek--szary" id="dobor" aria-labelledby="h-dob">
        <div className="d-glowa"><h2 id="h-dob">Dobór zawiasów</h2><p>Wybierz rodzaj frontu i serię. Wszystkie mają puszkę ⌀35 mm, cichy domyk i prowadnik CLIP-ON.</p></div>
        <div className="d-filtry">
          <div role="group" aria-label="Rodzaj frontu" className="d-chipy">
            <button type="button" aria-pressed={!front} onClick={() => setFront(null)}>Wszystkie fronty</button>
            {FRONTY.map((f) => <button key={f} type="button" aria-pressed={front === f} onClick={() => setFront(front === f ? null : f)}>{f}</button>)}
          </div>
          <div role="group" aria-label="Seria" className="d-chipy">
            <button type="button" aria-pressed={!seria} onClick={() => setSeria(null)}>Wszystkie serie</button>
            {["TR", "DS", "AS", "CS"].map((s) => <button key={s} type="button" aria-pressed={seria === s} onClick={() => setSeria(seria === s ? null : s)}>Seria {s}</button>)}
          </div>
          <p role="status" className="d-licz">{wyniki.length} z {ZAWIASY.length} zawiasów</p>
        </div>
        {wyniki.length === 0 ? <p className="d-pusto">Żaden zawias nie pasuje do obu filtrów. Wybierz „Wszystkie serie” albo inny rodzaj frontu.</p> : (
          <ul className="d-produkty">
            {wyniki.map((z) => (
              <li key={z.kod} className="d-produkt">
                <div className="d-produkt__img"><img src={im(z.img)} alt="" /></div>
                <h3>{z.model}</h3>
                <p className="d-kod">Kod {z.kod}</p>
                <dl>
                  <div><dt>Front</dt><dd>{z.front}</dd></div>
                  <div><dt>Kąt</dt><dd>{z.kat ? z.kat + "°" : <mark className="todo">todo(kąt)</mark>}</dd></div>
                  <div><dt>Trwałość</dt><dd>{z.cykle ? fmt(z.cykle) + " cykli" : <mark className="todo">todo(cykle)</mark>}</dd></div>
                </dl>
                <div className="d-produkt__akc"><a href="#zapytanie" className="d-btn d-btn--s">Zapytaj o cenę</a>{z.bryla && <a href="#pliki" className="d-link">{Ikona.pobierz}Bryła 3D</a>}</div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="d-sek" aria-labelledby="h-sys">
        <div className="d-glowa"><h2 id="h-sys">Nasze systemy</h2></div>
        <ul className="d-systemy">
          {SYSTEMY.map((s) => (
            <li key={s.n}><img src={im(s.img)} alt="" /><div><h3>{s.n}</h3><p>{s.d}</p><p className="d-fakt">{s.fakt}</p></div></li>
          ))}
        </ul>
      </section>

      <section className="d-pliki" id="pliki" aria-labelledby="h-pl">
        <div className="d-pas d-pas--maly" aria-hidden="true"><span /></div>
        <div className="d-pliki__in">
          <div><h2 id="h-pl">Dla projektantów i technologów</h2><p>Katalogi, instrukcje montażu, certyfikaty i bryły 3D pobierzesz bez logowania.</p></div>
          <dl>
            <div><dt>Katalogi PDF</dt><dd>{PLIKI.katalogi.length}</dd></div>
            <div><dt>Instrukcje</dt><dd>{PLIKI.instrukcje.length}</dd></div>
            <div><dt>Certyfikaty i karty</dt><dd>{PLIKI.certyfikaty.length}</dd></div>
            <div><dt>Bryły 3D</dt><dd>{PLIKI.bryly.length}</dd></div>
          </dl>
        </div>
      </section>

      <section className="d-sek d-zap" id="zapytanie" aria-labelledby="h-zap">
        <div>
          <h2 id="h-zap">Zapytanie ofertowe</h2>
          <p>Producent mebli, stolarnia, hurtownia? Napisz, czego i ile potrzebujesz. Klientów indywidualnych kierujemy do partnerów w Polsce, na Ukrainie, Litwie i Łotwie.</p>
          <p className="d-kont">{Ikona.tel}{FIRMA.telefon}<br />{FIRMA.email}<br />{FIRMA.adres} <mark className="todo">todo(kod i miejscowość)</mark><br />{FIRMA.godziny}</p>
        </div>
        <Formularz klasa="d-form" przycisk="Wyślij zapytanie" />
      </section>
      <footer className="d-stopka"><img src={im("logoLight")} alt="ATM" width={96} height={22} /><span>{FIRMA.haslo}</span><span>Facebook, Instagram, Pinterest</span></footer>
    </div>
  );
}
