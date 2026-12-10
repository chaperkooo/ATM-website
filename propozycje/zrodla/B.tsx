import { useState } from "react";
import { FIRMA, OBSZARY, PARTNERZY } from "../data";
import { useSierotki, im, Strip, Ikona, Todo } from "./common";
import "./fonts-B.css";
import "./B.css";

const POKOJE = [
  { id: "kuchnia", n: "Kuchnia", tlo: "#c9d6c6", tyt: "Szuflady, które domykają się same, i kosze, w których wszystko ma miejsce", img: "kosz-na-mieci-do-szuflady-atm-ws-500-60-1x15l-2x7l-t32", podpis: "Sortownik WS-500 do szafki 60 cm: 1 × 15 l i 2 × 7 l", lista: ["Szuflady FUTURA i DiBOX z cichym domykiem", "Kosze cargo Carga Mini, Norma, Verto", "Kosze narożne Suplimo", "Organizery i wkłady do szuflad"] },
  { id: "garderoba", n: "Garderoba", tlo: "#d6d0de", tyt: "Buty, spodnie i wieszaki na wysuwie, który sięga do końca", img: "wb-666-600-p35-kosz-na-buty-symphony", podpis: "Kosz na buty SYMPHONY WB-666: pełny wysuw, cichy domyk, 20 kg", lista: ["Linia SYMPHONY w kolorze antracyt", "Pantografy do wysokich szaf", "Rury i akcesoria fi 16, fi 25, fi 50", "Szyny montażowe"] },
  { id: "biuro", n: "Biuro", tlo: "#cad6df", tyt: "Biurko bez plątaniny kabli, na stabilnych nogach", img: "przepust-kabla-metalowy-st-350-p1", podpis: "Metalowy przepust kabla ST-350", lista: ["Nogi do biurek i stelaże do blatów", "Przepusty kablowe", "Półki pod klawiaturę", "Wózki pod komputer"] },
  { id: "sypialnia", n: "Sypialnia", tlo: "#e3d6c4", tyt: "Stelaże i mechanizmy do łóżek i mebli tapicerowanych", img: "stela-ka-atm-ls-590-p2-1400x2000-bez-podno-nika-lunaro", podpis: "Stelaż LS-590 LUNARO 1400 × 2000", lista: ["Stelaże do łóżek", "Mechanizmy do mebli tapicerowanych", "Stelaże z podnośnikiem i bez", "Nóżki meblowe"] },
  { id: "wykonczenie", n: "Wykończenie", tlo: "#d9d9d2", tyt: "Uchwyty, gałki i nogi, które widać na pierwszy rzut oka", img: "noga-dn-810e-40x15-d600xh400-p2-stelaris", podpis: "Noga STELARIS DN-810E do stołu i biurka", lista: ["Uchwyty nowoczesne, klasyczne i wpuszczane", "Profile GOLA", "Gałki i kołatki", "Nogi STELARIS"] },
];

