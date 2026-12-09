import localFont from "next/font/local";

/** Rawasin's own typefaces: Degular (Latin) and Lyon Arabic Display (Arabic headings). Both are commercial. */
export const degular = localFont({
  src: [
    { path: "./rawasin/degular-regular.ttf", weight: "400" },
    { path: "./rawasin/degular-medium.ttf", weight: "500" },
    { path: "./rawasin/degular-semibold.ttf", weight: "600 900" },
  ],
  variable: "--font-degular",
  display: "swap",
  preload: false,
});

export const lyonArabic = localFont({
  src: [
    { path: "./rawasin/lyon-arabic-display-regular.otf", weight: "400" },
    { path: "./rawasin/lyon-arabic-display-medium.otf", weight: "500 600" },
    { path: "./rawasin/lyon-arabic-display-bold.otf", weight: "700 900" },
  ],
  variable: "--font-lyon",
  display: "swap",
  preload: false,
});
