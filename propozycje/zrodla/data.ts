// Treści z obecnej atm.info.pl (repo chaperkooo/ATM-website, src/data). Nic nie dopisano.
export const FIRMA = {
  nazwa: "ATM Akcesoria meblowe",
  haslo: "Okucia na miarę Twoich mebli",
  adres: "ul. Przemysłowa 7",
  telefon: "+48 12 356-46-46",
  email: "kontakt@atm.test",
  godziny: "pon.–pt. 8:00–16:00",
};

export const OBSZARY = [
  { id: "kuchnia", nazwa: "Kuchnia", opis: "Kosze cargo, kosze narożne, kosze na śmieci i wkłady do szuflad.", img: "kosz-na-mieci-do-szuflady-atm-ws-500-60-1x15l-2x7l-t32", serie: ["Carga Mini", "Norma", "Verto", "Suplimo", "Kosze na śmieci", "Organizery szuflad"] },
  { id: "szuflady", nazwa: "Szuflady i prowadnice", opis: "Systemy szuflad z cichym domykiem i prowadnice do każdej zabudowy.", img: "dibox-16mm-pk-900-h89-l-500-antracyt", serie: ["FUTURA", "FUTURA EVO", "Premium-Box", "DiBOX", "Metalbox", "Prowadnice"] },
  { id: "zawiasy", nazwa: "Zawiasy, podnośniki i zamki", opis: "Zawiasy puszkowe z cichym domykiem, podnośniki do frontów uchylnych, zamki.", img: "zawias-puszk-atm-3d-tr-08-hydrauliczny", serie: ["Zawiasy", "Podnośniki", "Amortyzatory", "Zamki", "Systemy przesuwne"] },
  { id: "garderoba", nazwa: "Garderoba", opis: "Linia SYMPHONY, pantografy, kosze i wieszaki do szaf.", img: "pantograf-pg-210-60-83cm-g2-t2-g2-p2", serie: ["SYMPHONY", "Pantografy", "Kosze", "Wieszaki", "Rury i akcesoria"] },
  { id: "biuro", nazwa: "Biuro", opis: "Nogi do biurek, przepusty kablowe, półki pod klawiaturę.", img: "przepust-kabla-metalowy-st-350-p1", serie: ["Nogi do biurek", "Przepusty kablowe", "Półki pod klawiaturę"] },
  { id: "tapicerowane", nazwa: "Łóżka i meble tapicerowane", opis: "Stelaże do łóżek i mechanizmy do mebli tapicerowanych.", img: "stela-ka-atm-ls-590-p2-1400x2000-bez-podno-nika-lunaro", serie: ["Stelaże", "Mechanizmy"] },
  { id: "uchwyty", nazwa: "Uchwyty i gałki", opis: "Uchwyty klasyczne, nowoczesne i wpuszczane, profile GOLA, gałki.", img: "ga-ka-gm-335-g5", serie: ["Nowoczesne", "Klasyczne", "Wpuszczane", "Profile GOLA", "Gałki"] },
  { id: "nogi", nazwa: "Nogi, nóżki i kółka", opis: "Nogi do stołów i stelaże do blatów, linia STELARIS, kółka i ślizgacze.", img: "noga-dn-810e-40x15-d600xh400-p2-stelaris", serie: ["STELARIS", "Nogi do stołu", "Nóżki meblowe", "Kółka"] },
  { id: "montaz", nazwa: "Montaż i łączenie", opis: "Złącza, kątowniki, kołki, wkręty, magnesy i zawieszki.", img: "z-cze-r-25-atm-z-cze-t-mn-217", serie: ["Złącza", "Kątowniki", "Wkręty", "Zawieszki"] },
];

export const SYSTEMY = [
  { n: "FUTURA", d: "Szuflada do płyty 16 mm. Cichy domyk SoftClose, pełny wysuw, udźwig do 40 kg, metalowy zaczep frontu.", img: "futura-16mm-pk-1600-h90-l-450-antracyt-p32", fakt: "80 000 cykli, certyfikaty SGS i TÜV" },
  { n: "Premium-Box", d: "Szuflady z relingami lub bez, w kilku wysokościach.", img: "premium-box-pk-102-h220-l-350-bia-y-bez-reling-w", fakt: "Certyfikat Premium-Box" },
  { n: "DiBOX", d: "Cienkościenne stalowe boki, regulacja 3D, pełny wysuw, udźwig do 40 kg.", img: "dibox-16mm-pk-900-h89-l-500-antracyt", fakt: "80 000 cykli pracy" },
  { n: "SYMPHONY", d: "Garderoba: wieszaki na spodnie, kosze na buty z pełnym wysuwem i cichym domykiem.", img: "wb-666-600-p35-kosz-na-buty-symphony", fakt: "Kosz na buty: udźwig 20 kg" },
  { n: "STELARIS", d: "Stalowe nogi i stelaże do stołów, biurek i ławek.", img: "noga-dn-810e-40x15-d600xh400-p2-stelaris", fakt: "Katalog STELARIS" },
];

