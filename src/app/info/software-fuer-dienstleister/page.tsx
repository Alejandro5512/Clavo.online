import { ArrowRight, Check, Home, Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Fenster, KundenInhalt } from "@/components/website/app-fenster";
import { GeldBildschirm, Handy } from "@/components/website/handy";
import { AUSPROBIEREN_LINK } from "@/config/links";
import { ASSET_PREFIX, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * SEO-Landingpage „Software für Dienstleister“ (15.12.2026) – https://clavo.online/info/software-fuer-dienstleister
 * Ziel: Wer bei Google „Software für Dienstleister“ sucht, landet hier und geht weiter zum Ausprobieren oder zur Startseite.
 * Bewusst kurz (Wunsch der Betreiber): Hero · Kurzfassung · FAQ · Abschluss. Alles Weitere steht auf der Startseite.
 * Abgrenzung: /info/handwerkersoftware = Handwerksbetriebe; diese Seite = Selbstständige und Dienstleister allgemein.
 * App-Ansichten sind Nachbauten (Code, keine Bilddateien) mit erfundenen, als „Beispiel“ markierten Daten.
 * Textregeln aus CLAUDE.md: „du“, keine Zahlen, keine Preise, keine Garantien, Clavo sendet nie selbst.
 */

const ADRESSE = `${siteConfig.url}/info/software-fuer-dienstleister`;
const TITEL = "Software für Dienstleister: alles an einem Ort | Clavo";
const BESCHREIBUNG =
  "Software für Dienstleister und Selbstständige: Anfragen, Kunden, Termine, Aufträge und Rechnungen an einem Ort – gemacht fürs Handy. Probier Clavo aus.";

export const metadata: Metadata = {
  title: { absolute: TITEL },
  description: BESCHREIBUNG,
  alternates: { canonical: ADRESSE },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: siteConfig.name,
    title: TITEL,
    description: BESCHREIBUNG,
    url: ADRESSE,
  },
};

/* ---------- gemeinsame Stile ---------- */

const UEBER = "text-sm font-semibold tracking-[0.14em] uppercase";
const H2 = "mt-3 font-display text-[2.125rem] hyphens-auto leading-[0.98] font-extrabold tracking-[-0.03em] text-balance sm:text-5xl";
const FOKUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-accent";
const HAUPTKNOPF = cn(
  "web-knopf inline-flex items-center justify-center gap-2 rounded-xl bg-primary font-semibold whitespace-nowrap text-on-primary hover:bg-primary-hover active:bg-primary-pressed",
  FOKUS,
);
const ZWEITKNOPF_DUNKEL = cn(
  "inline-flex items-center justify-center gap-2 rounded-xl border-2 border-web-werkstatt-linie font-semibold whitespace-nowrap text-web-werkstatt-text hover:border-web-werkstatt-text active:bg-web-werkstatt-hoch",
  FOKUS,
);
const LINK_HELL = "font-semibold text-web-papier-text underline decoration-web-papier-kante underline-offset-4 hover:decoration-web-papier-text";

/** Die zwei Wege von dieser Seite: Ausprobieren (App, <a>) und Startseite (Website, <Link>) */
function Knoepfe({ gross = false }: { gross?: boolean }) {
  const hoehe = gross ? "min-h-14 px-7 text-lg" : "min-h-13 px-6 text-base";
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a href={AUSPROBIEREN_LINK} className={cn(HAUPTKNOPF, hoehe)}>
        {siteConfig.name} jetzt ausprobieren
        <ArrowRight aria-hidden className="size-5" />
      </a>
      {/* Startseite gehört zur Website (gleiche Zone) – darum <Link> */}
      <Link href="/" className={cn(ZWEITKNOPF_DUNKEL, hoehe)}>
        <Home aria-hidden className="size-5" />
        Zur Startseite
      </Link>
    </div>
  );
}

/* ---------- FAQ (steht genau so auf der Seite und in den strukturierten Daten) ---------- */