export default function B() {
  useSierotki();
  const [p, setP] = useState(0);
  const [kraj, setKraj] = useState("Polska");
  const pok = POKOJE[p];
  const lista = PARTNERZY.filter((x) => x.kraj === kraj);
  return (
    <div className="B">
      <Strip litera="B" nazwa="Pomieszczenia. Oferta pokazana przez wnętrza, z wyszukiwarką sprzedawców" tlo="#1f2a2e" kolor="#e8ece9" />
      <header className="b-top">
        <img src={im("logoDark")} alt="ATM" width={110} height={26} />
        <nav aria-label="Główna"><a href="#pokoje">Pomieszczenia</a><a href="#kategorie">Wszystkie kategorie</a><a href="#futura">FUTURA</a><a href="#gdzie">Gdzie kupić</a></nav>
        <a className="b-btn b-btn--z" href="#gdzie">Znajdź sprzedawcę</a>
      </header>

      <section className="b-hero" id="pokoje" style={{ background: pok.tlo }} aria-labelledby="h-pok">
        <div className="b-tabs" role="tablist" aria-label="Pomieszczenie">
          {POKOJE.map((x, i) => (
            <button key={x.id} role="tab" aria-selected={i === p} aria-controls="b-panel" id={"t-" + x.id} onClick={() => setP(i)}>{x.n}</button>
          ))}
        </div>
        <div className="b-panel" id="b-panel" role="tabpanel" aria-labelledby={"t-" + pok.id} key={pok.id}>
          <div className="b-panel__txt">
            <p className="b-haslo">{FIRMA.haslo}</p>
            <h1 id="h-pok">{pok.tyt}</h1>
            <ul>{pok.lista.map((l) => <li key={l}>{l}</li>)}</ul>
            <div className="b-cta"><a className="b-btn b-btn--c" href="#gdzie">Gdzie to kupić</a><a className="b-link" href="#kategorie">Zobacz kategorie: {pok.n.toLowerCase()}</a></div>
          </div>
          <figure className="b-panel__img"><img src={im(pok.img)} alt={pok.podpis} /><figcaption>{pok.podpis}</figcaption></figure>
        </div>
      </section>

      <section className="b-gdzie" id="gdzie" aria-labelledby="h-gdz">
        <div className="b-gdzie__l">
          <h2 id="h-gdz">Kup u partnera w swojej okolicy</h2>
          <p>Okucia ATM sprzedajemy przez sklepy i hurtownie w czterech krajach. Wybierz kraj, a pokażemy najbliższe punkty.</p>
          <label className="b-sel">Kraj
            <select value={kraj} onChange={(e) => setKraj(e.target.value)}>{["Polska", "Ukraina", "Litwa", "Łotwa"].map((k) => <option key={k}>{k}</option>)}</select>
          </label>
          <p className="b-uw">Wpisy obok są przykładowe. Prawdziwą listę partnerów dostarczy ATM.</p>
        </div>
        <ul className="b-partnerzy">
          {lista.map((x) => (
            <li key={x.miasto}><span className="b-p__m">{x.miasto}</span><span><Todo>nazwa i adres partnera</Todo></span><span className={"b-status b-status--" + x.status.toLowerCase()}>Partner {x.status}</span></li>
          ))}
        </ul>
      </section>

      <section className="b-futura" id="futura" aria-labelledby="h-fut">
        <img src={im("futura-hero")} alt="Szuflada FUTURA PK-1600, antracyt" />
        <div>
          <h2 id="h-fut">FUTURA: szuflada, którą otworzysz kilkanaście razy dziennie</h2>
          <p>Do płyty 16 mm, z cichym domykiem SoftClose i pełnym wysuwem. Udźwig do 40 kg, metalowy zaczep frontu, trwałość potwierdzona testem 80 000 cykli i certyfikatami SGS oraz TÜV.</p>
          <a className="b-btn b-btn--c" href="#gdzie">Zapytaj sprzedawcę o FUTURA</a>
        </div>
      </section>

      <section className="b-kat" id="kategorie" aria-labelledby="h-kat">
        <h2 id="h-kat">Wszystkie kategorie</h2>
        <div className="b-kat__siatka">
          {OBSZARY.map((o) => (
            <div key={o.id} className="b-kat__gr">
              <h3>{o.nazwa}</h3>
              <ul>{o.serie.map((s) => <li key={s}><a href="#kategorie">{s}</a></li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="b-pro" aria-labelledby="h-pro">
        <div>
          <h2 id="h-pro">Projektujesz albo produkujesz meble?</h2>
          <p>Katalogi, instrukcje montażu, certyfikaty i bryły 3D pobierzesz bez logowania. Z ofertą dla firm zadzwoń do działu handlowego.</p>
        </div>
        <div className="b-pro__k"><a className="b-btn b-btn--c" href="#pokoje">{Ikona.pobierz}Pliki do pobrania</a><a className="b-btn" href={"tel:" + FIRMA.telefon.replace(/[^+\d]/g, "")}>{Ikona.tel}{FIRMA.telefon}</a></div>
      </section>
      <footer className="b-stopka"><img src={im("logoLight")} alt="ATM" width={96} height={22} /><span>{FIRMA.adres}</span><span>{FIRMA.email}</span><span>{FIRMA.godziny}</span></footer>
    </div>
  );
}
