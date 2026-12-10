import { useEffect } from "react";
import { IMG } from "../img";
export const im = (k: string) => IMG[k];
export function Strip({ litera, nazwa, tlo, kolor }: { litera: string; nazwa: string; tlo: string; kolor: string }) {
  return (
    <div style={{ background: tlo, color: kolor, font: "500 13px/1.4 system-ui, sans-serif", padding: "8px max(5vw,16px)", display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "space-between" }}>
      <span>Propozycja {litera} z 3: {nazwa}</span>
      <span>Treści i zdjęcia z atm.info.pl. Partnerzy i formularz są przykładowe.</span>
    </div>
  );
}
export const Ikona = {
  pobierz: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" /></svg>,
  szukaj: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg>,
  tel: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" /></svg>,
};
export function Formularz({ klasa, przycisk }: { klasa: string; przycisk: string }) {
  return (
    <form className={klasa} onSubmit={(e) => { e.preventDefault(); const f = e.currentTarget; const s = f.querySelector("[data-stan]") as HTMLElement; s.textContent = "To podgląd: formularz niczego nie wysyła. Na stronie zapytanie trafi do działu handlowego."; }}>
      <label>Imię i nazwisko<input name="n" autoComplete="name" required /></label>
      <label>Firma<input name="f" autoComplete="organization" /></label>
      <label>Telefon lub e-mail<input name="k" required /></label>
      <label className="pelna">Czego potrzebujesz?<textarea name="w" rows={4} placeholder="Np. szuflady FUTURA 450 mm, ok. 200 kompletów miesięcznie" /></label>
      <button type="submit">{przycisk}</button>
      <p data-stan role="status" className="stan"></p>
    </form>
  );
}

// Twarde spacje po jednoliterowych wyrazach (jak generator src/build.mjs).
export function useSierotki() {
  useEffect(() => {
    const fix = () => {
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let n: Node | null;
      while ((n = w.nextNode())) {
        const t = n.nodeValue || "";
        const u = t.replace(/(^|[\s(„])([aiouwzAIOUWZ])\s+/g, "$1$2\u00a0");
        if (u !== t) n.nodeValue = u;
      }
    };
    fix();
    const mo = new MutationObserver(fix);
    mo.observe(document.body, { childList: true, subtree: true, characterData: false });
    return () => mo.disconnect();
  }, []);
}
export const Todo = ({ children }: { children: string }) => <mark className="todo">todo({children})</mark>;