const FRAGEN: { frage: string; text: string; antwort?: ReactNode }[] = [
  {
    frage: "Was ist eine Software für Dienstleister?",
    text: "Ein Programm, das die Büroarbeit von Dienstleistern bündelt: Anfragen, Kunden, Termine, Aufträge und Rechnungen. Statt vieler einzelner Programme und Listen hast du alles an einem Ort.",
  },
  {
    frage: "Ist Clavo für Selbstständige und Betriebe mit wenigen Mitarbeitern geeignet?",
    text: "Ja – für Selbstständige genauso wie für Betriebe mit Team. Über „Clavo jetzt ausprobieren“ bekommst du einen eigenen Probe-Betrieb mit Beispieldaten, ohne Anmeldung. Nach 24 Stunden wird alles gelöscht.",
    antwort: (
      <>
        Ja – für Selbstständige genauso wie für Betriebe mit Team. Über{" "}
        <a href={AUSPROBIEREN_LINK} className={LINK_HELL}>
          „Clavo jetzt ausprobieren“
        </a>{" "}
        bekommst du einen eigenen Probe-Betrieb mit Beispieldaten, ohne Anmeldung. Nach 24 Stunden wird alles gelöscht.
      </>
    ),
  },
  {
    frage: "Kann ich mit Clavo meine Kunden und Aufträge verwalten?",
    text: "Ja. Deine Kunden stehen mit Adresse in der Kundenliste. Aufträge und Einsätze meldest du „fertig“ und machst daraus die Rechnung als PDF.",
  },
];

const FAQ_DATEN = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FRAGEN.map(({ frage, text }) => ({
    "@type": "Question",
    name: frage,
    acceptedAnswer: { "@type": "Answer", text },
  })),
};

/* ---------- Seite ---------- */

