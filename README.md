# atm.info.pl — nowa strona (szablon offline)

Robocze repozytorium nowej strony ATM. Szablon działa w całości bez internetu.

## Jak obejrzeć

Otwórz plik `site/index.html` w przeglądarce (podwójne kliknięcie). Nic nie trzeba instalować.

Podgląd w aplikacji Claude albo na GitHubie pokazuje sam plik HTML, bez stylów i zdjęć z folderu `site/assets/`. Do takiego podglądu służy folder `podglad/`: każda strona to jeden samodzielny plik ze stylami, fontami i zdjęciami w środku (np. `podglad/index.html`). Generator tworzy go razem z `site/`.

## Jak zmienić treść

1. Edytuj dane w `src/data/` (kategorie, produkty, dane firmy, pliki do pobrania) albo teksty w `src/build.mjs`.
2. Uruchom `node src/build.mjs` — strony w `site/` zbudują się na nowo.
3. Wygląd zmieniasz w `site/assets/css/atm.css`.

Żółte zaznaczenia na stronie to dane, których jeszcze brakuje (lista: `docs/braki.md`).

## Co jest w repo

- `PROMPT.md` — prompt startowy i plan pracy.
- `site/` — gotowy szablon: 10 stron, fonty Archivo (licencja OFL), zdjęcia produktów ATM.
- `docs/` — inwentaryzacja starej strony, braki, decyzje, mapa przekierowań ze starych adresów.
- `.agents/product-marketing.md` — kontekst marki dla skilli marketingowych.
- `.claude/skills/` — skille: `impeccable` (pbakaus/impeccable, Apache 2.0) i 53 skille marketingowe (coreyhaines31/marketingskills).

Adresy w szablonie są testowe (`atm.test`). Prawdziwe podmieniamy dopiero przy publikacji.
