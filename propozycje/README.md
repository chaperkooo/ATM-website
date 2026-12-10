# Propozycje kierunków wizualnych (do wyboru)

Pięć podglądów strony głównej, każdy jako jeden samodzielny plik HTML (style, fonty i zdjęcia w środku, działa offline, zero zapytań do sieci). Otwórz plik w przeglądarce.

| Plik | Kierunek | Dla kogo przede wszystkim | Główna akcja |
|---|---|---|---|
| `A-pracownia.html` | Strona jak front szafki: korpus antracyt P32, białe fronty, tło z faktury płyty, zieleń obrzeża. Szuflada FUTURA w hero wysuwa się raz i pokazuje cichy domyk. Tabela „wynik testu + dokument”. Fonty: Sofia Sans / Sofia Sans Condensed. | producent mebli, stolarnia | zapytanie ofertowe |
| `B-pomieszczenia.html` | Oferta pokazana przez wnętrza: kuchnia, garderoba, biuro, sypialnia, wykończenie, każde z własnym polem koloru. Wyszukiwarka partnerów zaraz pod hero. Fonty: Young Serif / Hanken Grotesk. | studio kuchenne, klient indywidualny | znalezienie partnera |
| `D-nowoczesna.html` | Po uwagach Tomasza (A–C: struktura OK, wygląd nie): przesuwane banery (4 slajdy, strzałki, kropki, pauza, autoprzewijanie co 6 s), ukośny zielony pas ze światłem na grafitowym tle, rozbudowane karty grup z tagami serii, karty zawiasów z parametrami i filtrem. Font: Sora. | wszyscy, nacisk na firmy | zapytanie ofertowe |
| `E-futurystyczna.html` | Po uwadze „bardziej futurystyczne, modernistyczne”: cała strona ciemna, produkty wycięte z białego tła (`zrodla/cut.py`), neonowy pas światła z błyskiem, siatka podłogi w perspektywie, wielkie konturowe słowo za produktem, odczyty parametrów obok, pasek postępu banera. Karty ze ściętym narożnikiem. Fonty: Unbounded + Sora. | wszyscy, nacisk na firmy | zapytanie ofertowe |
| `C-dobor-okuc.html` | Strona jak narzędzie: działający dobór 16 zawiasów (front, seria, dokumentacja) i 4 szuflad/prowadnic, wyszukiwarka plików do pobrania. Fonty: IBM Plex Sans / Condensed / Mono (tylko kody). | technolog, projektant | pobranie danych, zapytanie ofertowe |

Treści i zdjęcia pochodzą z `src/data/`. Partnerzy są przykładowi (`todo(...)`), formularze niczego nie wysyłają. Wszystkie fonty na licencji OFL, wbudowane w plik.

Zbudowane w React (web-artifacts-builder), źródła w `zrodla/`. Po wyborze kierunku przenosimy go do generatora `src/build.mjs` i `site/assets/css/atm.css` (bez Reacta, zgodnie z decyzją o stacku).
