import { useEffect, useMemo, useState } from "react";
import { FIRMA, OBSZARY, PLIKI, SYSTEMY, ZAWIASY } from "../data";
import { IMGT } from "../imgT";
import { useSierotki, im, Strip, Ikona, Formularz } from "./common";
import "./fonts-E.css";
import "./E.css";

const t = (k: string) => IMGT[k];
const SLAJDY = [
  { id: "futura", slowo: "FUTURA", nad: "System szuflad", tyt: "Szuflada, która wytrzyma 80\u00a0000 zamknięć", txt: "Do płyty 16 mm, z cichym domykiem SoftClose i pełnym wysuwem. Certyfikaty SGS i TÜV.", img: "futura-hero", dane: [["80 000", "cykli"], ["40 kg", "udźwig"], ["16 mm", "płyta"]], cta: "Zapytaj o FUTURA", href: "#zapytanie" },
  { id: "zawiasy", slowo: "TR 3D", nad: "Zawiasy puszkowe", tyt: "Cichy domyk od pierwszej sekundy ruchu", txt: "Serie TR, DS, AS i CS. Regulacja 3D, prowadnik CLIP-ON, wersje nakładane, bliźniacze, wpuszczane i kątowe.", img: "zawias-puszk-atm-3d-tr-08-hydrauliczny", dane: [["50 000", "cykli"], ["⌀35 mm", "puszka"], ["16", "modeli"]], cta: "Dobierz zawias", href: "#dobor" },
  { id: "symphony", slowo: "SYMPHONY", nad: "Garderoba", tyt: "Garderoba na pełnym wysuwie", txt: "Kosze na buty, wieszaki na spodnie i organizery w kolorze antracyt, z cichym domykiem.", img: "wb-666-600-p35-kosz-na-buty-symphony", dane: [["20 kg", "udźwig kosza"], ["100%", "wysuw"], ["2", "przegrody"]], cta: "Zobacz garderobę", href: "#oferta" },
  { id: "kuchnia", slowo: "WS-500", nad: "Kuchnia", tyt: "Segregacja odpadów schowana w szufladzie", txt: "Sortownik WS-500 do szafki 60 cm: trzy pojemniki, 29 litrów, kolor antracyt.", img: "kosz-na-mieci-do-szuflady-atm-ws-500-60-1x15l-2x7l-t32", dane: [["29 l", "pojemność"], ["60 cm", "szafka"], ["3", "pojemniki"]], cta: "Zobacz kuchnię", href: "#oferta" },
  { id: "stelaris", slowo: "STELARIS", nad: "Nogi i stelaże", tyt: "Stal, która niesie blat", txt: "Nogi DN-810E z profilu 40 × 15 mm do stołów, biurek i ławek.", img: "noga-dn-810e-40x15-d600xh400-p2-stelaris", dane: [["600 mm", "szerokość"], ["400 mm", "wysokość"], ["40×15", "profil"]], cta: "Zobacz STELARIS", href: "#oferta" },
];
const FRONTY = ["nakładany", "bliźniaczy", "wpuszczany", "kątowy 45°", "równoległy", "uzupełniający", "narożny"];
const fmt = (n: number) => n.toLocaleString("pl-PL");

