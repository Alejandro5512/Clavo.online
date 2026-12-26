import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Fenster, HeuteInhalt, KundenInhalt } from "@/components/website/app-fenster";
import { GeldBildschirm, Handy, HeuteBildschirm } from "@/components/website/handy";
import { ABSCHNITT, Badge, BREITE, Eyebrow, NachtKnoepfe } from "@/components/website/nacht/nacht";
import { AUSPROBIEREN_LINK } from "@/config/links";
import { ASSET_PREFIX, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * SEO-Landingpage „Angebotssoftware“ (26.12.2026, Design „Nacht“) – https://www.clavo.online/info/angebotssoftware
 * Ziel: Wer „Angebotssoftware“ sucht, landet hier und geht weiter zum Ausprobieren oder zur Startseite.
 * Aufbau: Hero · Problem → Lösung · Zeig, was du anbietest · Vorteile mit „Für wen?“ · Warum Clavo · FAQ · Abschluss.
 * Angebote (im Probe-Betrieb nachgesehen, 27.12.2026): Auf eine Anfrage antwortest du mit einer eigenen Nachricht („Nachfragen“ →
 * „Freie Nachricht“) per WhatsApp oder E-Mail; den Preis schreibst du selbst hinein. Leistungen mit Preis, Flyer-Designs mit QR-Code
 * und „Deine Website“ gibt es in der App. Nicht versprechen: Angebot als PDF, Angebotsliste, Preis automatisch in der Nachricht.
 * Textregeln aus CLAUDE.md: „du“, keine Zahlen, keine Preise, keine Garantien, nie „klein“, Clavo sendet nie selbst.
 */

const ADRESSE = `${siteConfig.websiteUrl}/info/angebotssoftware`;
const TITEL = "Angebotssoftware: Alles rund ums Angebot organisieren | Clavo";
const BESCHREIBUNG =
  "Angebotssoftware gesucht? Mit Clavo beantwortest du Anfragen mit deinem Angebot und organisierst Kunden, Termine, Aufträge und Rechnungen. Probier es aus.";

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

/** Breite des längsten Worts („Angebotssoftware.“) in em – so schrumpft die Überschrift am Handy, statt überzulaufen */
const LANGES_WORT = { "--wort": 9.2 } as CSSProperties;

/* ---------- FAQ (steht genau so auf der Seite und in den strukturierten Daten) ---------- */

const LINK_HELL = "text-nacht-text underline decoration-nacht-messing underline-offset-[3px] hover:decoration-nacht-text";

const FRAGEN: { frage: string; text: string; antwort?: ReactNode }[] = [
  {
    frage: "Was ist eine Angebotssoftware?",
    text: "Eine Angebotssoftware – auch Angebotsprogramm genannt – ist ein Programm, mit dem du Angebote schreibst, speicherst und wiederfindest. Bei Clavo beginnt es mit der Anfrage: Du antwortest mit deinem Angebot per WhatsApp oder E-Mail. Danach geht es mit Termin, Auftrag und Rechnung weiter.",
  },
  {
    frage: "Welche Vorteile bietet eine digitale Angebotsverwaltung?",
    text: "Mit einer digitalen Angebotsverwaltung liegen Angebote an einem Ort statt in Ordnern, E-Mails und Vorlagen. Du findest sie schneller wieder und siehst, was noch offen ist. Am meisten hilft das, wenn auch Kunden, Termine und Aufträge ordentlich organisiert sind.",
  },
  {
    frage: "Welche Angebotssoftware eignet sich für Selbstständige?",
    text: "Ein Angebotsprogramm für Selbstständige sollte ohne lange Einarbeitung auskommen und zu deiner Arbeit passen. Clavo ist für kurze Wege gemacht: Anfrage ansehen, mit deinem Angebot antworten, Termin vorschlagen. Brauchst du lange Angebote mit vielen Positionen, ist ein eigenes Programm dafür die bessere Wahl.",
  },
  {
    frage: "Kann ich mit einer Angebotssoftware Kunden und Angebote verwalten?",
    text: "Ja. In Clavo stehen deine Kunden mit Adresse in einer Liste, und zu jeder Anfrage kannst du mit deinem Angebot antworten. Mehr dazu findest du bei der Kundenverwaltungssoftware.",
    antwort: (
      <>
        Ja. In {siteConfig.name} stehen deine Kunden mit Adresse in einer Liste, und zu jeder Anfrage kannst du mit deinem Angebot antworten. Mehr dazu findest du bei der{" "}
        {/* Infoseite im selben Projekt – darum <Link> */}
        <Link href="/info/kundenverwaltungssoftware" className={LINK_HELL}>
          Kundenverwaltungssoftware
        </Link>
        .
      </>
    ),
  },
  {
    frage: "Welche Software eignet sich für Handwerksbetriebe mit wenigen Mitarbeitern?",
    text: "Eine, die am Handy funktioniert und den ganzen Ablauf abdeckt, nicht nur einen Schritt. Clavo ist dafür gemacht: kurze Schritte, große Knöpfe, alles auf Deutsch. Was Clavo für dein Handwerk kann, liest du bei der Handwerkersoftware.",
    antwort: (
      <>
        Eine, die am Handy funktioniert und den ganzen Ablauf abdeckt, nicht nur einen Schritt. {siteConfig.name} ist dafür gemacht: kurze Schritte, große Knöpfe, alles auf Deutsch. Was {siteConfig.name} für dein
        Handwerk kann, liest du bei der{" "}
        <Link href="/info/handwerkersoftware" className={LINK_HELL}>
          Handwerkersoftware
        </Link>
        .
      </>
    ),
  },
  {
    frage: "Was sollte eine gute Angebotssoftware können?",
    text: "Eine Software für Angebote sollte dir das Schreiben erleichtern, Kundendaten nicht doppelt abfragen und zeigen, welche Angebote offen sind. Achte auch darauf, wie es nach der Zusage weitergeht: Termin, Auftrag und Rechnung gehören dazu. Clavo führt dich von der Anfrage bis zur Rechnung.",
  },
  {
    frage: "Kann ich Angebote und Aufträge gemeinsam verwalten?",
    text: "Beides beginnt mit der Anfrage: Du antwortest mit deinem Angebot. Eine eigene Liste nur für Angebote gibt es nicht. Sagt dein Kunde zu, geht es in Clavo weiter: Termin vorschlagen, Auftrag „fertig melden“, Rechnung als PDF schreiben. Am besten siehst du das im Probe-Betrieb: ohne Anmeldung, nach 24 Stunden wird alles gelöscht.",
    antwort: (
      <>
        Beides beginnt mit der Anfrage: Du antwortest mit deinem Angebot. Eine eigene Liste nur für Angebote gibt es nicht. Sagt dein Kunde zu, geht es in {siteConfig.name} weiter: Termin vorschlagen, Auftrag „fertig melden“, Rechnung als
        PDF schreiben. Am besten siehst du das im{" "}
        <a href={AUSPROBIEREN_LINK} className={LINK_HELL}>
          Probe-Betrieb
        </a>
        : ohne Anmeldung, nach 24 Stunden wird alles gelöscht.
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

export default function AngebotssoftwareSeite() {
  return (
    <div data-seite-angebotssoftware>
      {/* Strukturierte Daten für Google: nur die FAQ, die unten auf der Seite steht. Kein ausführbares Skript. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_DATEN).replace(/</g, "\\u003c") }} />
      {/* Eigene Effekte dieser Seite – reines CSS, nur Farben aus dem Design „Nacht“ */}
      <style href="angebotssoftware-effekte" precedence="default">
        {SEITEN_CSS}
      </style>
      <Hero />
      <ProblemLoesung />
      <Anbieten />
      <Vorteile />
      <Warum />
      <Fragen />
      <Abschluss />
    </div>
  );
}

/* ---------- Effekte (reines CSS) ---------- */

/**
 * Ideen von MotionSites, selbst nachgebaut in reinem CSS – keine Bild- oder Videodatei, kein Paket, keine fremde Schrift,
 * nur Farben aus dem Design „Nacht“. Bewegung nur zeitbasiert (nie ans Scrollen gekoppelt); bei „Bewegung reduzieren“ steht alles still.
 * Steht hier statt in einer CSS-Datei, weil das Projekt keine CSS-Module nutzt (eigene CSS-Regel in next.config.ts).
 *
 * 1. Messing-Bogen hinter der Überschrift (Idee „Eclipse Ring“): großer, leerer Kreis, nur die Oberkante leuchtet.
 * 2. Leuchtrand um die Karte „So hilft dir Clavo“ (Idee „Glowcard“): Messing-Verlauf als Rand, weicher Schein dahinter.
 * 3. Lichtkante an den FAQ-Fragen (Idee „Glassribbon“): hauchdünner Rand, leuchtet oben und unten, verschwindet zur Mitte.
 * 4. Wandernder Messing-Schein im Abschluss (Idee „Borderless“): drei weiche Lichtflecken ziehen langsam umher –
 *    nur mit Maus (Computer); am Handy steht der Schein still, das spart Akku.
 * 5. Lichtfunke, der alle 9 Sekunden über den Messing-Bogen läuft.
 * 6. Glanz, der alle 10 Sekunden über „rund ums Angebot.“ streicht.
 * 7. Die Punkte in „So hilft dir Clavo“ erscheinen nacheinander, sobald die Karte ins Bild kommt. */
const SEITEN_CSS = `
/* App-Nachbau im Hero: Fenster und Handy einzeln leicht geneigt; nur das Teil unter der Maus richtet sich gerade
   und hebt sich etwas an (nur mit Maus – am Handy gibt es kein Überfahren) */
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .angebot-neigung {
    transform: perspective(1400px) rotateY(-9deg) rotateX(4deg);
    transform-origin: 50% 50%;
    transition: transform 0.9s var(--nacht-weich);
  }
  .angebot-neigung-handy {
    transform: perspective(1000px) rotateY(-14deg) rotateX(5deg);
    transform-origin: 100% 100%;
  }
  .angebot-neigung:hover {
    transform: perspective(1400px) rotateY(0deg) rotateX(0deg) translateY(-6px);
  }
}

/* 1. Messing-Bogen */
.angebot-bogen-rahmen {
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
.angebot-bogen {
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
  .angebot-bogen {
    animation:
      angebot-bogen-auf 1.6s var(--nacht-weich) both,
      angebot-bogen-atmen 8s ease-in-out 1.6s infinite;
  }
}
@keyframes angebot-bogen-auf {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(36px);
  }
}
@keyframes angebot-bogen-atmen {
  50% {
    opacity: 0.7;
  }
}
/* Lichtfunke: ein heller Punkt läuft alle paar Sekunden über den Bogen (Drehung = günstig, auch am Handy) */
.angebot-funke {
  position: absolute;
  inset: -1.5px;
  border-radius: 50%;
  filter: drop-shadow(0 0 3px var(--color-nacht-text)) drop-shadow(0 0 14px var(--color-nacht-messing));
  opacity: 0;
}
.angebot-funke::before {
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
  .angebot-funke {
    will-change: transform, opacity;
    animation: angebot-funke 9s ease-in-out 2.2s infinite;
  }
}
@keyframes angebot-funke {
  0% { transform: rotate(-42deg); opacity: 0; }
  6% { opacity: 1; }
  34% { opacity: 1; }
  40%, 100% { transform: rotate(42deg); opacity: 0; }
}

/* Glanz, der alle paar Sekunden über „rund ums Angebot.“ streicht */
@media (prefers-reduced-motion: no-preference) {
  .nacht-gold.angebot-schimmer {
    background-image:
      linear-gradient(100deg, transparent 42%, rgb(255 250 238 / 0.85) 50%, transparent 58%),
      var(--nacht-verlauf);
    background-size: 250% 100%, 100% 100%;
    background-repeat: no-repeat;
    background-position: 130% 0, 0 0;
    animation: angebot-schimmer 10s ease-in-out 1.8s infinite;
  }
}
@keyframes angebot-schimmer {
  0% { background-position: 130% 0, 0 0; }
  22%, 100% { background-position: -30% 0, 0 0; }
}

/* Listenpunkte der Karte: Einblenden steuert data-rein-punkt (globals.css + nacht-bewegung.tsx) – für alle Infoseiten gleich */

/* 2. Leuchtrand um die Karte */
.angebot-glanz {
  position: absolute;
  inset: 8% 6%;
  z-index: -1;
  border-radius: 40px;
  background: linear-gradient(137deg, var(--color-nacht-messing-hell), var(--color-nacht-messing-tief) 55%, transparent);
  filter: blur(48px);
  opacity: 0.28;
  pointer-events: none;
}
.nacht-karte.angebot-glanzkarte {
  border: 1.5px solid transparent;
  background:
    radial-gradient(60% 50% at 100% 0%, rgb(160 124 62 / 0.16), transparent 70%) padding-box,
    linear-gradient(180deg, rgb(255 255 255 / 0.035), rgb(255 255 255 / 0.012)) padding-box,
    linear-gradient(#0b0907, #0b0907) padding-box,
    linear-gradient(137deg, var(--color-nacht-messing-hell), rgb(201 164 92 / 0.35) 45%, rgb(244 239 231 / 0.08)) border-box;
}

/* 3. Lichtkante an den FAQ-Fragen */
.angebot-frage {
  position: relative;
  border-radius: 20px;
  background: rgb(255 255 255 / 0.02);
  transition: background-color 0.3s;
}
.angebot-frage::before {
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
.angebot-frage[open] {
  background: rgb(255 255 255 / 0.035);
}
.angebot-frage[open]::before {
  opacity: 1;
}
@media (hover: hover) {
  .angebot-frage:hover::before {
    opacity: 1;
  }
}

/* 4. Wandernder Messing-Schein im Abschluss */
@property --angebot-x1 { syntax: "<percentage>"; inherits: false; initial-value: 72%; }
@property --angebot-y1 { syntax: "<percentage>"; inherits: false; initial-value: 40%; }
@property --angebot-x2 { syntax: "<percentage>"; inherits: false; initial-value: 30%; }
@property --angebot-y2 { syntax: "<percentage>"; inherits: false; initial-value: 70%; }
@property --angebot-x3 { syntax: "<percentage>"; inherits: false; initial-value: 88%; }
@property --angebot-y3 { syntax: "<percentage>"; inherits: false; initial-value: 80%; }
.angebot-schein {
  position: absolute;
  inset: 0;
  z-index: -10;
  pointer-events: none;
  background-image:
    radial-gradient(circle at var(--angebot-x1) var(--angebot-y1), rgb(201 164 92 / 0.2), transparent 34%),
    radial-gradient(circle at var(--angebot-x2) var(--angebot-y2), rgb(227 203 150 / 0.08), transparent 30%),
    radial-gradient(circle at var(--angebot-x3) var(--angebot-y3), rgb(138 104 49 / 0.22), transparent 36%);
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .angebot-schein {
    animation:
      angebot-fleck1 26s ease-in-out infinite,
      angebot-fleck2 31s ease-in-out infinite,
      angebot-fleck3 37s ease-in-out infinite;
  }
}
@keyframes angebot-fleck1 {
  0%, 100% { --angebot-x1: 72%; --angebot-y1: 40%; }
  33% { --angebot-x1: 58%; --angebot-y1: 62%; }
  66% { --angebot-x1: 84%; --angebot-y1: 28%; }
}
@keyframes angebot-fleck2 {
  0%, 100% { --angebot-x2: 30%; --angebot-y2: 70%; }
  50% { --angebot-x2: 46%; --angebot-y2: 35%; }
}
@keyframes angebot-fleck3 {
  0%, 100% { --angebot-x3: 88%; --angebot-y3: 80%; }
  40% { --angebot-x3: 66%; --angebot-y3: 88%; }
  75% { --angebot-x3: 94%; --angebot-y3: 55%; }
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
          <div aria-hidden className="angebot-bogen-rahmen">
            <div className="angebot-bogen">
              <div className="angebot-funke" />
            </div>
          </div>
          <Badge className="nacht-auftritt mb-[30px]">Angebotssoftware</Badge>
          <h1 id="hero-titel" className="nacht-h1 nacht-auftritt" style={{ animationDelay: "100ms", "--wort": 9.2 } as CSSProperties}>
            Angebotssoftware gesucht? Organisiere alles <span className="nacht-gold angebot-schimmer">rund ums Angebot.</span>
          </h1>
          <p className="nacht-lede nacht-auftritt mt-[26px] max-w-[540px]" style={{ animationDelay: "220ms" }}>
            Mit {siteConfig.name} organisierst du deine Büroarbeit an einem zentralen Ort: von der Anfrage über Kunde und Termin bis zu Auftrag und Rechnung. Auf eine Anfrage antwortest du mit
            deinem Angebot – per WhatsApp oder E-Mail.
          </p>
          <NachtKnoepfe className="nacht-auftritt mt-[38px]" />
          <p className="nacht-auftritt mt-[22px] max-w-[460px] text-[13px] text-nacht-still" style={{ animationDelay: "380ms" }}>
            Ohne Anmeldung, ohne E-Mail. Nach 24 Stunden wird alles gelöscht. Unter 18? Dann nur mit Zustimmung deiner Eltern.
          </p>
        </div>

        {/* Blickfang: Nachbau der App mit Beispieldaten (Code, keine Bilddatei) */}
        <figure className="nacht-auftritt" style={{ animationDelay: "300ms" }}>
          {/* Fenster und Handy neigen sich jeweils einzeln: Maus über dem Fenster → nur das Fenster richtet sich gerade, über dem Handy → nur das Handy */}
          <div aria-hidden className="relative">
            {/* Handy: nur das Handy – ein Computerfenster wäre bei 375 px nicht lesbar */}
            <div className="flex justify-center [zoom:0.7] md:hidden">
              <Handy dunkel className="w-[220px]!">
                <HeuteBildschirm />
              </Handy>
            </div>
            {/* Tablet und Computer: App-Fenster, davor das Handy */}
            <div className="relative mx-auto hidden max-w-2xl pb-10 md:block xl:max-w-none">
              <div className="angebot-neigung mr-16 overflow-hidden rounded-[22px] ring-1 ring-nacht-linie-stark xl:mr-10">
                <Fenster aktiv="Heute" pfad="heute" schmal>
                  <HeuteInhalt />
                </Fenster>
              </div>
              <div className="angebot-neigung angebot-neigung-handy absolute right-0 bottom-0 z-10 xl:right-[-1.5rem]">
                <Handy dunkel className="w-[220px]!">
                  <HeuteBildschirm />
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

/* ---------- 2. Problem → Lösung ---------- */

const PROBLEME = [
  "Angebote kosten unnötig viel Zeit",
  "Kundendaten werden mehrfach eingetragen",
  "Angebote liegen an verschiedenen Orten",
  "Der Überblick, was noch offen ist, geht verloren",
  "Kunden und Aufträge sind nicht zentral organisiert",
] as const;

/** Nur Funktionen, die es in der App wirklich gibt */
const LOESUNG = [
  "Anfragen über deinen Anfrage-Link oder QR-Code an einer Stelle",
  "Dein Angebot als Antwort – per WhatsApp oder E-Mail",
  "Kundenliste mit Adresse – anrufen direkt aus der Liste",
  "Termine mit Zusage deines Kunden",
  "Aufträge verwalten und „fertig melden“",
  "Rechnung als PDF direkt aus dem Auftrag, „Bezahlt“ mit einem Tipp",
] as const;

function ProblemLoesung() {
  return (
    <section className={ABSCHNITT} aria-labelledby="loesung-titel">
      <div className={cn(BREITE, "grid gap-14 xl:grid-cols-[1.1fr_0.9fr] xl:items-center xl:gap-16")}>
        <div className="@container" data-rein>
          <Eyebrow nummer="01">Angebote schreiben</Eyebrow>
          <h2 id="loesung-titel" className="nacht-h2" style={LANGES_WORT}>
            Rund ums Angebot: <span className="nacht-gold">Büroarbeit zentral organisieren.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">Viele Selbstständige und Dienstleister erstellen Angebote mit mehreren Programmen und Vorlagen. Das kennst du vielleicht:</p>
          <ul className="mt-4 flex flex-col gap-2.5 font-light text-nacht-leise">
            {PROBLEME.map((p) => (
              <li key={p} className="flex gap-3">
                <span aria-hidden className="mt-[0.8em] h-px w-3 shrink-0 bg-nacht-linie-stark" />
                <span className="min-w-0">{p}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[560px] font-light text-nacht-leise">
            Ein Angebot steht nie allein: Davor kommen Anfrage, Kunde und oft ein Termin vor Ort, danach Auftrag und Rechnung. {siteConfig.name} hält das an einem Ort zusammen.
          </p>
        </div>

        <div className="relative isolate" data-rein="1">
          <div aria-hidden className="angebot-glanz" />
          <div className="nacht-karte angebot-glanzkarte p-7 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="nacht-mono">So hilft dir {siteConfig.name}</p>
              <span className="nacht-pille whitespace-nowrap">Am Handy &amp; Computer</span>
            </div>
            <ul className="nacht-liste mt-8 flex flex-col gap-3.5 text-[15px] text-nacht-text/90 sm:text-base">
              {LOESUNG.map((p) => (
                <li key={p} data-rein-punkt="">
                  <span className="min-w-0">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. Zeig, was du anbietest ---------- */

const ANBIETEN = [
  { titel: "Flyer mit QR-Code", text: "Wähl ein fertiges Design – mit deinem Namen, deinen Leistungen und deinem QR-Code. Wer ihn scannt, landet bei deinem Anfrageformular." },
  { titel: "Deine eigene Website", text: "Eine kurze Seite wie eine digitale Visitenkarte: Sie zeigt deine Leistungen und hat einen Knopf für Anfragen." },
  { titel: "Dein Angebot an den Kunden", text: "Kommt eine Anfrage rein, schreibst du dein Angebot als eigene Nachricht und schickst sie per WhatsApp oder E-Mail. Beispiel: „Küche streichen, 20\u00a0m², 450\u00a0€“." },
] as const;

function Anbieten() {
  return (
    <section className={cn(ABSCHNITT, "border-t border-nacht-linie")} aria-labelledby="anbieten-titel">
      <div className={BREITE}>
        <div className="@container max-w-[760px]" data-rein>
          <Eyebrow nummer="02">Dein Angebot</Eyebrow>
          <h2 id="anbieten-titel" className="nacht-h2" style={LANGES_WORT}>
            Zeig, <span className="nacht-gold">was du anbietest.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">Vom Flyer bis zur Antwort an deinen Kunden: So kommt dein Angebot an. Gesendet wird nichts von allein – jeder Schritt ist ein Tipp von dir.</p>
        </div>

        <ul className="mt-12 grid gap-3 sm:mt-16 lg:grid-cols-3">
          {ANBIETEN.map(({ titel, text }, i) => (
            <li key={titel} data-rein={String(i)} className="angebot-frage p-6 sm:p-7">
              <p className="nacht-mono">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-[19px] leading-snug font-normal tracking-[-0.02em] sm:text-[21px]">{titel}</h3>
              <p className="mt-2 font-light text-nacht-leise">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 4. Vorteile + „Für wen?“ ---------- */

const VORTEILE = [
  { titel: "Weniger Zeit fürs Büro", text: "Weniger suchen und weniger zwischen Programmen wechseln." },
  { titel: "Kunden zentral verwalten", text: "Name, Adresse und Telefonnummer stehen in einer Liste." },
  { titel: "Anfragen und Aufträge geordnet", text: "Du siehst, was neu ist, was ansteht und was schon fertig ist." },
  { titel: "Weniger Papierkram", text: "Termine, Aufträge und Rechnungen statt Zettel und Tabellen." },
  { titel: "Übersichtlicher arbeiten", text: "Unter „Heute“ steht, was gerade zu tun ist." },
  { titel: "Verwaltung einfacher", text: "Kurze Schritte und große Knöpfe – auch zwischen zwei Terminen." },
] as const;

const ZIELGRUPPEN = [
  "Garten- und Landschaftsbauer",
  "Malerbetriebe",
  "Reinigungsunternehmen",
  "Handwerksbetriebe",
  "Selbstständige",
  "Betriebe mit wenigen Mitarbeitern",
  "Dienstleister",
] as const;

function Vorteile() {
  return (
    <section className={cn(ABSCHNITT, "border-t border-nacht-linie")} aria-labelledby="vorteile-titel">
      <div className={BREITE}>
        <div className="@container max-w-[760px]" data-rein>
          <Eyebrow nummer="03">Vorteile</Eyebrow>
          <h2 id="vorteile-titel" className="nacht-h2" style={LANGES_WORT}>
            Mehr Ordnung <span className="nacht-gold">von der Anfrage bis zur Rechnung.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">
            Ob du eine Angebotssoftware für Handwerker suchst oder als Dienstleister weniger Büroarbeit willst: Diese Vorteile bringt dir {siteConfig.name} schon heute.
          </p>
          {/* Für wen? – nur Schildchen, keine Links (Tippflächen wären zu klein) */}
          <p className="nacht-mono mt-10">Für wen?</p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Für wen ist ${siteConfig.name} gedacht?`}>
            {ZIELGRUPPEN.map((z) => (
              <li key={z} className="rounded-full border border-nacht-linie-stark bg-white/[0.03] px-3.5 py-1.5 text-[13px] text-nacht-leise">
                {z}
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-12 grid gap-3 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {VORTEILE.map(({ titel, text }, i) => (
            <li key={titel} data-rein={String(i % 3)} className="angebot-frage p-6 sm:p-7">
              <p className="nacht-mono">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-[19px] leading-snug font-normal tracking-[-0.02em] sm:text-[21px]">{titel}</h3>
              <p className="mt-2 font-light text-nacht-leise">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 5. Warum Clavo? ---------- */

function Warum() {
  return (
    <section className={cn(ABSCHNITT, "border-t border-nacht-linie")} aria-labelledby="warum-titel">
      <div className={cn(BREITE, "grid gap-12 xl:grid-cols-[0.9fr_1.1fr] xl:items-center xl:gap-16")}>
        <div className="@container" data-rein>
          <Eyebrow nummer="04">Warum {siteConfig.name}?</Eyebrow>
          <h2 id="warum-titel" className="nacht-h2" style={LANGES_WORT}>
            Weniger Bürochaos. <span className="nacht-gold">Mehr Überblick.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">
            {siteConfig.name} ist nicht für eine einzelne Aufgabe gemacht, sondern für deinen Büroalltag: Anfragen, Kunden, Termine, Aufträge und Rechnungen hängen zusammen.
          </p>
          <p className="mt-5 max-w-[560px] font-light text-nacht-leise">Texte an deine Kunden bereitet {siteConfig.name} vor – senden tust du selbst.</p>
        </div>

        {/* Nachbau der App mit Beispieldaten – durch echte Screenshots ersetzen, sobald es welche gibt */}
        <figure data-rein="1">
          <div aria-hidden>
            <div className="flex justify-center [zoom:0.7] md:hidden">
              <Handy className="w-[264px]">
                <GeldBildschirm />
              </Handy>
            </div>
            <div className="mx-auto hidden max-w-2xl overflow-hidden rounded-[22px] ring-1 ring-nacht-linie-stark md:block xl:max-w-none">
              <Fenster aktiv="Mehr" pfad="kunden" schmal>
                <KundenInhalt />
              </Fenster>
            </div>
          </div>
          <figcaption className="mt-5 text-center text-[13px] text-nacht-still">Beispielansicht: Nachbau der App mit erfundenen Daten.</figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ---------- 6. FAQ ---------- */

function Fragen() {
  return (
    <section id="faq" className={cn(ABSCHNITT, "border-t border-nacht-linie")} aria-labelledby="faq-titel">
      <div className={cn(BREITE, "grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20")}>
        <div className="@container" data-rein>
          <Eyebrow nummer="05">FAQ</Eyebrow>
          <h2 id="faq-titel" className="nacht-h2" style={LANGES_WORT}>
            Fragen zur <span className="nacht-gold">Angebotssoftware.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-3" data-rein="1">
          {FRAGEN.map(({ frage, text, antwort }) => (
            <details key={frage} name="faq" className="angebot-frage px-5 py-[18px] sm:px-7 sm:py-[22px]">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-5 [&::-webkit-details-marker]:hidden">
                <h3 className="min-w-0 text-[17px] leading-snug font-normal tracking-[-0.02em] text-pretty sm:text-[21px] sm:text-balance">{frage}</h3>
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

/* ---------- 7. Abschluss ---------- */

function Abschluss() {
  return (
    <section className={cn(ABSCHNITT, "isolate overflow-hidden border-t border-nacht-linie")} aria-labelledby="abschluss-titel">
      {/* wandernder Messing-Schein (siehe SEITEN_CSS, Punkt 4) */}
      <div aria-hidden className="angebot-schein" />
      <div className={cn(BREITE, "grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]")}>
        <div className="@container" data-rein>
          <Eyebrow nummer="06">Loslegen</Eyebrow>
          <h2 id="abschluss-titel" className="nacht-h2" style={LANGES_WORT}>
            Organisiere deinen Büroalltag <span className="nacht-gold">einfacher mit {siteConfig.name}.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">
            Probier {siteConfig.name} in deinem eigenen Probe-Betrieb mit Beispieldaten aus – oder schau dir auf der Startseite an, wie von der Anfrage bis zur Rechnung alles zusammenspielt.
          </p>
          <NachtKnoepfe className="mt-[38px]" />
        </div>
        {/* Einziges Bild der Seite (ca. 42 KB, lädt erst beim Scrollen). Datei liegt unter assetPrefix; next/image würde den Pfad der App-Zone nicht kennen */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${ASSET_PREFIX}/brand/3d/nagelkopf.webp`}
          alt=""
          width={1200}
          height={1200}
          loading="lazy"
          decoding="async"
          data-rein="2"
          className="web-schweben mx-auto w-28 max-w-full drop-shadow-[0_40px_50px_rgb(0_0_0/0.7)] sm:w-60 lg:w-full lg:max-w-xs"
        />
      </div>
    </section>
  );
}