export const PLIKI = {
  katalogi: ["Katalog pełny ATM", "Uchwyty", "Prowadnice", "FUTURA", "Premium-Box", "SYMPHONY — garderoba", "Akcesoria kuchenne", "STELARIS — nogi i stelaże"],
  instrukcje: ["DiBOX", "FUTURA", "FUTURA EVO", "Premium-Box", "Prowadnice", "SmartPush", "Suplimo", "SYMPHONY"],
  certyfikaty: ["Prowadnica PK-007", "Prowadnica PK-130", "Premium-Box", "Zawiasy serii S", "Szyna wieszakowa ZM-295", "Zawieszka ZM-278", "Kółka meblowe", "Rolka meblowa", "Atest szyny montażowej", "MAXCLEAN — karta charakterystyki", "MAXFINISH — karta charakterystyki", "MAXGRIP — karta techniczna"],
  bryly: ["FUTURA", "Garderoba SYMPHONY", "Kątownik KN-375", "Kosze na śmieci WS-500", "Podnośnik SkyUp", "Premium-Box", "Prowadnice", "Suplimo", "Zawiasy DS/XS"],
};

// Zawiasy: dane z opisów produktów na atm.info.pl. null = brak danych na stronie.
export type Zawias = { kod: string; model: string; seria: string; front: string; kat: number | null; cykle: number | null; img: string; bryla: boolean };
const Z = (kod: string, model: string, seria: string, front: string, kat: number | null, cykle: number | null, img: string): Zawias =>
  ({ kod, model, seria, front, kat, cykle, img, bryla: seria === "DS" });
export const ZAWIASY: Zawias[] = [
  Z("23361", "TR-00 3D", "TR", "nakładany", 98, 50000, "zawias-puszk-atm-3d-tr-00-hydrauliczny"),
  Z("23362", "TR-08 3D", "TR", "bliźniaczy", 98, 50000, "zawias-puszk-atm-3d-tr-08-hydrauliczny"),
  Z("23363", "TR-15 3D", "TR", "wpuszczany", 98, 50000, "zawias-puszk-atm-3d-tr-15-hydrauliczny"),
  Z("23980", "TR-45 3D", "TR", "kątowy 45°", 45, 50000, "zawias-puszk-atm-3d-tr-45-hydrauliczny"),
  Z("23979", "TR-90 3D", "TR", "równoległy", 97, 50000, "zawias-puszk-atm-3d-tr-90-hydrauliczny"),
  Z("23978", "TR-135 3D", "TR", "uzupełniający", 135, 50000, "zawias-puszk-atm-3d-tr-135"),
  Z("23977", "TR-165 3D", "TR", "narożny", 165, 50000, "zawias-puszk-atm-3d-tr-165-hydrauliczny"),
  Z("35504", "DS-00 H0 3D", "DS", "nakładany", null, 50000, "zawias-puszk-atm-ds-00-h0-3d-hydrauliczne"),
  Z("35505", "DS-08 H0 3D", "DS", "bliźniaczy", null, 50000, "zawias-puszk-atm-ds-08-h0-3d-hydrauliczne"),
  Z("35506", "DS-15 H0 3D", "DS", "wpuszczany", null, 50000, "zawias-puszk-atm-ds-15-h0-3d-hydrauliczne"),
  Z("41105", "IMPULS AS-00 H0 3D", "AS", "nakładany", null, null, "zawias-puszk-atm-as-00-h0-3d-hydrauliczne"),
  Z("41106", "IMPULS AS-08 H0 3D", "AS", "bliźniaczy", null, null, "zawias-puszk-atm-as-08-h0-3d-hydrauliczne"),
  Z("41107", "IMPULS AS-15 H0 3D", "AS", "wpuszczany", null, null, "zawias-puszk-atm-as-15-h0-3d-hydrauliczne"),
  Z("41108", "IMPULS CS-00 H0", "CS", "nakładany", 98, null, "zawias-puszk-atm-cs-00-h0-hydrauliczne"),
  Z("41109", "IMPULS CS-08 H0", "CS", "bliźniaczy", 98, null, "zawias-puszk-atm-cs-08-h0-hydrauliczne"),
  Z("41110", "IMPULS CS-15 H0", "CS", "wpuszczany", 98, null, "zawias-puszk-atm-cs-15-h0-hydrauliczne"),
];

export const SZUFLADY = [
  { kod: "35518", model: "FUTURA PK-1600 L-450 H-90", typ: "system szuflad", plyta: "16 mm", wysuw: "pełny", udzwig: "40 kg", img: "futura-16mm-pk-1600-h90-l-450-antracyt-p32", bryla: true },
  { kod: "11123", model: "Premium-Box PK-102 H220 L-350", typ: "system szuflad", plyta: "—", wysuw: "—", udzwig: "—", img: "premium-box-pk-102-h220-l-350-bia-y-bez-reling-w", bryla: true },
  { kod: "26217", model: "DiBOX PK-900 H89 L-500", typ: "system szuflad", plyta: "16 mm", wysuw: "pełny", udzwig: "40 kg", img: "dibox-16mm-pk-900-h89-l-500-antracyt", bryla: false },
  { kod: "24249", model: "TANDEM PK-130 L-250", typ: "prowadnica dolnego montażu", plyta: "16 mm", wysuw: "3/4", udzwig: "25 kg", img: "prowadnica-tandem-pk-130-250-3-4-wys-samodomyk", bryla: true },
];

// PRZYKŁADOWE wpisy — prawdziwa lista partnerów do uzupełnienia przez ATM.
export const PARTNERZY = [
  { miasto: "Kraków", kraj: "Polska", status: "Gold" },
  { miasto: "Warszawa", kraj: "Polska", status: "Silver" },
  { miasto: "Poznań", kraj: "Polska", status: "Brown" },
  { miasto: "Gdańsk", kraj: "Polska", status: "Silver" },
  { miasto: "Lwów", kraj: "Ukraina", status: "Gold" },
  { miasto: "Wilno", kraj: "Litwa", status: "Silver" },
  { miasto: "Ryga", kraj: "Łotwa", status: "Brown" },
];