function Baner() {
  const [i, setI] = useState(0);
  const [pauza, setPauza] = useState(false);
  const [wstrzym, setWstrzym] = useState(false);
  const rm = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const idz = (n: number) => setI((n + SLAJDY.length) % SLAJDY.length);
  useEffect(() => {
    if (pauza || wstrzym || rm) return;
    const id = window.setTimeout(() => idz(i + 1), 6500);
    return () => window.clearTimeout(id);
  }, [i, pauza, wstrzym]);
  const s = SLAJDY[i];
  return (
    <section className="e-hero" aria-roledescription="karuzela" aria-label="Wyróżnione produkty"
      onMouseEnter={() => setWstrzym(true)} onMouseLeave={() => setWstrzym(false)}
      onKeyDown={(e) => { if (e.key === "ArrowRight") idz(i + 1); if (e.key === "ArrowLeft") idz(i - 1); }}>
      <div className="e-podloga" aria-hidden="true" />
      <div className="e-neon" aria-hidden="true"><i /><b /></div>
      <p className="e-slowo" aria-hidden="true" key={"w" + s.id}>{s.slowo}</p>
      <div className="e-slajd" key={s.id} role="group" aria-roledescription="slajd" aria-label={`${i + 1} z ${SLAJDY.length}: ${s.nad}`}>
        <div className="e-slajd__txt">
          <p className="e-nad"><span>{String(i + 1).padStart(2, "0")}</span>{s.nad}</p>
          <h2>{s.tyt}</h2>
          <p className="e-opis">{s.txt}</p>
          <a className="e-btn e-btn--neon" href={s.href}>{s.cta}</a>
        </div>
        <figure className="e-slajd__img">
          <img src={t(s.img)} alt="" />
          <dl className="e-hud">{s.dane.map(([v, l]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
        </figure>
      </div>
      <div className="e-ster">
        <div className="e-ster__nr" aria-hidden="true">{String(i + 1).padStart(2, "0")}<span>/{String(SLAJDY.length).padStart(2, "0")}</span></div>
        <div className="e-ster__pasy">
          {SLAJDY.map((x, k) => (
            <button key={x.id} type="button" onClick={() => idz(k)} aria-current={k === i} aria-label={`Slajd ${k + 1}: ${x.nad}`}>
              <span className="e-ster__nazwa">{x.nad}</span>
              <span className="e-ster__tor"><span className={k === i && !pauza && !wstrzym && !rm ? "e-ster__fill gra" : k === i ? "e-ster__fill pelny" : "e-ster__fill"} /></span>
            </button>
          ))}
        </div>
        <div className="e-ster__btn">
          <button type="button" onClick={() => idz(i - 1)} aria-label="Poprzedni slajd"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg></button>
          <button type="button" onClick={() => setPauza(!pauza)} aria-label={pauza ? "Wznów przewijanie" : "Zatrzymaj przewijanie"} aria-pressed={pauza}>{pauza ? <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z" /></svg> : <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>}</button>
          <button type="button" onClick={() => idz(i + 1)} aria-label="Następny slajd"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg></button>
        </div>
      </div>
    </section>
  );
}

export default function E() {
  useSierotki();
  const [front, setFront] = useState<string | null>(null);
  const [seria, setSeria] = useState<string | null>(null);
  const wyniki = useMemo(() => ZAWIASY.filter((z) => (!front || z.front === front) && (!seria || z.seria === seria)), [front, seria]);
  return (
    <div className="E">
      <Strip litera="E" nazwa="Futurystyczna, modernistyczna. Ciemna strona, neonowy pas, produkty bez tła" tlo="#00c853" kolor="#04120a" />
      <header className="e-top">
        <img src={im("logoLight")} alt="ATM" width={104} height={24} />
        <nav aria-label="Główna"><a href="#oferta">Oferta</a><a href="#dobor">Dobór zawiasów</a><a href="#systemy">Systemy</a><a href="#pliki">Do pobrania</a><a href="#zapytanie">Kontakt</a></nav>
        <a className="e-btn e-btn--s" href="#zapytanie">Zapytanie ofertowe</a>
      </header>
      <h1 className="sr">{FIRMA.nazwa}: {FIRMA.haslo}</h1>
      <Baner />

      <section className="e-sek" id="oferta" aria-labelledby="h-of">
        <div className="e-glowa"><h2 id="h-of">Oferta</h2><p>Ok. 3 400 produktów w dziewięciu grupach. {FIRMA.haslo}.</p></div>
        <ul className="e-karty">
          {OBSZARY.map((o) => (
            <li key={o.id} className="e-karta">
              <div className="e-karta__img"><img src={t(o.img)} alt="" /></div>
              <h3><a href="#oferta">{o.nazwa}</a></h3>
              <p>{o.opis}</p>
              <ul className="e-tagi">{o.serie.slice(0, 5).map((s) => <li key={s}>{s}</li>)}</ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="e-sek e-sek--rama" id="dobor" aria-labelledby="h-dob">
        <div className="e-glowa"><h2 id="h-dob">Dobór zawiasów</h2><p>Puszka ⌀35 mm, cichy domyk i prowadnik CLIP-ON w każdym modelu. Wybierz front i serię.</p></div>
        <div className="e-filtry">
          <div role="group" aria-label="Rodzaj frontu" className="e-seg">
            <button type="button" aria-pressed={!front} onClick={() => setFront(null)}>Każdy front</button>
            {FRONTY.map((f) => <button key={f} type="button" aria-pressed={front === f} onClick={() => setFront(front === f ? null : f)}>{f}</button>)}
          </div>
          <div role="group" aria-label="Seria" className="e-seg">
            <button type="button" aria-pressed={!seria} onClick={() => setSeria(null)}>Każda seria</button>
            {["TR", "DS", "AS", "CS"].map((s) => <button key={s} type="button" aria-pressed={seria === s} onClick={() => setSeria(seria === s ? null : s)}>{s}</button>)}
          </div>
          <p role="status" className="e-licz"><strong>{wyniki.length}</strong> z {ZAWIASY.length} modeli</p>
        </div>
        {wyniki.length === 0 ? <p className="e-pusto">Żaden model nie pasuje do obu filtrów. Wybierz „Każda seria” albo inny front.</p> : (
          <ul className="e-produkty">
            {wyniki.map((z) => (
              <li key={z.kod} className="e-produkt">
                <div className="e-produkt__img"><img src={t(z.img)} alt="" /></div>
                <h3>{z.model}</h3>
                <p className="e-kod">Kod {z.kod}</p>
                <dl>
                  <div><dt>Front</dt><dd>{z.front}</dd></div>
                  <div><dt>Kąt</dt><dd>{z.kat ? z.kat + "°" : <mark className="todo">todo(kąt)</mark>}</dd></div>
                  <div><dt>Trwałość</dt><dd>{z.cykle ? fmt(z.cykle) + " cykli" : <mark className="todo">todo(cykle)</mark>}</dd></div>
                </dl>
                <div className="e-produkt__akc"><a href="#zapytanie" className="e-btn e-btn--s">Zapytaj o cenę</a>{z.bryla && <a href="#pliki" className="e-link">{Ikona.pobierz}Bryła 3D</a>}</div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="e-sek" id="systemy" aria-labelledby="h-sys">
        <div className="e-glowa"><h2 id="h-sys">Systemy</h2><p>Serie, do których mamy katalogi, instrukcje i modele 3D.</p></div>
        <ul className="e-systemy">
          {SYSTEMY.map((s) => (
            <li key={s.n}><div className="e-systemy__img"><img src={t(s.img)} alt="" /></div><h3>{s.n}</h3><p>{s.d}</p><p className="e-fakt">{s.fakt}</p></li>
          ))}
        </ul>
      </section>

      <section className="e-pliki" id="pliki" aria-labelledby="h-pl">
        <div className="e-neon e-neon--niski" aria-hidden="true"><i /><b /></div>
        <div className="e-pliki__in">
          <h2 id="h-pl">Dla projektantów i technologów</h2>
          <dl>
            <div><dd>{PLIKI.katalogi.length}</dd><dt>katalogów PDF</dt></div>
            <div><dd>{PLIKI.instrukcje.length}</dd><dt>instrukcji montażu</dt></div>
            <div><dd>{PLIKI.certyfikaty.length}</dd><dt>certyfikatów i kart</dt></div>
            <div><dd>{PLIKI.bryly.length}</dd><dt>brył 3D</dt></div>
          </dl>
          <p>Wszystko pobierzesz bez logowania.</p>
        </div>
      </section>

      <section className="e-sek e-zap" id="zapytanie" aria-labelledby="h-zap">
        <div>
          <h2 id="h-zap">Zapytanie ofertowe</h2>
          <p>Producent mebli, stolarnia, hurtownia? Napisz, czego i ile potrzebujesz. Klientów indywidualnych kierujemy do partnerów w Polsce, na Ukrainie, Litwie i Łotwie.</p>
          <p className="e-kont">{FIRMA.telefon}<br />{FIRMA.email}<br />{FIRMA.adres} <mark className="todo">todo(kod i miejscowość)</mark><br />{FIRMA.godziny}</p>
        </div>
        <Formularz klasa="e-form" przycisk="Wyślij zapytanie" />
      </section>
      <footer className="e-stopka"><img src={im("logoLight")} alt="ATM" width={96} height={22} /><span>{FIRMA.haslo}</span></footer>
    </div>
  );
}
