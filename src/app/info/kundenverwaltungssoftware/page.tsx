import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Fenster, KundenInhalt } from "@/components/website/app-fenster";
import { Handy } from "@/components/website/handy";
import { ABSCHNITT, Badge, BREITE, Eyebrow, NachtKnoepfe } from "@/components/website/nacht/nacht";
import { AUSPROBIEREN_LINK } from "@/config/links";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * SEO-Landingpage „Kundenverwaltungssoftware“ (15.12.2026, Design „Nacht“ 17.12.2026) – https://www.clavo.online/info/kundenverwaltungssoftware
 * Ziel: Wer bei Google „Kundenverwaltungssoftware“ sucht, landet hier und geht weiter zum Ausprobieren oder zur Startseite (dort stehen alle weiteren Infos).
 * Bewusst kurz: Hero · Probleme → Lösung (mit „Für wen?“) · FAQ · Abschluss.
 * Abgrenzung: nur Kundenverwaltung (Kundendaten an einem Ort) – Branchen stehen auf /info/handwerkersoftware und
 * /info/software-fuer-dienstleister, der Rundgang auf der Startseite.
 * Nur bestätigte Funktionen: Kundenliste mit Kontakt und Anschrift, Anrufen aus der Liste, Anfrage-Link/QR-Code,
 * Termine mit Zusage, „fertig melden“, Rechnung als PDF, „Bezahlt“. Nicht behauptet: Suche, Notizen, Import, Kundenhistorie.
 * Keine Bilddateien: App-Ansichten sind Nachbauten (Code) mit erfundenen Beispieldaten.
 * Textregeln aus CLAUDE.md: „du“, keine Zahlen, keine Preise, keine Garantien, nie „klein“, Clavo sendet nie selbst.
 */

const ADRESSE = `${siteConfig.websiteUrl}/info/kundenverwaltungssoftware`;
const TITEL = "Kundenverwaltungssoftware für Selbstständige | Clavo";
const BESCHREIBUNG =
  "Kundenverwaltungssoftware für Selbstständige und Dienstleister: Kundendaten mit Kontakt und Anschrift an einem Ort verwalten. Probier Clavo aus.";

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

/** Das lange Keyword mit weichen Trennstellen (­) für große Überschriften: Nicht jeder Browser hat ein deutsches
 *  Trennwörterbuch, dann würde es bei 375 px überlaufen. Suchmaschinen lesen das Wort trotzdem am Stück. */
const KEYWORD_TEILBAR = "Kunden­verwaltungs­software";

/** Breite des längsten Wortteils in em („Kundenverwaltungs-“) – die Überschrift schrumpft, bis er in die Spalte passt */
const WORT_H2 = { "--wort": 8.9 } as CSSProperties;

/* ---------- FAQ (steht genau so auf der Seite und in den strukturierten Daten) ---------- */

const LINK_HELL = "text-nacht-text underline decoration-nacht-messing underline-offset-[3px] hover:decoration-nacht-text";

