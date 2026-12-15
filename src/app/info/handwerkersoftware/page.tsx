import { ArrowRight, Check, Home, Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Fenster, HeuteInhalt } from "@/components/website/app-fenster";
import { Handy, HeuteBildschirm } from "@/components/website/handy";
import { AUSPROBIEREN_LINK, BETA_MAIL_LINK } from "@/config/links";
import { ASSET_PREFIX, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * SEO-Landingpage „Handwerkersoftware“ (15.12.2026, gekürzt am selben Tag) – https://clavo.online/info/handwerkersoftware
 * Ziel: Wer bei Google „Handwerkersoftware“ sucht, landet hier und geht weiter zum Ausprobieren oder zur Startseite.
 * Bewusst kurz: Hero · Was Clavo als Handwerkersoftware kann · FAQ · Abschluss.
 * Textregeln aus CLAUDE.md: „du“, keine Zahlen, keine Preise, keine Garantien, nie „klein“, Clavo sendet nie selbst.
 */

const ADRESSE = `${siteConfig.url}/info/handwerkersoftware`;
const TITEL = "Handwerkersoftware für deinen Büroalltag | Clavo";
const BESCHREIBUNG =
  "Handwerkersoftware für deinen Betrieb: Anfragen, Kunden, Termine und Rechnungen an einem Ort organisieren – gemacht fürs Handy. Probier Clavo aus.";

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

const LINK_HELL = "font-semibold text-web-papier-text underline decoration-web-papier-kante underline-offset-4 hover:decoration-web-papier-text";

const FRAGEN: { frage: string; text: string; antwort?: ReactNode }[] = [
  {
    frage: "Was ist eine Handwerkersoftware?",
    text: "Eine Handwerkersoftware ist ein Programm für die Büroarbeit in deinem Handwerksbetrieb: Anfragen, Kunden, Termine, Aufträge und Rechnungen. Statt Zetteln, Excel-Listen und mehreren Programmen hast du alles an einem Ort.",
  },
  {
    frage: "Welche Handwerkersoftware eignet sich für Selbstständige und Betriebe mit wenigen Mitarbeitern?",
    text: "Eine, die ohne lange Einarbeitung auskommt und am Handy funktioniert – denn Büroarbeit passiert oft zwischen zwei Einsätzen. Clavo ist dafür gemacht: kurze Schritte, große Knöpfe, alles auf Deutsch.",
  },
  {
    frage: "Wie kann ich Clavo ausprobieren?",
    text: "Über „Clavo jetzt ausprobieren“ bekommst du einen eigenen Probe-Betrieb mit Beispieldaten – ohne Anmeldung und ohne E-Mail. Nach 24 Stunden wird alles gelöscht. Gefällt es dir, fragst du per E-Mail einen Beta-Platz an.",
    antwort: (
      <>
        Über{" "}
        <a href={AUSPROBIEREN_LINK} className={LINK_HELL}>
          „Clavo jetzt ausprobieren“
        </a>{" "}
        bekommst du einen eigenen Probe-Betrieb mit Beispieldaten – ohne Anmeldung und ohne E-Mail. Nach 24 Stunden wird alles gelöscht. Gefällt es dir,{" "}
        <a href={BETA_MAIL_LINK} className={LINK_HELL}>
          fragst du per E-Mail einen Beta-Platz an
        </a>
        .
      </>
    ),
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

export default function HandwerkersoftwareSeite() {
  return (
    <div data-seite-handwerkersoftware>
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
            Software für Handwerker
          </p>
          <h1
            id="hero-titel"
            className="web-auftritt mt-6 font-display text-[2.125rem] leading-[0.98] font-extrabold tracking-[-0.035em] text-balance hyphens-auto text-web-werkstatt-text sm:text-6xl"
            style={{ animationDelay: "120ms" }}
          >
            Die Handwerkersoftware, <span className="text-web-werkstatt-leise">die deinen Büroalltag einfacher macht.</span>
          </h1>
          <p className="web-auftritt mt-6 max-w-xl text-lg leading-relaxed text-pretty text-web-werkstatt-leise sm:text-xl" style={{ animationDelay: "200ms" }}>
            {siteConfig.name} hilft Handwerksbetrieben, Anfragen, Kunden, Termine und Rechnungen an einem Ort zu organisieren – am Handy und am Computer.
          </p>
          <div className="web-auftritt mt-8" style={{ animationDelay: "280ms" }}>
            <Knoepfe />
          </div>
          <p className="web-auftritt mt-4 text-sm text-web-werkstatt-leise" style={{ animationDelay: "340ms" }}>
            Ohne Anmeldung, ohne E-Mail. Nach 24 Stunden wird alles gelöscht. Unter 18? Dann nur mit Zustimmung deiner Eltern.
          </p>
        </div>

        {/* Blickfang: Nachbau der App mit Beispieldaten */}
        <figure>
          <div aria-hidden className="relative">
            <div className="absolute inset-x-[10%] top-[10%] -z-10 h-[75%] rounded-full bg-web-messing/20 blur-[90px]" />
            {/* Handy: nur das Handy – ein Computerfenster wäre bei 390 px nicht lesbar */}
            <div className="flex justify-center md:hidden">
              <Handy className="web-handy-rein">
                <HeuteBildschirm />
              </Handy>
            </div>
            {/* Tablet und Computer: App-Fenster, davor das Handy */}
            <div className="relative mx-auto hidden max-w-2xl pb-10 md:block xl:max-w-none">
              <div className="web-auftritt mr-16 xl:mr-10" style={{ animationDelay: "420ms" }}>
                <Fenster aktiv="Heute" pfad="heute" schmal>
                  <HeuteInhalt />
                </Fenster>
              </div>
              <Handy className="web-handy-rein absolute right-0 bottom-0 z-10 w-[220px]! xl:right-[-1.5rem]">
                <HeuteBildschirm />
              </Handy>
            </div>
          </div>
          <figcaption className="mt-4 text-center text-sm text-web-werkstatt-leise xl:text-left">Beispielansicht: Nachbau der App mit erfundenen Daten.</figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ---------- 2. Kurzfassung: was Clavo als Handwerkersoftware kann ---------- */

const PUNKTE = [
  "Anfragen über deinen Anfrage-Link oder den QR-Code auf deinem Flyer",
  "Kundenliste mit Adresse – anrufen direkt aus der Liste",
  "Termine mit Zusage deines Kunden",
  "Aufträge und Einsätze „fertig melden“",
  "Rechnung als PDF direkt aus dem Auftrag, „Bezahlt“ mit einem Tipp",
  "Läuft im Browser – gemacht fürs Handy, am Computer genauso",
] as const;

function Kurzfassung() {
  return (
    <section className="bg-page" aria-labelledby="kurz-titel">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:py-28 xl:grid-cols-2 xl:gap-16">
        <div>
          <p className={cn(UEBER, "text-web-papier-leise")}>Handwerkersoftware</p>
          <h2 id="kurz-titel" className={cn(H2, "text-web-papier-text")}>
            Deine Handwerkersoftware für alles an einem Ort.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-pretty text-web-papier-leise">
            {siteConfig.name} ist Software für Handwerker und Dienstleister – für Maler, Elektriker, Garten- und Landschaftsbau, Sanitär und Heizung, Reinigung und viele weitere. Ob du gerade
            gründest, allein arbeitest oder ein Team führst: Von der Anfrage bis zur Zahlung bleibt alles an einem Ort. Texte an deine Kunden bereitet {siteConfig.name} vor – senden tust du selbst.
          </p>
        </div>
        <ul className="self-center rounded-[1.75rem] bg-web-papier p-6 ring-1 ring-web-papier-kante sm:p-8">
          {PUNKTE.map((p) => (
            <li key={p} className="flex gap-3 border-b border-web-papier-kante py-3.5 text-base text-web-papier-text first:pt-0 last:border-0 last:pb-0">
              <span aria-hidden className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-web-werkstatt">
                <Check className="size-3.5 text-web-werkstatt-text" />
              </span>
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 3. FAQ ---------- */

function Fragen() {
  return (
    <section id="faq" className="bg-web-wand" aria-labelledby="faq-titel">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-28">
        <div>
          <p className={cn(UEBER, "text-web-papier-leise")}>FAQ</p>
          <h2 id="faq-titel" className={cn(H2, "text-web-papier-text")}>
            Fragen zur Handwerkersoftware.
          </h2>
        </div>

        <div className="divide-y divide-web-papier-kante border-y border-web-papier-kante">
          {FRAGEN.map(({ frage, text, antwort }) => (
            <details key={frage} className="group" name="faq">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left font-display text-lg font-bold text-web-papier-text sm:text-xl [&::-webkit-details-marker]:hidden">
                <h3>{frage}</h3>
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
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-20 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
        <div>
          <h2 id="abschluss-titel" className="font-display text-[2.5rem] hyphens-auto leading-[0.92] font-extrabold tracking-[-0.04em] text-balance text-web-werkstatt-text sm:text-6xl lg:text-7xl">
            Mach deinen Büroalltag einfacher mit {siteConfig.name}.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-web-werkstatt-leise sm:text-xl">
            Probier die Handwerkersoftware in deinem eigenen Probe-Betrieb aus – oder sieh dir auf der Startseite an, was {siteConfig.name} noch kann.
          </p>
          <div className="mt-8">
            <Knoepfe gross />
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- Datei liegt unter assetPrefix; next/image würde den Pfad der App-Zone nicht kennen */}
        <img
          src={`${ASSET_PREFIX}/brand/3d/nagelkopf.webp`}
          alt=""
          width={1200}
          height={1200}
          loading="lazy"
          decoding="async"
          className="web-schweben mx-auto -mt-4 w-48 max-w-full drop-shadow-[0_40px_50px_rgb(0_0_0/0.55)] sm:w-64 lg:mt-0 lg:w-full lg:max-w-sm"
        />
      </div>
    </section>
  );
}
