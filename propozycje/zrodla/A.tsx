import { useEffect, useState } from "react";
import { FIRMA, OBSZARY, PLIKI, SYSTEMY } from "../data";
import { useSierotki, im, Strip, Formularz, Ikona } from "./common";
import "./fonts-A.css";
import "./A.css";

const DOWODY = [
  { p: "Szuflady FUTURA", t: "80 000 cykli, udźwig do 40 kg", d: "Certyfikaty SGS i TÜV" },
  { p: "Szuflady DiBOX", t: "80 000 cykli, udźwig do 40 kg", d: "Instrukcja montażu" },
  { p: "Zawiasy TR i DS", t: "50 000 cykli otwarcia i zamknięcia", d: "Bryły 3D zawiasów DS" },
  { p: "Prowadnice PK-007 i PK-130", t: "Zakres badań w certyfikacie", d: "Certyfikaty PK-007, PK-130" },
  { p: "Premium-Box", t: "Zakres badań w certyfikacie", d: "Certyfikat Premium-Box" },
];

export default function A() {
  useSierotki();
  // Na starcie szuflada jest zamknięta i raz się wysuwa. Przycisk pokazuje cichy domyk.
  const [zamknieta, setZamknieta] = useState(true);
  useEffect(() => {
    const t = window.setTimeout(() => setZamknieta(false), 600);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <div className="A">
      <Strip litera="A" nazwa="Pracownia. Strona jak front szafki, dla producentów mebli" tlo="#1d1d1b" kolor="#e9e4da" />
      <header className="a-top">
        <img src={im("logoDark")} alt="ATM" width={120} height={28} />
        <nav aria-label="Główna">
          <a href="#oferta">Oferta</a><a href="#jakosc">Jakość</a><a href="#pliki">Do pobrania</a><a href="#firmy">Dla firm</a><a href="#kontakt">Kontakt</a>
        </nav>
        <a className="a-tel" href={"tel:" + FIRMA.telefon.replace(/[^+\d]/g, "")}>{Ikona.tel}{FIRMA.telefon}</a>
      </header>

      <div className="a-hero-pas"><section className="a-hero">
        <div className="a-hero__txt">
          <h1>Okucia na miarę Twoich mebli</h1>
          <p>Szuflady, zawiasy, prowadnice i wyposażenie kuchni oraz garderoby dla producentów mebli, stolarni i hurtowni. Każdy system ma dane techniczne, instrukcję montażu i certyfikaty do pobrania.</p>
          <div className="a-cta">
            <a className="a-btn a-btn--g" href="#firmy">Zapytaj o ofertę dla firmy</a>
            <a className="a-btn" href="#oferta">Przeglądaj ofertę</a>
          </div>
        </div>
        <figure className="a-szafka" aria-label="Szafka z szufladą FUTURA">
          <div className="a-korpus">
            <div className="a-wnetrze">
              <img src={im("futura-16mm-pk-1600-h90-l-450-antracyt-p32")} alt="Szuflada FUTURA PK-1600, antracyt" />
              <dl>
                <div><dt>Płyta</dt><dd>16 mm</dd></div>
                <div><dt>Udźwig</dt><dd>do 40 kg</dd></div>
                <div><dt>Trwałość</dt><dd>80 000 cykli</dd></div>
              </dl>
            </div>
            <div className={"a-front a-front--1" + (zamknieta ? " jest-zamknieta" : "")}><span className="a-uchwyt" /></div>
            <div className="a-front a-front--2"><span className="a-uchwyt" /></div>
            <div className="a-front a-front--3"><span className="a-uchwyt" /></div>
          </div>
          <figcaption>
            <span><strong>FUTURA PK-1600.</strong> Cichy domyk SoftClose: ostatnie centymetry szuflada domyka sama.</span>
            <button type="button" aria-pressed={zamknieta} onClick={() => setZamknieta(!zamknieta)}>{zamknieta ? "Otwórz szufladę" : "Zamknij szufladę"}</button>
          </figcaption>
        </figure>
      </section></div>

      <section className="a-sek" id="jakosc" aria-labelledby="h-jak">
        <div className="a-sek__glowa">
          <h2 id="h-jak">Sprawdzone, zanim trafią do Twojego mebla</h2>
          <p>Reklamacja zawiasu wraca do stolarza, nie do producenta okuć. Dlatego przy każdym systemie podajemy wynik testu i dokument, który możesz pokazać klientowi.</p>
        </div>
        <table className="a-dowody">
          <thead><tr><th scope="col">Produkt</th><th scope="col">Wynik testu</th><th scope="col">Dokument do pobrania</th></tr></thead>
          <tbody>{DOWODY.map((r) => <tr key={r.p}><th scope="row">{r.p}</th><td>{r.t}</td><td><a href="#pliki">{Ikona.pobierz}{r.d}</a></td></tr>)}</tbody>
        </table>
        <p className="a-przyp">Szuflada FUTURA ma metalowy zaczep frontu zamiast plastikowego, co zapewnia niezawodność całej konstrukcji.</p>
      </section>

      <section className="a-sek a-sek--plyta" id="oferta" aria-labelledby="h-of">
        <div className="a-sek__glowa">
          <h2 id="h-of">Oferta: ok. 3 400 produktów w dziewięciu grupach</h2>
        </div>
        <ul className="a-zabudowa">
          {OBSZARY.map((o) => (
            <li key={o.id}><a href="#oferta">
              <img src={im(o.img)} alt="" loading="lazy" />
              <span className="a-zab__n">{o.nazwa}</span>
              <span className="a-zab__s">{o.serie.slice(0, 4).join(", ")}</span>
            </a></li>
          ))}
        </ul>
      </section>

      <section className="a-sek" aria-labelledby="h-sys">
        <div className="a-sek__glowa"><h2 id="h-sys">Nasze systemy</h2></div>
        <div className="a-systemy">
          {SYSTEMY.map((s) => (
            <article key={s.n}>
              <img src={im(s.img)} alt="" loading="lazy" />
              <h3>{s.n}</h3><p>{s.d}</p><p className="a-fakt">{s.fakt}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="a-sek a-sek--plyta" id="pliki" aria-labelledby="h-pl">
        <div className="a-pliki">
          <div>
            <h2 id="h-pl">Dla projektantów i technologów</h2>
            <p>Pobierasz bez logowania. Bryły 3D wstawisz prosto do projektu mebla.</p>
          </div>
          <dl>
            <div><dt>Katalogi PDF</dt><dd>{PLIKI.katalogi.length}</dd></div>
            <div><dt>Instrukcje montażu</dt><dd>{PLIKI.instrukcje.length}</dd></div>
            <div><dt>Certyfikaty i karty</dt><dd>{PLIKI.certyfikaty.length}</dd></div>
            <div><dt>Bryły 3D</dt><dd>{PLIKI.bryly.length}</dd></div>
          </dl>
        </div>
      </section>

      <section className="a-firmy" id="firmy" aria-labelledby="h-fi">
        <div>
          <h2 id="h-fi">Producent mebli, stolarnia, hurtownia?</h2>
          <p>Napisz, czego i ile potrzebujesz. Handlowiec przygotuje ofertę i powie, jak zostać partnerem ATM.</p>
          <p className="a-firmy__kont" id="kontakt">{FIRMA.telefon}<br />{FIRMA.email}<br />{FIRMA.adres}<br />{FIRMA.godziny}</p>
        </div>
        <Formularz klasa="a-form" przycisk="Wyślij zapytanie" />
      </section>
      <footer className="a-stopka"><img src={im("logoLight")} alt="ATM" width={96} height={22} /><span>{FIRMA.haslo}</span><span>Sprzedaż przez partnerów w Polsce, na Ukrainie, Litwie i Łotwie</span></footer>
    </div>
  );
}
