import type { Metadata } from "next";
import { Badge, BREITE, Eyebrow, NachtKnoepfe } from "@/components/website/nacht/nacht";
import { cn } from "@/lib/cn";

/**
 * VORLAGE für eine neue Seite unter /info/… – diese Seite selbst ist NICHT erreichbar
 * (Ordner mit „_“ am Anfang ignoriert Next.js).
 *
 * So geht's:
 * 1. Ordner „_vorlage“ kopieren und umbenennen, z. B. „fuer-friseure“ → Adresse /info/fuer-friseure
 *    (nur Kleinbuchstaben, Zahlen und Bindestriche, keine Umlaute: ä → ae).
 * 2. Titel, Beschreibung und Text unten ersetzen.
 * 3. Textregeln aus CLAUDE.md beachten: Betriebe mit „du“ ansprechen, keine erfundenen Zahlen,
 *    keine Garantien, nie „rechtssicher“, keine Preise, keine erfundenen Kundenstimmen.
 * 4. Design „Nacht“ (wie www.clavo.online): Bausteine aus src/components/website/nacht/nacht.tsx,
 *    Stile nacht-… aus globals.css. Vollständiges Beispiel einer Landingpage: src/app/info/handwerkersoftware.
 *    Sehr lange Wörter in großen Überschriften: Spalte mit Klasse „@container“ und am <h1>/<h2>
 *    style={{ "--wort": 9.2 }} (Breite des Worts in em) – dann passt es auch bei 375 px.
 */
export const metadata: Metadata = {
  title: "Titel der Seite",
  description: "Ein Satz, worum es auf der Seite geht (erscheint bei Google).",
};

export default function InfoSeite() {
  return (
    <article className={cn(BREITE, "max-w-3xl pt-36 pb-28 lg:pt-44 lg:pb-40")}>
      <Badge className="mb-[30px]">Thema der Seite</Badge>
      <h1 className="nacht-h1">
        Überschrift der <span className="nacht-gold">Seite.</span>
      </h1>
      <p className="nacht-lede mt-[26px]">Einleitung in ein, zwei Sätzen.</p>
      <NachtKnoepfe className="mt-[38px]" />
      <div className="mt-24">
        <Eyebrow nummer="01">Abschnitt</Eyebrow>
        <h2 className="nacht-h2">Zwischenüberschrift</h2>
        <p className="mt-6 font-light text-nacht-leise">Text …</p>
      </div>
    </article>
  );
}
