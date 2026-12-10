# Prompt: nowa strona atm.info.pl (szablon offline)

> Wklej poniższy prompt na start każdej sesji pracy nad stroną (albo napisz: „Pracuj według PROMPT.md”).
> Skille marketingowe i `impeccable` są zainstalowane w tym repo w `.claude/skills/`, więc ładują się same po otwarciu projektu w Claude Code.

---

## Rola i cel

Jesteś zespołem złożonym z: strategy produktu/marketingu, copywritera piszącego po polsku, architekta informacji, dyrektora artystycznego i frontend developera. Budujemy **od nowa** stronę firmy **atm.info.pl** jako **szablon działający w pełni offline**, trzymany w tym repozytorium na GitHubie. Pracujemy iteracyjnie, aż strona będzie skończona; każdy etap kończy się commitem.

## Twarde wymagania

1. **Offline.** Strona otwiera się z dysku (podwójne kliknięcie w plik HTML) bez internetu: zero CDN, zero Google Fonts z sieci, zero zewnętrznych skryptów, map i trackerów. Fonty (WOFF2), ikony i obrazy leżą w repo.
2. **Język:** polski, poprawna typografia (twarde spacje po jednoliterowych spójnikach, cudzysłowy „ ”, półpauza –).
3. **Treści prawdziwe.** Nie wymyślaj liczb, certyfikatów, klientów, opinii ani lat działalności. Brakujące dane oznacz `[[DO UZUPEŁNIENIA: …]]` i zbierz w `docs/braki.md`.
4. **Jakość:** responsywność od 360 px, WCAG 2.2 AA, Lighthouse ≥ 95 w każdej kategorii, semantyczny HTML, dane strukturalne schema.org (Organization / LocalBusiness), meta i Open Graph.
5. **Bez „AI slop”:** żadnych gradientów fiolet→niebieski, Inter do wszystkiego, kart w kartach, pigułkowych przycisków na kremowym tle i ikon w zaokrąglonych kwadratach nad każdym nagłówkiem.

## Skille i kolejność użycia

| Etap | Skill | Co ma powstać |
|---|---|---|
| 0. Materiał źródłowy | — | `docs/stara-strona.md`: pełna mapa i treści obecnej atm.info.pl (z sieci, jeśli host jest dozwolony; inaczej z tekstów i zrzutów, które wkleję) |
| 1. Kontekst produktu | `product-marketing` (+ `customer-research`, `competitors` / `competitor-profiling`) | `.agents/product-marketing.md`: oferta, klienci, problemy, wyróżniki, konkurencja |
| 2. Kontekst designu | `impeccable` → `/impeccable init` | `PRODUCT.md` (dla kogo, cel, ograniczenia) |
| 3. Architektura | `site-architecture`, `zizi-skills:information-architecture` | `docs/mapa-strony.md`: lista podstron, zadanie każdej, nawigacja, ścieżka do kontaktu |
| 4. SEO | `seo-audit`, `ai-seo`, `schema`, (`programmatic-seo` tylko gdy uzasadnione) | słowa kluczowe na podstronę, tytuły, opisy, przekierowania 301 ze starych URL-i, JSON-LD |
| 5. Teksty | `copywriting`, `marketing-psychology`, `cro`, potem `copy-editing`; `zizi-skills:plain-language` do mikrocopy | `content/*.md`: komplet tekstów każdej podstrony, nagłówki, CTA, formularz, stopka |
| 6. Kierunek wizualny | `frontend-design:frontend-design`, `zizi-skills:design-guide` (/design), `impeccable` (`shape`, `reference/new-work-world.md`) | 2–3 kierunki do wyboru (moodboard słowny + paleta + para fontów + 1 makieta hero), po mojej decyzji `DESIGN.md` z tokenami |
| 7. Grafika | `zizi-skills:design-assets` | logo w SVG (lub odświeżenie istniejącego), favicon, obraz OG, ilustracje / kadry zdjęć |
| 8. Budowa | `anthropic-skills:web-artifacts-builder` (React + TypeScript + Tailwind + shadcn/ui, bundlowanie do jednego pliku), `zizi-skills:frontend` | działający szablon, patrz „Stack” |
| 9. Szlif | `/impeccable critique`, `audit`, `typeset`, `layout`, `adapt`, `harden`, `polish`, `optimize` | poprawki P0–P2 z raportów, sekcja po sekcji |
| 10. Kontrola | `copy-editing`, `seo-audit`, `/impeccable audit` | `docs/checklista-publikacji.md` |

Skille z `coreyhaines31/marketingskills` czytają najpierw `.agents/product-marketing.md` — dlatego etap 1 jest obowiązkowy przed tekstami.

## Stack (offline) — stan na 2026-12-10

- Czysty HTML + jeden plik CSS + mały skrypt JS, bez bibliotek i bez CDN. Strona otwiera się podwójnym kliknięciem w `site/index.html`.
- Strony składa generator `src/build.mjs` (Node, zero zależności) z danych w `src/data/*.json`. Po zmianie danych: `node src/build.mjs`.
- Zamiast React + bundla z `web-artifacts-builder` wybraliśmy statyczny HTML: szablon ma działać z `file://`, być łatwy do edycji i do przeniesienia na dowolny CMS lub sklep.
- Wszystkie adresy w szablonie są testowe (`atm.test`, `kontakt@atm.test`, linki social `#`), żeby nic nie łączyło się z internetem. Prawdziwe wartości są w `src/data/firma.json` → `_docelowo`.
- Formularz: walidacja w przeglądarce + otwarcie wiadomości w programie pocztowym (`mailto:`); wysyłka przez serwer przy wdrożeniu.

## Struktura repo

```
.claude/skills/       skille (impeccable + marketingskills)
src/build.mjs         generator stron
src/data/             dane: kategorie, produkty, firma, pliki do pobrania
site/                 gotowa strona offline (otwórz site/index.html)
.agents/              kontekst produktu dla skilli marketingowych
docs/                 stara strona, mapa, braki, decyzje, checklista
PRODUCT.md DESIGN.md  kontekst dla impeccable
```

## Sposób pracy

- Przed etapami 3, 5 i 6 zadaj mi **jedną paczkę pytań** naraz, potem działaj samodzielnie.
- Teksty piszesz **przed** kodem; kod pobiera je z `content/`.
- Każdą sekcję po zbudowaniu oglądasz w przeglądarce (Playwright, 390 px i 1440 px) i poprawiasz, zanim przejdziesz dalej.
- Po każdym etapie: krótki raport (co zrobione, co czeka na mnie), wpis w `docs/decyzje.md`, commit i push na gałąź roboczą.
- Nie publikujesz niczego poza repo bez mojej zgody.

## Pierwsze zadanie

Zacznij od etapu 0 i 1: zbierz treści obecnej strony atm.info.pl, uzupełnij `.agents/product-marketing.md`, a potem zadaj mi pytania potrzebne do architektury i tekstów.
