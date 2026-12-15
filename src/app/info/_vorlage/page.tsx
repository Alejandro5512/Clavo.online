import type { Metadata } from "next";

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
 * 4. Die Breite legt jede Seite selbst fest (das Layout gibt keine vor). Textseiten behalten die
 *    schmale Spalte aus <article> unten.
 */
export const metadata: Metadata = {
  title: "Titel der Seite",
  description: "Ein Satz, worum es auf der Seite geht (erscheint bei Google).",
};

export default function InfoSeite() {
  return (
    <article className="mx-auto w-full max-w-3xl space-y-6 px-4 py-12 sm:px-6 lg:py-16">
      <h1 className="font-display text-4xl leading-tight font-extrabold tracking-[-0.03em] sm:text-5xl">Überschrift der Seite</h1>
      <p className="text-lg leading-relaxed text-ink-muted">Einleitung in ein, zwei Sätzen.</p>
      <h2 className="pt-4 font-display text-2xl font-bold">Zwischenüberschrift</h2>
      <p className="text-base leading-relaxed">Text …</p>
    </article>
  );
}
