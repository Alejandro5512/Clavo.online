import { siteConfig } from "@/config/site";

/** Hauptmenü der Infoseiten. Oben steht auf jeder Seite dasselbe Menü. Punkte der Startseite haben die volle Adresse. Die Startseite (fertiges HTML) hat dieselben Punkte in public/clavo-website-static/startseite/index.html – dort mit ändern. */
export const MENUE = [
  { name: "Startseite", ziel: `${siteConfig.websiteUrl}/` },
  { name: "Funktionen", ziel: "/info/funktionen" },
  { name: "So fängst du an", ziel: "/info/anleitungen" },
  { name: "Für wen?", ziel: `${siteConfig.websiteUrl}/#fuer-wen` },
  { name: "Clavo Studio", ziel: "/info/clavo-studio" },
  { name: "FAQ", ziel: "/info/fragen" },
] as const;

/** Die Anleitungen in der Reihenfolge, in der man sie beim Start braucht */
export const ANLEITUNGEN = [
  { ziel: "/info/businessplan-schreiben", titel: "Von der Idee zum ersten Plan", kurz: "Sechs Fragen, die dein Plan beantworten sollte." },
  { ziel: "/info/stundenpreis-berechnen", titel: "Was soll ich verlangen?", kurz: "So rechnest du deinen Preis pro Stunde aus." },
  { ziel: "/info/gewerbe-anmelden", titel: "Gewerbe anmelden", kurz: "Wer sich anmelden muss, wo das geht und was danach kommt." },
  { ziel: "/info/erste-rechnung-schreiben", titel: "Deine erste Rechnung", kurz: "Was auf der Rechnung stehen muss." },
] as const;
