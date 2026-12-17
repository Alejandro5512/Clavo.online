import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { Fenster, HeuteInhalt } from "@/components/website/app-fenster";
import { Handy, HeuteBildschirm } from "@/components/website/handy";
import { ABSCHNITT, Badge, BREITE, Eyebrow, NachtKnoepfe } from "@/components/website/nacht/nacht";
import { AUSPROBIEREN_LINK, BETA_MAIL_LINK } from "@/config/links";
import { ASSET_PREFIX, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * SEO-Landingpage „Handwerkersoftware“ (15.12.2026, gekürzt am selben Tag, Design „Nacht“ 16.12.2026) – https://www.clavo.online/info/handwerkersoftware
 * Ziel: Wer bei Google „Handwerkersoftware“ sucht, landet hier und geht weiter zum Ausprobieren oder zur Startseite.
 * Bewusst kurz: Hero · Was Clavo als Handwerkersoftware kann · FAQ · Abschluss.
 * Textregeln aus CLAUDE.md: „du“, keine Zahlen, keine Preise, keine Garantien, nie „klein“, Clavo sendet nie selbst.
 */

const ADRESSE = `${siteConfig.websiteUrl}/info/handwerkersoftware`;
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

/* ---------- FAQ (steht genau so auf der Seite und in den strukturierten Daten) ---------- */

const LINK_HELL = "text-nacht-text underline decoration-nacht-messing underline-offset-[3px] hover:decoration-nacht-text";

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
    <section className="relative isolate overflow-hidden" aria-labelledby="hero-titel">
      {/* weicher Messing-Schein hinter dem App-Nachbau */}
      <div aria-hidden className="absolute top-[18%] right-[-10%] -z-10 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(201_164_92/0.16),transparent)]" />
      <div className={cn(BREITE, "grid min-h-[100svh] grid-cols-1 items-center gap-16 pt-32 pb-20 sm:pt-36 xl:grid-cols-[1.15fr_0.85fr] xl:gap-8 xl:pt-40")}>
        <div className="@container max-w-[760px]">
          <Badge className="nacht-auftritt mb-[30px]">Software für Handwerker</Badge>
          <h1 id="hero-titel" className="nacht-h1 nacht-auftritt" style={{ animationDelay: "100ms", "--wort": 9.2 } as CSSProperties}>
            Die Handwerkersoftware, die deinen Büroalltag <span className="nacht-gold">einfacher macht.</span>
          </h1>
          <p className="nacht-lede nacht-auftritt mt-[26px] max-w-[520px]" style={{ animationDelay: "220ms" }}>
            {siteConfig.name} hilft Handwerksbetrieben, Anfragen, Kunden, Termine und Rechnungen an einem Ort zu organisieren – am Handy und am Computer.
          </p>
          <NachtKnoepfe className="nacht-auftritt mt-[38px]" />
          <p className="nacht-auftritt mt-[22px] max-w-[460px] text-[13px] text-nacht-still" style={{ animationDelay: "380ms" }}>
            Ohne Anmeldung, ohne E-Mail. Nach 24 Stunden wird alles gelöscht. Unter 18? Dann nur mit Zustimmung deiner Eltern.
          </p>
        </div>

        {/* Blickfang: Nachbau der App mit Beispieldaten */}
        <figure className="nacht-auftritt" style={{ animationDelay: "300ms" }}>
          <div aria-hidden className="nacht-neigung relative">
            {/* Handy: nur das Handy – ein Computerfenster wäre bei 375 px nicht lesbar */}
            <div className="flex justify-center md:hidden">
              <Handy dunkel className="w-[248px]!">
                <HeuteBildschirm />
              </Handy>
            </div>
            {/* Tablet und Computer: App-Fenster, davor das Handy */}
            <div className="relative mx-auto hidden max-w-2xl pb-10 md:block xl:max-w-none">
              <div className="mr-16 overflow-hidden rounded-[22px] ring-1 ring-nacht-linie-stark xl:mr-10">
                <Fenster aktiv="Heute" pfad="heute" schmal>
                  <HeuteInhalt />
                </Fenster>
              </div>
              <Handy dunkel className="absolute right-0 bottom-0 z-10 w-[220px]! xl:right-[-1.5rem]">
                <HeuteBildschirm />
              </Handy>
            </div>
          </div>
          <figcaption className="mt-5 text-center text-[13px] text-nacht-still xl:text-left">Beispielansicht: Nachbau der App mit erfundenen Daten.</figcaption>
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
    <section className={ABSCHNITT} aria-labelledby="kurz-titel">
      <div className={cn(BREITE, "grid gap-14 xl:grid-cols-[1.1fr_0.9fr] xl:items-center xl:gap-16")}>
        <div className="@container" data-rein>
          <Eyebrow nummer="01">Handwerkersoftware</Eyebrow>
          <h2 id="kurz-titel" className="nacht-h2" style={{ "--wort": 9.2 } as CSSProperties}>
            Deine Handwerkersoftware für <span className="nacht-gold">alles an einem Ort.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">
            {siteConfig.name} ist Software für Handwerker und Dienstleister – für Maler, Elektriker, Garten- und Landschaftsbau, Sanitär und Heizung, Reinigung und viele weitere. Ob du gerade
            gründest, allein arbeitest oder ein Team führst: Von der Anfrage bis zur Zahlung bleibt alles an einem Ort. Texte an deine Kunden bereitet {siteConfig.name} vor – senden tust du selbst.
          </p>
        </div>
        <div className="nacht-karte p-7 sm:p-10" data-rein="1">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="nacht-mono">Was {siteConfig.name} kann</p>
            <span className="nacht-pille whitespace-nowrap">Am Handy &amp; Computer</span>
          </div>
          <ul className="nacht-liste mt-8 flex flex-col gap-3.5 text-[15px] text-nacht-text/90 sm:text-base">
            {PUNKTE.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. FAQ ---------- */

function Fragen() {
  return (
    <section id="faq" className={cn(ABSCHNITT, "border-t border-nacht-linie")} aria-labelledby="faq-titel">
      <div className={cn(BREITE, "grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20")}>
        <div className="@container" data-rein>
          <Eyebrow nummer="02">FAQ</Eyebrow>
          <h2 id="faq-titel" className="nacht-h2" style={{ "--wort": 9.2 } as CSSProperties}>
            Fragen zur <span className="nacht-gold">Handwerkersoftware.</span>
          </h2>
        </div>

        <div data-rein="1">
          {FRAGEN.map(({ frage, text, antwort }) => (
            <details key={frage} name="faq" className="border-t border-nacht-linie py-[22px] last:border-b sm:py-[26px]">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg font-normal tracking-[-0.02em] text-balance sm:text-[21px]">{frage}</h3>
                <span aria-hidden className="nacht-pm" />
              </summary>
              <p className="max-w-[620px] pt-3.5 font-light text-nacht-leise">{antwort ?? text}</p>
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
    <section className={cn(ABSCHNITT, "isolate overflow-hidden border-t border-nacht-linie")} aria-labelledby="abschluss-titel">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 size-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(201_164_92/0.14),transparent)] lg:left-[74%]" />
      <div className={cn(BREITE, "grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]")}>
        <div data-rein>
          <Eyebrow nummer="03">Loslegen</Eyebrow>
          <h2 id="abschluss-titel" className="nacht-h2">
            Mach deinen Büroalltag einfacher mit <span className="nacht-gold">{siteConfig.name}.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">
            Probier die Handwerkersoftware in deinem eigenen Probe-Betrieb aus – oder sieh dir auf der Startseite an, was {siteConfig.name} noch kann.
          </p>
          <NachtKnoepfe className="mt-[38px]" />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- Datei liegt unter assetPrefix; next/image würde den Pfad der App-Zone nicht kennen */}
        <img
          src={`${ASSET_PREFIX}/brand/3d/nagelkopf.webp`}
          alt=""
          width={1200}
          height={1200}
          loading="lazy"
          decoding="async"
          data-rein="2"
          className="web-schweben mx-auto w-44 max-w-full drop-shadow-[0_40px_50px_rgb(0_0_0/0.7)] sm:w-60 lg:w-full lg:max-w-xs"
        />
      </div>
    </section>
  );
}
