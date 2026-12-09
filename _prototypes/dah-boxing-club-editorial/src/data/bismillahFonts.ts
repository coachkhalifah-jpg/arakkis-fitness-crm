/**
 * Free OFL Arabic faces that include U+FDFD (Bismillah ligature).
 * Loaded from Google Fonts — works on iOS Safari, Chrome, desktop.
 */
export type BismillahFont = {
  id: string;
  family: string;
  cssFamily: string;
  license: string;
  note: string;
};

export const BISMILLAH_CHAR = "\uFDFD";

export const bismillahFonts: BismillahFont[] = [
  {
    id: "amiri",
    family: "Amiri",
    cssFamily: '"Amiri", serif',
    license: "OFL · Google Fonts",
    note: "Classical Naskh — ornate, traditional manuscript feel",
  },
  {
    id: "scheherazade",
    family: "Scheherazade New",
    cssFamily: '"Scheherazade New", serif',
    license: "OFL · SIL / Google Fonts",
    note: "Clear traditional Naskh — strong ligature drawing",
  },
  {
    id: "lateef",
    family: "Lateef",
    cssFamily: '"Lateef", serif',
    license: "OFL · SIL / Google Fonts",
    note: "Softer Naskh — slightly more contemporary rhythm",
  },
  {
    id: "noto-naskh",
    family: "Noto Naskh Arabic",
    cssFamily: '"Noto Naskh Arabic", serif',
    license: "OFL · Google Fonts",
    note: "Neutral Naskh — current default; very consistent cross-device",
  },
  {
    id: "harmattan",
    family: "Harmattan",
    cssFamily: '"Harmattan", serif',
    license: "OFL · SIL / Google Fonts",
    note: "West African Naskh influence — distinctive stroke",
  },
];

export const defaultBismillahFontId = "amiri";
