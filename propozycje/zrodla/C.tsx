import { useMemo, useState } from "react";
import { FIRMA, PLIKI, SZUFLADY, ZAWIASY, OBSZARY } from "../data";
import { useSierotki, im, Strip, Ikona, Formularz } from "./common";
import "./fonts-C.css";
import "./C.css";

const FRONTY = ["nakładany", "bliźniaczy", "wpuszczany", "kątowy 45°", "równoległy", "uzupełniający", "narożny"];
const SERIE = [
  { k: "TR", o: "TR 3D, hydrauliczne" },
  { k: "DS", o: "DS H0 3D, stal niklowana" },
  { k: "AS", o: "IMPULS AS H0 3D" },
  { k: "CS", o: "IMPULS CS H0" },
];
const fmt = (n: number) => n.toLocaleString("pl-PL");

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return <button type="button" className="c-chip" aria-pressed={on} onClick={onClick}>{children}</button>;
}

export default function C() {
  useSierotki();
  const [tab, setTab] = useState<"z" | "s">("z");
  const [front, setFront] = useState<string | null>(null);
  const [seria, setSeria] = useState<string | null>(null);
  const [cykle, setCykle] = useState(false);
  const [bryla, setBryla] = useState(false);
  const [q, setQ] = useState("");
  const [fq, setFq] = useState("");
  const wyniki = useMemo(() => ZAWIASY.filter((z) =>
    (!front || z.front === front) && (!seria || z.seria === seria) && (!cykle || z.cykle) && (!bryla || z.bryla) &&
    (!q || (z.model + " " + z.kod).toLowerCase().includes(q.toLowerCase().trim()))), [front, seria, cykle, bryla, q]);
  const wyczysc = () => { setFront(null); setSeria(null); setCykle(false); setBryla(false); setQ(""); };
  const pliki = useMemo(() => {
    const all = [
      ...PLIKI.katalogi.map((n) => ({ n, t: "Katalog PDF" })),
      ...PLIKI.instrukcje.map((n) => ({ n, t: "Instrukcja montażu" })),
      ...PLIKI.certyfikaty.map((n) => ({ n, t: n.includes("karta") ? "Karta" : "Certyfikat" })),
      ...PLIKI.bryly.map((n) => ({ n, t: "Bryła 3D" })),
    ];
    const s = fq.toLowerCase().trim();
    return s ? all.filter((x) => (x.n + " " + x.t).toLowerCase().includes(s)) : all;
  }, [fq]);

  return (
    <div className="C">
      <Strip litera="C" nazwa="Dobór okuć. Strona jak narzędzie dla technologa i projektanta" tlo="#0b3b22" kolor="#dcefe2" />
      <header className="c-top">
        <img src={im("logoLight")} alt="ATM" width={104} height={24} />
        <label className="c-szukaj">{Ikona.szukaj}<span className="sr">Szukaj w ofercie</span>
          <input type="search" placeholder="Kod lub model, np. TR-08 albo 23362" value={q} onChange={(e) => { setQ(e.target.value); setTab("z"); }} />
        </label>
        <nav aria-label="Główna"><a href="#dobor">Dobór okuć</a><a href="#pliki">Pliki</a><a href="#kategorie">Kategorie</a><a href="#zapytanie">Zapytanie ofertowe</a></nav>
      </header>

      <section className="c-dobor" id="dobor" aria-labelledby="h-dob">
        <div className="c-dobor__glowa">
          <h1 id="h-dob">Dobierz okucie do projektu</h1>
          <p>{FIRMA.haslo}. Filtruj po parametrach, porównaj dane z kart produktów i pobierz bryłę 3D.</p>
        </div>
        <div className="c-tabs" role="tablist" aria-label="Rodzaj okucia">
          <button role="tab" aria-selected={tab === "z"} onClick={() => setTab("z")}>Zawiasy puszkowe <span>{ZAWIASY.length}</span></button>
          <button role="tab" aria-selected={tab === "s"} onClick={() => setTab("s")}>Szuflady i prowadnice <span>{SZUFLADY.length}</span></button>
        </div>

        {tab === "z" ? (
          <div className="c-uklad">
            <aside className="c-filtry" aria-label="Filtry">
              <fieldset><legend>Rodzaj frontu</legend><div className="c-chipy">{FRONTY.map((f) => <Chip key={f} on={front === f} onClick={() => setFront(front === f ? null : f)}>{f}</Chip>)}</div></fieldset>
              <fieldset><legend>Seria</legend><div className="c-chipy">{SERIE.map((s) => <Chip key={s.k} on={seria === s.k} onClick={() => setSeria(seria === s.k ? null : s.k)}>{s.o}</Chip>)}</div></fieldset>
              <fieldset><legend>Dokumentacja</legend>
                <label className="c-check"><input type="checkbox" checked={cykle} onChange={(e) => setCykle(e.target.checked)} />Podana trwałość w cyklach</label>
                <label className="c-check"><input type="checkbox" checked={bryla} onChange={(e) => setBryla(e.target.checked)} />Bryła 3D do pobrania</label>
              </fieldset>
              <p className="c-info">Wszystkie: puszka ⌀35 mm, cichy domyk, prowadnik CLIP-ON.</p>
            </aside>
            <div className="c-wyniki">
              <p className="c-licz" role="status">{wyniki.length === ZAWIASY.length ? `${wyniki.length} zawiasów` : `${wyniki.length} z ${ZAWIASY.length} zawiasów`}{wyniki.length !== ZAWIASY.length && <button type="button" onClick={wyczysc}>Wyczyść filtry</button>}</p>
              {wyniki.length === 0 ? (
                <div className="c-pusto"><p>Żaden zawias nie spełnia wszystkich warunków. Usuń jeden filtr albo zapytaj technologa ATM.</p><button type="button" onClick={wyczysc}>Wyczyść filtry</button></div>
              ) : (
                <table className="c-tab">
                  <thead><tr><th scope="col"><span className="sr">Zdjęcie</span></th><th scope="col">Model</th><th scope="col">Front</th><th scope="col" className="num">Kąt</th><th scope="col" className="num">Trwałość</th><th scope="col">Pliki</th></tr></thead>
                  <tbody>{wyniki.map((z) => (
                    <tr key={z.kod}>
                      <td className="c-img"><img src={im(z.img)} alt="" loading="lazy" /></td>
                      <td><strong>{z.model}</strong><span className="c-kod">kod {z.kod}</span></td>
                      <td data-l="Front">{z.front}</td>
                      <td data-l="Kąt" className="num">{z.kat ? z.kat + "°" : <span className="c-brak">brak danych</span>}</td>
                      <td data-l="Trwałość" className="num">{z.cykle ? fmt(z.cykle) + " cykli" : <span className="c-brak">brak danych</span>}</td>
                      <td className="c-pl"><div className="c-pl-w"><a href="#pliki">Karta</a>{z.bryla ? <a href="#pliki">{Ikona.pobierz}Bryła 3D</a> : null}</div></td>
                    </tr>))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        ) : (
          <div className="c-szuf">
            {SZUFLADY.map((s) => (
              <article key={s.kod}>
                <img src={im(s.img)} alt="" loading="lazy" />
                <h2>{s.model}</h2><p className="c-kod">kod {s.kod}, {s.typ}</p>
                <dl><div><dt>Płyta</dt><dd>{s.plyta}</dd></div><div><dt>Wysuw</dt><dd>{s.wysuw}</dd></div><div><dt>Udźwig</dt><dd>{s.udzwig}</dd></div></dl>
                <div className="c-pl-w"><a href="#pliki">Karta</a>{s.bryla && <a href="#pliki">{Ikona.pobierz}Bryła 3D</a>}</div>
              </article>
            ))}
          </div>
        )}
        <p className="c-zrodlo">Dane z kart produktów na atm.info.pl. „Brak danych” znaczy, że karta nie podaje parametru.</p>
      </section>

      <section className="c-pliki" id="pliki" aria-labelledby="h-pl">
        <div className="c-pliki__glowa">
          <h2 id="h-pl">Pliki do pobrania</h2>
          <label className="c-szukaj c-szukaj--j">{Ikona.szukaj}<span className="sr">Szukaj pliku</span><input type="search" placeholder="Szukaj pliku, np. FUTURA" value={fq} onChange={(e) => setFq(e.target.value)} /></label>
        </div>
        <ul className="c-lista">{pliki.map((p) => <li key={p.t + p.n}><span>{p.n}</span><span className="c-typ">{p.t}</span><a href="#pliki" aria-label={"Pobierz: " + p.n}>{Ikona.pobierz}</a></li>)}</ul>
        {pliki.length === 0 && <p>Nie ma pliku o tej nazwie. Spróbuj nazwy serii, np. Premium-Box.</p>}
      </section>

      <section className="c-kat" id="kategorie" aria-labelledby="h-kat">
        <h2 id="h-kat">Pełna oferta</h2>
        <ul>{OBSZARY.map((o) => <li key={o.id}><a href="#kategorie"><img src={im(o.img)} alt="" loading="lazy" /><span>{o.nazwa}</span></a></li>)}</ul>
      </section>

      <section className="c-zap" id="zapytanie" aria-labelledby="h-zap">
        <div><h2 id="h-zap">Zapytanie ofertowe</h2><p>Podaj modele i ilości. Dział handlowy odpowie z ceną i terminem.</p><p className="c-kont">{FIRMA.telefon}<br />{FIRMA.email}<br />{FIRMA.godziny}</p></div>
        <Formularz klasa="c-form" przycisk="Wyślij zapytanie ofertowe" />
      </section>
      <footer className="c-stopka"><span>{FIRMA.nazwa}</span><span>{FIRMA.adres}</span><span>Partnerzy w Polsce, na Ukrainie, Litwie i Łotwie</span></footer>
    </div>
  );
}