export default function SoftwareFuerDienstleisterSeite() {
  return (
    <div data-seite-software-fuer-dienstleister>
      {/* Strukturierte Daten für Google: nur die FAQ, die unten auf der Seite steht. Kein ausführbares Skript. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_DATEN).replace(/</g, "\\u003c") }} />
      <Hero />
      <Kurzfassung />
      <Fragen />
      <Abschluss />
    </div>
  );
}

/* ---------- 1. Hero ---------- */

function Hero() {
  return (
    <section className="web-werkstatt web-lochwand relative isolate overflow-hidden" aria-labelledby="hero-titel">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-4 pt-12 pb-16 sm:px-6 sm:pt-16 lg:pt-20 lg:pb-24 xl:grid-cols-[1.05fr_0.95fr] xl:gap-10">
        <div>
          <p className="web-auftritt inline-flex items-center gap-2 rounded-full border border-web-werkstatt-linie px-3 py-1.5 text-sm text-web-werkstatt-text" style={{ animationDelay: "60ms" }}>
            <span aria-hidden className="size-2 rounded-full bg-web-messing" />
            Software für Dienstleister
          </p>
          <h1
            id="hero-titel"
            className="web-auftritt mt-6 font-display text-[2.125rem] leading-[0.98] font-extrabold tracking-[-0.035em] text-balance hyphens-auto text-web-werkstatt-text sm:text-6xl"
            style={{ animationDelay: "120ms" }}
          >
            Die Software für Dienstleister, <span className="text-web-werkstatt-leise">die deinen Arbeitsalltag einfacher macht.</span>
          </h1>
          <p className="web-auftritt mt-6 max-w-xl text-lg leading-relaxed text-pretty text-web-werkstatt-leise sm:text-xl" style={{ animationDelay: "200ms" }}>
            {siteConfig.name} vereint deine Büroaufgaben an einem zentralen Ort.
          </p>
          <div className="web-auftritt mt-8" style={{ animationDelay: "280ms" }}>
            <Knoepfe />
          </div>
          <p className="web-auftritt mt-4 text-sm text-web-werkstatt-leise" style={{ animationDelay: "340ms" }}>
            Ohne Anmeldung, ohne E-Mail. Nach 24 Stunden wird alles gelöscht. Unter 18? Dann nur mit Zustimmung deiner Eltern.
          </p>
        </div>

        {/* Blickfang: Nachbau der App mit Beispieldaten (Code, keine Bilddatei) */}
        <figure>
          <div aria-hidden className="relative">
            <div className="absolute inset-x-[10%] top-[10%] -z-10 h-[75%] rounded-full bg-web-messing/20 blur-[90px]" />
            {/* Handy: nur das Handy – ein Computerfenster wäre bei 390 px nicht lesbar */}
            <div className="flex justify-center md:hidden">
              <Handy className="web-handy-rein">
                <GeldBildschirm />
              </Handy>
            </div>
            {/* Tablet und Computer: App-Fenster, davor das Handy */}
            <div className="relative mx-auto hidden max-w-2xl pb-10 md:block xl:max-w-none">
              <div className="web-auftritt mr-16 xl:mr-10" style={{ animationDelay: "420ms" }}>
                <Fenster aktiv="Mehr" pfad="kunden" schmal>
                  <KundenInhalt />
                </Fenster>
              </div>
              <Handy className="web-handy-rein absolute right-0 bottom-0 z-10 w-[220px]! xl:right-[-1.5rem]">
                <GeldBildschirm />
              </Handy>
            </div>
          </div>
          <figcaption className="mt-4 text-center text-sm text-web-werkstatt-leise xl:text-left">Beispielansicht: Nachbau der App mit erfundenen Daten.</figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ---------- 2. Kurzfassung – nur echte Funktionen; Details stehen auf der Startseite ---------- */

const PUNKTE = [
  "Anfragen über deinen Anfrage-Link oder QR-Code",
  "Kundenverwaltung mit Adresse",
  "Termine mit Zusage deines Kunden",
  "Aufträge „fertig melden“ – daraus die Rechnung als PDF",
  "Läuft im Browser – gemacht fürs Handy",
] as const;

function Kurzfassung() {
  return (
    <section className="bg-page" aria-labelledby="kurz-titel">
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:py-24">
        <p className={cn(UEBER, "text-web-papier-leise")}>Alles an einem Ort</p>
        <h2 id="kurz-titel" className={cn(H2, "text-web-papier-text")}>
          Eine Software für Dienstleister statt vieler Programme.
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-pretty text-web-papier-leise">
          Für Selbstständige und Betriebe mit Team – ob Reinigung, Garten- und Landschaftsbau, Maler, Elektriker oder mobile Dienstleister.
        </p>
        <ul className="mt-6">
          {PUNKTE.map((p) => (
            <li key={p} className="flex gap-3 border-b border-web-papier-kante py-3 text-base text-web-papier-text last:border-0">
              <span aria-hidden className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-web-werkstatt">
                <Check className="size-3.5 text-web-werkstatt-text" />
              </span>
              <span className="min-w-0">{p}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-base text-web-papier-leise">
          Alles Weitere zeigt dir die{" "}
          <Link href="/" className={LINK_HELL}>
            Startseite von {siteConfig.name}
          </Link>
          . Du hast einen Handwerksbetrieb? Dann lies auch unsere Seite zur{" "}
          <Link href="/info/handwerkersoftware" className={LINK_HELL}>
            Handwerkersoftware
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

/* ---------- 3. FAQ ---------- */

function Fragen() {
  return (
    <section id="faq" className="bg-web-wand" aria-labelledby="faq-titel">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:py-24 xl:grid-cols-[0.8fr_1.2fr] xl:gap-16">
        <div>
          <p className={cn(UEBER, "text-web-papier-leise")}>FAQ</p>
          <h2 id="faq-titel" className={cn(H2, "text-web-papier-text")}>
            Fragen zur Software für Dienstleister.
          </h2>
        </div>

        <div className="divide-y divide-web-papier-kante border-y border-web-papier-kante">
          {FRAGEN.map(({ frage, text, antwort }) => (
            <details key={frage} className="group" name="faq">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left font-display text-lg font-bold text-web-papier-text sm:text-xl [&::-webkit-details-marker]:hidden">
                <h3 className="min-w-0 hyphens-auto">{frage}</h3>
                <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-full border border-web-papier-kante transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none">
                  <Plus className="size-4" />
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-base leading-relaxed text-web-papier-leise">{antwort ?? text}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. Abschluss ---------- */

function Abschluss() {
  return (
    <section className="web-werkstatt relative isolate overflow-hidden" aria-labelledby="abschluss-titel">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 size-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-web-messing/20 blur-[120px] lg:left-[72%]" />
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-20 sm:px-6 lg:py-28 xl:grid-cols-[1.15fr_0.85fr]">
        <div>
          <h2 id="abschluss-titel" className="font-display text-[2.5rem] hyphens-auto leading-[0.92] font-extrabold tracking-[-0.04em] text-balance text-web-werkstatt-text sm:text-6xl lg:text-7xl">
            Weniger Büroarbeit. Mehr Zeit für dein Geschäft.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-web-werkstatt-leise sm:text-xl">
            Probier {siteConfig.name} aus – oder sieh dir auf der Startseite an, was {siteConfig.name} alles kann.
          </p>
          <div className="mt-8">
            <Knoepfe gross />
          </div>
        </div>
        {/* Einziges Bild der Seite (ca. 42 KB). eslint-disable-next-line: Datei liegt unter assetPrefix; next/image würde den Pfad der App-Zone nicht kennen */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${ASSET_PREFIX}/brand/3d/nagelkopf.webp`}
          alt=""
          width={1200}
          height={1200}
          loading="lazy"
          decoding="async"
          className="web-schweben mx-auto -mt-4 w-48 max-w-full drop-shadow-[0_40px_50px_rgb(0_0_0/0.55)] sm:w-64 xl:mt-0 xl:w-full xl:max-w-sm"
        />
      </div>
    </section>
  );
}
