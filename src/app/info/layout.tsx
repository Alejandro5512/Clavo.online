import type { Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { NachtFuss, NachtKopf } from "@/components/website/nacht/nacht";
import { NachtBewegung } from "@/components/website/nacht/nacht-bewegung";

/**
 * Rahmen für alle Seiten unter /info/… im Design „Nacht“ (16.12.2026), passend zu www.clavo.online:
 * feste Kopfzeile (wird beim Scrollen zu dunklem Glas), Inhalt, Fußzeile mit Rechtstexten.
 * Neue Seite: Ordner src/app/info/_vorlage kopieren, umbenennen (z. B. info/fuer-friseure) – fertig.
 * Breite und Abstände legt jede Seite selbst fest (Bausteine in src/components/website/nacht/nacht.tsx).
 */

// Schriften werden beim Bauen heruntergeladen und von der eigenen Adresse ausgeliefert – nichts von Google-Servern.
// Nur hier geladen, damit die Startseite davon nichts mitladen muss.
const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], weight: ["400"], display: "swap" });

export const viewport: Viewport = {
  themeColor: "#060504",
};

export default function InfoLayout({ children }: LayoutProps<"/info">) {
  return (
    <div className={`${geist.variable} ${jetbrains.variable} flex min-h-dvh flex-col`} data-website data-nacht>
      <div aria-hidden className="nacht-linien">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <NachtKopf />
      <main className="relative z-[2] w-full flex-1">{children}</main>
      <NachtFuss />
      <NachtBewegung />
    </div>
  );
}