const FRAGEN: { frage: string; text: string; antwort?: ReactNode }[] = [
  {
    frage: "Was ist eine Kundenverwaltungssoftware?",
    text: "Eine Kundenverwaltungssoftware ist ein Programm, in dem du die Daten deiner Kunden an einer Stelle pflegst: Name, Telefonnummer, E-Mail und Anschrift. Statt im Notizbuch, in den Handy-Kontakten und in Excel-Listen zu suchen, hast du alles beisammen – und kannst direkt damit weiterarbeiten.",
  },
  {
    frage: "Welche Kundenverwaltungssoftware eignet sich für Selbstständige und Betriebe mit wenigen Mitarbeitern?",
    text: "Eine, die du ohne Schulung verstehst und die auch unterwegs am Handy funktioniert. Wichtig ist, dass die Kundenliste mit Anfragen, Terminen und Rechnungen zusammenhängt. Clavo ist so eine Kundenmanagement Software – fürs Handwerk genauso wie für Dienstleister.",
    antwort: (
      <>
        Eine, die du ohne Schulung verstehst und die auch unterwegs am Handy funktioniert. Wichtig ist, dass die Kundenliste mit Anfragen, Terminen und Rechnungen zusammenhängt.{" "}
        {siteConfig.name} ist so eine Kundenmanagement Software – fürs{" "}
        <Link href="/info/handwerkersoftware" className={LINK_HELL}>
          Handwerk
        </Link>{" "}
        genauso wie für{" "}
        <Link href="/info/software-fuer-dienstleister" className={LINK_HELL}>
          Dienstleister
        </Link>
        .
      </>
    ),
  },
  {
    frage: "Wie kann ich meine Kundendaten digital verwalten?",
    text: "Leg jeden Kunden einmal mit Kontaktdaten und Anschrift an, statt dieselben Angaben in mehreren Listen zu führen. Kommt eine Anfrage über deinen Anfrage-Link herein, stehen Kontakt und Anschrift in Clavo beim Kunden; fehlt etwas, fragst du nach. Aus der Kundenliste rufst du direkt an.",
  },
  {
    frage: "Welche Vorteile bietet eine digitale Kundenverwaltung?",
    text: "Du findest Telefonnummer und Anschrift schnell wieder, auch unterwegs, und pflegst jede Angabe nur einmal. Mit einem Programm statt mehrerer sinkt der Verwaltungsaufwand – und es bleibt mehr Zeit für die eigentliche Arbeit.",
  },
  {
    frage: "Ist Clavo für Selbstständige geeignet?",
    text: "Ja. Clavo ist für Selbstständige, Gründer und Betriebe mit wenigen Mitarbeitern gedacht, die ihre Kunden ohne lange Einrichtung im Blick behalten wollen. Ob dir diese Kundenverwaltung für Selbstständige liegt, testest du über „Clavo jetzt ausprobieren“ mit erfundenen Beispielkunden.",
    antwort: (
      <>
        Ja. {siteConfig.name} ist für Selbstständige, Gründer und Betriebe mit wenigen Mitarbeitern gedacht, die ihre Kunden ohne lange Einrichtung im Blick behalten wollen. Ob dir diese
        Kundenverwaltung für Selbstständige liegt, testest du über{" "}
        <a href={AUSPROBIEREN_LINK} className={LINK_HELL}>
          „Clavo jetzt ausprobieren“
        </a>{" "}
        mit erfundenen Beispielkunden.
      </>
    ),
  },
  {
    frage: "Kann ich mit Clavo Kunden und Aufträge verwalten?",
    text: "Ja. Zur Kundenliste kommt der ganze Weg eines Auftrags: Du schlägst einen Termin vor, dein Kunde sagt zu, nach dem Einsatz meldest du den Auftrag „fertig“ und machst daraus eine Rechnung als PDF. Newsletter, E-Mail-Versand oder Buchhaltung bietet Clavo dagegen nicht.",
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

export default function KundenverwaltungssoftwareSeite() {
  return (
    <div data-seite-kundenverwaltungssoftware>
      {/* Strukturierte Daten für Google: nur die FAQ, die unten auf der Seite steht. Kein ausführbares Skript. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_DATEN).replace(/</g, "\\u003c") }} />
      {/* Eigene Effekte dieser Seite – reines CSS, nur Farben aus dem Design „Nacht“ */}
      <style href="kundenverwaltungssoftware-effekte" precedence="default">
        {SEITEN_CSS}
      </style>
      <Hero />
      <ProblemLoesung />
      <Fragen />
      <Abschluss />
    </div>
  );
}

/* ---------- Effekte (reines CSS) ---------- */

/**
 * Ideen von MotionSites, selbst nachgebaut in reinem CSS – keine Bild- oder Videodatei, kein Paket, keine fremde Schrift,
 * nur Farben aus dem Design „Nacht“. Bewegung nur zeitbasiert (nie ans Scrollen gekoppelt); bei „Bewegung reduzieren“ steht alles still.
 * Steht hier statt in einer CSS-Datei, weil das Projekt keine CSS-Module nutzt.
 *
 * 1. Messing-Bogen hinter Badge und H1 (Idee „Eclipse Ring“), 2. Lichtfunke darauf alle 9 s,
 * 3. Glanz über den goldenen Teil der H1 alle 10 s, 4. Leuchtrand um die Karte „Was Clavo kann“,
 * 5. deren Punkte erscheinen nacheinander, 6. Lichtkante an den FAQ-Fragen,
 * 7. wandernder Messing-Schein im Abschluss (nur am Computer; am Handy steht er still). */
const SEITEN_CSS = `
/* App-Nachbau im Hero: Fenster und Handy einzeln leicht geneigt; nur das Teil unter der Maus richtet sich gerade
   und hebt sich etwas an (nur mit Maus – am Handy gibt es kein Überfahren) */
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .kunden-neigung {
    transform: perspective(1400px) rotateY(-9deg) rotateX(4deg);
    transform-origin: 50% 50%;
    transition: transform 0.9s var(--nacht-weich);
  }
  .kunden-neigung-handy {
    transform: perspective(1000px) rotateY(-14deg) rotateX(5deg);
    transform-origin: 100% 100%;
  }
  .kunden-neigung:hover {
    transform: perspective(1400px) rotateY(0deg) rotateX(0deg) translateY(-6px);
  }
}

/* 1. Messing-Bogen */
.kunden-bogen-rahmen {
  position: absolute;
  z-index: -1;
  top: -12rem;
  left: 50%;
  width: min(1500px, 240vw);
  height: 40rem;
  transform: translateX(-50%);
  pointer-events: none;
  mask-image: radial-gradient(50% 62% at 50% 24%, #000 45%, transparent 100%);
}
.kunden-bogen {
  position: absolute;
  top: 9.5rem;
  left: 50%;
  width: 100%;
  aspect-ratio: 1;
  transform: translateX(-50%);
  border-radius: 50%;
  border: 1.5px solid transparent;
  border-top-color: var(--color-nacht-messing-hell);
  box-shadow:
    0 -4px 18px -4px rgb(227 203 150 / 0.55),
    0 -26px 80px -12px rgb(201 164 92 / 0.32),
    0 -70px 180px -30px rgb(201 164 92 / 0.18),
    inset 0 18px 40px -28px rgb(201 164 92 / 0.35);
}
@media (prefers-reduced-motion: no-preference) {
  .kunden-bogen {
    animation:
      kunden-bogen-auf 1.6s var(--nacht-weich) both,
      kunden-bogen-atmen 8s ease-in-out 1.6s infinite;
  }
}
@keyframes kunden-bogen-auf {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(36px);
  }
}
@keyframes kunden-bogen-atmen {
  50% {
    opacity: 0.7;
  }
}
/* Lichtfunke: ein heller Punkt läuft alle paar Sekunden über den Bogen (Drehung = günstig, auch am Handy) */
.kunden-funke {
  position: absolute;
  inset: -1.5px;
  border-radius: 50%;
  filter: drop-shadow(0 0 3px var(--color-nacht-text)) drop-shadow(0 0 14px var(--color-nacht-messing));
  opacity: 0;
}
.kunden-funke::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 2.5px;
  background: conic-gradient(
    from -8deg,
    transparent,
    var(--color-nacht-text) 8deg,
    transparent 16deg,
    transparent
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
}
@media (prefers-reduced-motion: no-preference) {
  .kunden-funke {
    will-change: transform, opacity;
    animation: kunden-funke 9s ease-in-out 2.2s infinite;
  }
}
@keyframes kunden-funke {
  0% { transform: rotate(-42deg); opacity: 0; }
  6% { opacity: 1; }
  34% { opacity: 1; }
  40%, 100% { transform: rotate(42deg); opacity: 0; }
}

/* Glanz, der alle paar Sekunden über „Einfach, übersichtlich und zentral.“ streicht */
@media (prefers-reduced-motion: no-preference) {
  .nacht-gold.kunden-schimmer {
    background-image:
      linear-gradient(100deg, transparent 42%, rgb(255 250 238 / 0.85) 50%, transparent 58%),
      var(--nacht-verlauf);
    background-size: 250% 100%, 100% 100%;
    background-repeat: no-repeat;
    background-position: 130% 0, 0 0;
    animation: kunden-schimmer 10s ease-in-out 1.8s infinite;
  }
}
@keyframes kunden-schimmer {
  0% { background-position: 130% 0, 0 0; }
  22%, 100% { background-position: -30% 0, 0 0; }
}

/* Lösungs-Punkte erscheinen nacheinander, sobald die Karte ins Bild kommt.
   Als Animation mit festem Endzustand (fill-mode both): Am Ende sind IMMER alle Punkte voll sichtbar –
   egal wie schnell gescrollt wird. Auslöser ist nur die Karte selbst (data-sichtbar am Karten-Rahmen). */
@media (prefers-reduced-motion: no-preference) {
  [data-nacht][data-bereit] [data-rein]:not([data-sichtbar]) .kunden-glanzkarte .nacht-liste > li {
    opacity: 0;
  }
  [data-nacht][data-bereit] [data-rein][data-sichtbar] .kunden-glanzkarte .nacht-liste > li {
    animation: kunden-punkt 0.7s var(--nacht-weich) both;
    animation-delay: calc(450ms + var(--punkt, 0) * 260ms);
  }
}
@keyframes kunden-punkt {
  from { opacity: 0; transform: translateX(-24px); }
  to { opacity: 1; transform: none; }
}

/* 2. Leuchtrand um die Karte */
.kunden-glanz {
  position: absolute;
  inset: 8% 6%;
  z-index: -1;
  border-radius: 40px;
  background: linear-gradient(137deg, var(--color-nacht-messing-hell), var(--color-nacht-messing-tief) 55%, transparent);
  filter: blur(48px);
  opacity: 0.28;
  pointer-events: none;
}
.nacht-karte.kunden-glanzkarte {
  border: 1.5px solid transparent;
  background:
    radial-gradient(60% 50% at 100% 0%, rgb(160 124 62 / 0.16), transparent 70%) padding-box,
    linear-gradient(180deg, rgb(255 255 255 / 0.035), rgb(255 255 255 / 0.012)) padding-box,
    linear-gradient(#0b0907, #0b0907) padding-box,
    linear-gradient(137deg, var(--color-nacht-messing-hell), rgb(201 164 92 / 0.35) 45%, rgb(244 239 231 / 0.08)) border-box;
}

/* 3. Lichtkante an den FAQ-Fragen */
.kunden-frage {
  position: relative;
  border-radius: 20px;
  background: rgb(255 255 255 / 0.02);
  transition: background-color 0.3s;
}
.kunden-frage::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(
    180deg,
    rgb(227 203 150 / 0.4) 0%,
    rgb(244 239 231 / 0.1) 22%,
    transparent 42%,
    transparent 62%,
    rgb(244 239 231 / 0.08) 82%,
    rgb(227 203 150 / 0.22) 100%
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
  opacity: 0.7;
  transition: opacity 0.3s;
  pointer-events: none;
}
.kunden-frage[open] {
  background: rgb(255 255 255 / 0.035);
}
.kunden-frage[open]::before {
  opacity: 1;
}
@media (hover: hover) {
  .kunden-frage:hover::before {
    opacity: 1;
  }
}

/* 4. Wandernder Messing-Schein im Abschluss */
@property --kunden-x1 { syntax: "<percentage>"; inherits: false; initial-value: 72%; }
@property --kunden-y1 { syntax: "<percentage>"; inherits: false; initial-value: 40%; }
@property --kunden-x2 { syntax: "<percentage>"; inherits: false; initial-value: 30%; }
@property --kunden-y2 { syntax: "<percentage>"; inherits: false; initial-value: 70%; }
@property --kunden-x3 { syntax: "<percentage>"; inherits: false; initial-value: 88%; }
@property --kunden-y3 { syntax: "<percentage>"; inherits: false; initial-value: 80%; }
.kunden-schein {
  position: absolute;
  inset: 0;
  z-index: -10;
  pointer-events: none;
  background-image:
    radial-gradient(circle at var(--kunden-x1) var(--kunden-y1), rgb(201 164 92 / 0.2), transparent 34%),
    radial-gradient(circle at var(--kunden-x2) var(--kunden-y2), rgb(227 203 150 / 0.08), transparent 30%),
    radial-gradient(circle at var(--kunden-x3) var(--kunden-y3), rgb(138 104 49 / 0.22), transparent 36%);
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .kunden-schein {
    animation:
      kunden-fleck1 26s ease-in-out infinite,
      kunden-fleck2 31s ease-in-out infinite,
      kunden-fleck3 37s ease-in-out infinite;
  }
}
@keyframes kunden-fleck1 {
  0%, 100% { --kunden-x1: 72%; --kunden-y1: 40%; }
  33% { --kunden-x1: 58%; --kunden-y1: 62%; }
  66% { --kunden-x1: 84%; --kunden-y1: 28%; }
}
@keyframes kunden-fleck2 {
  0%, 100% { --kunden-x2: 30%; --kunden-y2: 70%; }
  50% { --kunden-x2: 46%; --kunden-y2: 35%; }
}
@keyframes kunden-fleck3 {
  0%, 100% { --kunden-x3: 88%; --kunden-y3: 80%; }
  40% { --kunden-x3: 66%; --kunden-y3: 88%; }
  75% { --kunden-x3: 94%; --kunden-y3: 55%; }
}
`;


/* ---------- 1. Hero ---------- */

function Hero() {
  return (
    <section className="relative isolate overflow-hidden" aria-labelledby="hero-titel">
      {/* weicher Messing-Schein hinter dem App-Nachbau */}
      <div aria-hidden className="absolute top-[18%] right-[-10%] -z-10 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(201_164_92/0.16),transparent)]" />
      <div className={cn(BREITE, "grid grid-cols-1 items-center gap-12 pt-28 pb-12 sm:min-h-[100svh] sm:gap-16 sm:pt-36 sm:pb-20 xl:grid-cols-[1.15fr_0.85fr] xl:gap-8 xl:pt-40")}>
        <div className="@container relative max-w-[760px]">
          {/* Messing-Bogen hinter Badge und Überschrift (reines CSS, siehe SEITEN_CSS) */}
          <div aria-hidden className="kunden-bogen-rahmen">
            <div className="kunden-bogen">
              <div className="kunden-funke" />
            </div>
          </div>
          <Badge className="nacht-auftritt mb-[30px]">Kundenverwaltungssoftware</Badge>
          <h1 id="hero-titel" className="nacht-h1 nacht-auftritt" style={{ animationDelay: "100ms", "--wort": 8.2 } as CSSProperties}>
            Deine Kundenverwaltung. <span className="nacht-gold kunden-schimmer">Einfach, übersichtlich und zentral.</span>
          </h1>
          <p className="nacht-lede nacht-auftritt mt-[26px] max-w-[520px]" style={{ animationDelay: "220ms" }}>
            Mit {siteConfig.name} hast du Kontaktdaten und Anschriften deiner Kunden an einem Ort – direkt neben Anfragen, Terminen und Rechnungen. Digitale Kundenverwaltung für
            Dienstleister, am Handy und am Computer.
          </p>
          <NachtKnoepfe className="nacht-auftritt mt-[38px]" />
          <p className="nacht-auftritt mt-[22px] max-w-[460px] text-[13px] text-nacht-still" style={{ animationDelay: "380ms" }}>
            Ohne Anmeldung, ohne E-Mail. Nach 24 Stunden wird alles gelöscht. Unter 18? Dann nur mit Zustimmung deiner Eltern.
          </p>
        </div>

        {/* Blickfang: Nachbau der Kundenansicht mit Beispieldaten (Code, keine Bilddatei) */}
        <figure className="nacht-auftritt" style={{ animationDelay: "300ms" }}>
          {/* Fenster und Handy neigen sich jeweils einzeln: Maus über dem Fenster → nur das Fenster richtet sich gerade, über dem Handy → nur das Handy */}
          <div aria-hidden className="relative">
            {/* Handy: nur das Handy mit der Kundenliste – ein Computerfenster wäre bei 375 px nicht lesbar */}
            {/* zoom verkleinert das ganze Beispiel-Handy samt Schrift gleichmäßig – so muss man am Handy nicht weit scrollen */}
            <div className="flex justify-center [zoom:0.7] md:hidden">
              <Handy className="w-[220px]!">
                <div className="px-4 pt-4">
                  <KundenInhalt />
                </div>
              </Handy>
            </div>
            {/* Tablet und Computer: App-Fenster mit der Kundenliste, davor das Handy */}
            <div className="relative mx-auto hidden max-w-2xl pb-10 md:block xl:max-w-none">
              <div className="kunden-neigung mr-16 overflow-hidden rounded-[22px] ring-1 ring-nacht-linie-stark xl:mr-10">
                <Fenster aktiv="Mehr" pfad="kunden" schmal>
                  <KundenInhalt />
                </Fenster>
              </div>
              <div className="kunden-neigung kunden-neigung-handy absolute right-0 bottom-0 z-10 xl:right-[-1.5rem]">
                <Handy className="w-[220px]!">
                  <div className="px-4 pt-4">
                    <KundenInhalt />
                  </div>
                </Handy>
              </div>
            </div>
          </div>
          <figcaption className="mt-5 text-center text-[13px] text-nacht-still xl:text-left">Beispielansicht: Nachbau der App mit erfundenen Daten.</figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ---------- 2. Probleme → Lösung (Vorteile stehen mit in der Liste) ---------- */

const PROBLEME = [
  "Kundendaten verteilt auf verschiedene Programme",
  "Telefonnummer oder Anschrift schwer wiederzufinden",
  "Dieselben Infos mehrfach gespeichert",
  "Der Überblick über bestehende Kunden geht verloren",
  "Excel-Listen und Papier werden unübersichtlich",
] as const;

/** Nur Funktionen, die es in der App wirklich gibt */
const LOESUNG = [
  "Kundenliste mit Kontaktdaten und Anschrift – alles an einem Ort",
  "Anrufen direkt aus der Kundenliste",
  "Anfragen über Anfrage-Link oder QR-Code – Kontakt und Anschrift landen beim Kunden",
  "Termine mit Zusage, Rechnung als PDF, „Bezahlt“ markieren",
  "Weniger Programme, mehr Zeit für die eigentliche Arbeit – im Browser und am Handy",
] as const;

const ZIELGRUPPEN = ["Handwerksbetriebe", "Garten- und Landschaftsbau", "Reinigungsfirmen", "Selbstständige und Gründer", "Dienstleister"] as const;

function ProblemLoesung() {
  return (
    <section className={ABSCHNITT} aria-labelledby="loesung-titel">
      <div className={cn(BREITE, "grid gap-14 xl:grid-cols-[1.1fr_0.9fr] xl:items-center xl:gap-16")}>
        <div className="@container" data-rein>
          <Eyebrow nummer="01">Kundendaten verwalten</Eyebrow>
          <h2 id="loesung-titel" className="nacht-h2" style={WORT_H2}>
            {KEYWORD_TEILBAR} statt Excel-Liste und <span className="nacht-gold">Zettel.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">Typische Stolpersteine ohne Kundenverwaltung Software:</p>
          <ul className="mt-4 flex flex-col gap-2 font-light text-nacht-leise">
            {PROBLEME.map((p) => (
              <li key={p} className="flex gap-3">
                <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-nacht-linie-stark" />
                <span className="min-w-0">{p}</span>
              </li>
            ))}
          </ul>

          {/* Für wen? – nur Status-Pillen, keine Links (Tippflächen wären zu klein) */}
          <p className="nacht-mono mt-10">Für wen?</p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Für wen ist Clavo gedacht?">
            {ZIELGRUPPEN.map((z) => (
              <li key={z} className="nacht-pille">
                {z}
              </li>
            ))}
          </ul>
        </div>

        {/* Karte mit Leuchtrand und weichem Schein dahinter (siehe SEITEN_CSS) */}
        <div className="relative isolate" data-rein="1">
          <div aria-hidden className="kunden-glanz" />
          <div className="nacht-karte kunden-glanzkarte p-7 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="nacht-mono">Was {siteConfig.name} kann</p>
              <span className="nacht-pille whitespace-nowrap">Am Handy &amp; Computer</span>
            </div>
            <ul className="nacht-liste mt-8 flex flex-col gap-3.5 text-[15px] text-nacht-text/90 sm:text-base">
              {LOESUNG.map((p, i) => (
                <li key={p} style={{ "--punkt": i } as CSSProperties}>
                  {p}
                </li>
              ))}
            </ul>
          </div>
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
          <h2 id="faq-titel" className="nacht-h2" style={WORT_H2}>
            Fragen zur <span className="nacht-gold">{KEYWORD_TEILBAR}.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-3" data-rein="1">
          {FRAGEN.map(({ frage, text, antwort }) => (
            <details key={frage} name="faq" className="kunden-frage px-5 py-[18px] sm:px-7 sm:py-[22px]">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-5 [&::-webkit-details-marker]:hidden">
                <h3 className="min-w-0 text-[17px] leading-snug font-normal tracking-[-0.02em] text-pretty hyphens-auto sm:text-[21px] sm:text-balance">{frage}</h3>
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

/* ---------- 4. Abschluss (ohne Bild – die Seite lädt keine Bilddatei) ---------- */

function Abschluss() {
  return (
    <section className={cn(ABSCHNITT, "isolate overflow-hidden border-t border-nacht-linie")} aria-labelledby="abschluss-titel">
      {/* wandernder Messing-Schein (siehe SEITEN_CSS, Punkt 7) */}
      <div aria-hidden className="kunden-schein" />
      <div className={BREITE}>
        <div className="max-w-[900px]" data-rein>
          <Eyebrow nummer="03">Loslegen</Eyebrow>
          <h2 id="abschluss-titel" className="nacht-h2">
            Behalte deine Kunden im Überblick – mit <span className="nacht-gold">{siteConfig.name}.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">
            Schau dir die Kundenliste in deinem eigenen Probe-Betrieb an. Alles Weitere zu {siteConfig.name} findest du auf der Startseite.
          </p>
          <NachtKnoepfe className="mt-[38px]" />
        </div>
      </div>
    </section>
  );
}
