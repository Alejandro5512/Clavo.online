import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Fenster, HeuteInhalt } from "@/components/website/app-fenster";
import { Handy, HeuteBildschirm } from "@/components/website/handy";
import { ABSCHNITT, Badge, BREITE, Eyebrow, NachtKnoepfe } from "@/components/website/nacht/nacht";
import { AUSPROBIEREN_LINK, BETA_MAIL_LINK } from "@/config/links";
import { ASSET_PREFIX, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * SEO-Landingpage „Gründungssoftware“ (18.12.2026, Design „Nacht“) – https://www.clavo.online/info/gruendungssoftware
 * Ziel: Wer gerade gründet oder sich selbstständig macht und „Gründungssoftware“ sucht, landet hier und geht weiter
 * zum Ausprobieren oder zur Startseite.
 * Aufbau: Hero · Herausforderungen → Lösung · Vorteile mit „Für wen?“ · FAQ · Abschluss.
 * Stand 28.12.2026 (im Probe-Betrieb nachgesehen): Die App macht einen Businessplan-Entwurf, rechnet einen Richtwert für den Preis pro
 * Stunde aus und bereitet die Angaben für Gewerbeanmeldung und Finanzamt vor. Anmelden tut der Nutzer selbst.
 * Nicht versprechen: Finanzierung, Buchhaltung, Rechts- oder Steuerberatung, dass jede Idee erlaubt ist.
 * Textregeln aus CLAUDE.md: „du“, keine Zahlen, keine Preise, keine Garantien, nie „klein“, Clavo sendet nie selbst.
 */

const ADRESSE = `${siteConfig.websiteUrl}/info/gruendungssoftware`;
const TITEL = "Gründungssoftware: Selbstständigkeit organisieren | Clavo";
const BESCHREIBUNG =
  "Gründungssoftware für alle, die sich selbstständig machen: Businessplan, Preis und Gewerbeanmeldung vorbereiten, Kunden und Rechnungen organisieren. Probier Clavo aus.";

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

/** Breite des längsten Worts („Gründungssoftware.“) in em – so schrumpft die Überschrift am Handy, statt überzulaufen */
const LANGES_WORT = { "--wort": 9.2 } as CSSProperties;

/* ---------- FAQ (steht genau so auf der Seite und in den strukturierten Daten) ---------- */

const LINK_HELL = "text-nacht-text underline decoration-nacht-messing underline-offset-[3px] hover:decoration-nacht-text";

const FRAGEN: { frage: string; text: string; antwort?: ReactNode }[] = [
  {
    frage: "Welche Software brauche ich für meine Unternehmensgründung?",
    text: "Am Anfang hilft eine Software, die dich vom ersten Plan bis zur ersten Rechnung begleitet. Clavo macht einen Entwurf für deinen Businessplan, rechnet einen Richtwert für deinen Preis aus und bereitet die Angaben für die Gewerbeanmeldung vor. Danach organisierst du damit Kunden, Termine, Aufträge und Rechnungen. Buchhaltung, Steuerberatung und Finanzierung gehören nicht zu Clavo.",
  },
  {
    frage: "Was ist eine Gründungssoftware?",
    text: "Eine Gründungssoftware ist ein Programm, das dir beim Start in die Selbstständigkeit hilft: erst beim Planen und Vorbereiten, danach bei allem, was jeden Tag anfällt. Kunden, Termine, Aufträge und Rechnungen stehen dann an einem Ort statt verteilt auf Zettel, Chats und Tabellen. Anmelden musst du dein Gewerbe selbst.",
  },
  {
    frage: "Welche Software eignet sich für Selbstständige?",
    text: "Eine Software für Selbstständige sollte ohne lange Einarbeitung auskommen und auch am Handy funktionieren – denn Büroarbeit passiert oft zwischen zwei Terminen. Clavo ist dafür gemacht: für Dienstleister genauso wie als Handwerkersoftware.",
    antwort: (
      <>
        Eine Software für Selbstständige sollte ohne lange Einarbeitung auskommen und auch am Handy funktionieren – denn Büroarbeit passiert oft zwischen zwei Terminen. {siteConfig.name} ist dafür gemacht: für
        Dienstleister genauso wie als{" "}
        {/* Infoseite im selben Projekt – darum <Link> */}
        <Link href="/info/handwerkersoftware" className={LINK_HELL}>
          Handwerkersoftware
        </Link>
        .
      </>
    ),
  },
  {
    frage: "Wie organisiere ich mein neu gegründetes Unternehmen?",
    text: "Gib allem von Anfang an einen festen Platz: Kunden in einer Liste, Termine an einer Stelle, Aufträge mit klarem Stand und Rechnungen mit dem Vermerk, ob sie bezahlt sind. Erledige kurze Aufgaben gleich – zum Beispiel einen Auftrag direkt nach dem Einsatz „fertig melden“. Mehr Tipps findest du bei der Büroorganisation.",
    antwort: (
      <>
        Gib allem von Anfang an einen festen Platz: Kunden in einer Liste, Termine an einer Stelle, Aufträge mit klarem Stand und Rechnungen mit dem Vermerk, ob sie bezahlt sind. Erledige
        kurze Aufgaben gleich – zum Beispiel einen Auftrag direkt nach dem Einsatz „fertig melden“. Mehr Tipps findest du bei der{" "}
        <Link href="/info/bueroorganisation" className={LINK_HELL}>
          Büroorganisation
        </Link>
        .
      </>
    ),
  },
  {
    frage: "Welche Verwaltungssoftware eignet sich für Gründer?",
    text: "Eine, die dich am Anfang nicht mit Funktionen überfordert und trotzdem mitwächst. Wichtig ist, dass Kunden, Termine, Aufträge und Rechnungen zusammenhängen – so findest du alles zu einem Auftrag an einer Stelle. Genau so ist Clavo aufgebaut.",
  },
  {
    frage: "Kann ich Clavo direkt nach meiner Gründung nutzen?",
    text: "Clavo läuft im Browser, du musst nichts installieren. Ausprobieren kannst du es sofort: Über „Clavo jetzt ausprobieren“ bekommst du einen Probe-Betrieb mit Beispieldaten – ohne Anmeldung und ohne E-Mail, nach 24 Stunden wird alles gelöscht. Für deinen echten Betrieb fragst du per E-Mail einen Beta-Platz an.",
    antwort: (
      <>
        {siteConfig.name} läuft im Browser, du musst nichts installieren. Ausprobieren kannst du es sofort: Über{" "}
        <a href={AUSPROBIEREN_LINK} className={LINK_HELL}>
          „Clavo jetzt ausprobieren“
        </a>{" "}
        bekommst du einen Probe-Betrieb mit Beispieldaten – ohne Anmeldung und ohne E-Mail, nach 24 Stunden wird alles gelöscht. Für deinen echten Betrieb{" "}
        <a href={BETA_MAIL_LINK} className={LINK_HELL}>
          fragst du per E-Mail einen Beta-Platz an
        </a>
        .
      </>
    ),
  },
  {
    frage: "Warum ist eine digitale Büroorganisation von Anfang an sinnvoll?",
    text: "Am Anfang ist der beste Moment, Ordnung aufzubauen – noch bevor sich Zettel und Tabellen stapeln. Kommen später mehr Kunden und Aufträge dazu, musst du nichts zusammensuchen oder umziehen: Alles liegt schon an einem Ort, und deine Abläufe stehen.",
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

export default function GruendungssoftwareSeite() {
  return (
    <div data-seite-gruendungssoftware>
      {/* Strukturierte Daten für Google: nur die FAQ, die unten auf der Seite steht. Kein ausführbares Skript. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_DATEN).replace(/</g, "\\u003c") }} />
      {/* Eigene Effekte dieser Seite – reines CSS, nur Farben aus dem Design „Nacht“ */}
      <style href="gruendungssoftware-effekte" precedence="default">
        {SEITEN_CSS}
      </style>
      <Hero />
      <ProblemLoesung />
      <Vorteile />
      <Fragen />
      <Abschluss />
    </div>
  );
}

/* ---------- Effekte (reines CSS) ---------- */

/**
 * Dieselben Effekte wie auf /info/handwerkersoftware und /info/bueroorganisation, selbst nachgebaut in reinem CSS –
 * keine Bild- oder Videodatei, kein Paket, keine fremde Schrift, nur Farben aus dem Design „Nacht“.
 * Bewegung nur zeitbasiert (nie ans Scrollen gekoppelt); bei „Bewegung reduzieren“ steht alles still.
 *
 * 1. Messing-Bogen hinter der Überschrift, mit Lichtfunke alle 9 Sekunden.
 * 2. Leuchtrand um die Karte „So hilft dir Clavo“, Punkte erscheinen nacheinander.
 * 3. Lichtkante an den FAQ-Fragen (und an den Vorteils-Kacheln).
 * 4. Wandernder Messing-Schein im Abschluss – nur mit Maus (Computer); am Handy steht er still.
 * 5. Glanz, der alle 10 Sekunden über „mit der Gründungssoftware Clavo.“ streicht. */
const SEITEN_CSS = `
/* App-Nachbau im Hero: Fenster und Handy einzeln leicht geneigt; nur das Teil unter der Maus richtet sich gerade
   und hebt sich etwas an (nur mit Maus – am Handy gibt es kein Überfahren) */
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .gruender-neigung {
    transform: perspective(1400px) rotateY(-9deg) rotateX(4deg);
    transform-origin: 50% 50%;
    transition: transform 0.9s var(--nacht-weich);
  }
  .gruender-neigung-handy {
    transform: perspective(1000px) rotateY(-14deg) rotateX(5deg);
    transform-origin: 100% 100%;
  }
  .gruender-neigung:hover {
    transform: perspective(1400px) rotateY(0deg) rotateX(0deg) translateY(-6px);
  }
}

/* 1. Messing-Bogen */
.gruender-bogen-rahmen {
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
.gruender-bogen {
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
  .gruender-bogen {
    animation:
      gruender-bogen-auf 1.6s var(--nacht-weich) both,
      gruender-bogen-atmen 8s ease-in-out 1.6s infinite;
  }
}
@keyframes gruender-bogen-auf {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(36px);
  }
}
@keyframes gruender-bogen-atmen {
  50% {
    opacity: 0.7;
  }
}
/* Lichtfunke: ein heller Punkt läuft alle paar Sekunden über den Bogen (Drehung = günstig, auch am Handy) */
.gruender-funke {
  position: absolute;
  inset: -1.5px;
  border-radius: 50%;
  filter: drop-shadow(0 0 3px var(--color-nacht-text)) drop-shadow(0 0 14px var(--color-nacht-messing));
  opacity: 0;
}
.gruender-funke::before {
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
  .gruender-funke {
    will-change: transform, opacity;
    animation: gruender-funke 9s ease-in-out 2.2s infinite;
  }
}
@keyframes gruender-funke {
  0% { transform: rotate(-42deg); opacity: 0; }
  6% { opacity: 1; }
  34% { opacity: 1; }
  40%, 100% { transform: rotate(42deg); opacity: 0; }
}

/* Glanz, der alle paar Sekunden über „mit der Gründungssoftware Clavo.“ streicht */
@media (prefers-reduced-motion: no-preference) {
  .nacht-gold.gruender-schimmer {
    background-image:
      linear-gradient(100deg, transparent 42%, rgb(255 250 238 / 0.85) 50%, transparent 58%),
      var(--nacht-verlauf);
    background-size: 250% 100%, 100% 100%;
    background-repeat: no-repeat;
    background-position: 130% 0, 0 0;
    animation: gruender-schimmer 10s ease-in-out 1.8s infinite;
  }
}
@keyframes gruender-schimmer {
  0% { background-position: 130% 0, 0 0; }
  22%, 100% { background-position: -30% 0, 0 0; }
}

/* Listenpunkte der Karte: Einblenden steuert data-rein-punkt (globals.css + nacht-bewegung.tsx) – für alle Infoseiten gleich */

/* 2. Leuchtrand um die Karte */
.gruender-glanz {
  position: absolute;
  inset: 8% 6%;
  z-index: -1;
  border-radius: 40px;
  background: linear-gradient(137deg, var(--color-nacht-messing-hell), var(--color-nacht-messing-tief) 55%, transparent);
  filter: blur(48px);
  opacity: 0.28;
  pointer-events: none;
}
.nacht-karte.gruender-glanzkarte {
  border: 1.5px solid transparent;
  background:
    radial-gradient(60% 50% at 100% 0%, rgb(160 124 62 / 0.16), transparent 70%) padding-box,
    linear-gradient(180deg, rgb(255 255 255 / 0.035), rgb(255 255 255 / 0.012)) padding-box,
    linear-gradient(#0b0907, #0b0907) padding-box,
    linear-gradient(137deg, var(--color-nacht-messing-hell), rgb(201 164 92 / 0.35) 45%, rgb(244 239 231 / 0.08)) border-box;
}

/* 3. Lichtkante an den FAQ-Fragen */
.gruender-frage {
  position: relative;
  border-radius: 20px;
  background: rgb(255 255 255 / 0.02);
  transition: background-color 0.3s;
}
.gruender-frage::before {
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
.gruender-frage[open] {
  background: rgb(255 255 255 / 0.035);
}
.gruender-frage[open]::before {
  opacity: 1;
}
@media (hover: hover) {
  .gruender-frage:hover::before {
    opacity: 1;
  }
}

/* 4. Wandernder Messing-Schein im Abschluss */
@property --gruender-x1 { syntax: "<percentage>"; inherits: false; initial-value: 72%; }
@property --gruender-y1 { syntax: "<percentage>"; inherits: false; initial-value: 40%; }
@property --gruender-x2 { syntax: "<percentage>"; inherits: false; initial-value: 30%; }
@property --gruender-y2 { syntax: "<percentage>"; inherits: false; initial-value: 70%; }
@property --gruender-x3 { syntax: "<percentage>"; inherits: false; initial-value: 88%; }
@property --gruender-y3 { syntax: "<percentage>"; inherits: false; initial-value: 80%; }
.gruender-schein {
  position: absolute;
  inset: 0;
  z-index: -10;
  pointer-events: none;
  background-image:
    radial-gradient(circle at var(--gruender-x1) var(--gruender-y1), rgb(201 164 92 / 0.2), transparent 34%),
    radial-gradient(circle at var(--gruender-x2) var(--gruender-y2), rgb(227 203 150 / 0.08), transparent 30%),
    radial-gradient(circle at var(--gruender-x3) var(--gruender-y3), rgb(138 104 49 / 0.22), transparent 36%);
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .gruender-schein {
    animation:
      gruender-fleck1 26s ease-in-out infinite,
      gruender-fleck2 31s ease-in-out infinite,
      gruender-fleck3 37s ease-in-out infinite;
  }
}
@keyframes gruender-fleck1 {
  0%, 100% { --gruender-x1: 72%; --gruender-y1: 40%; }
  33% { --gruender-x1: 58%; --gruender-y1: 62%; }
  66% { --gruender-x1: 84%; --gruender-y1: 28%; }
}
@keyframes gruender-fleck2 {
  0%, 100% { --gruender-x2: 30%; --gruender-y2: 70%; }
  50% { --gruender-x2: 46%; --gruender-y2: 35%; }
}
@keyframes gruender-fleck3 {
  0%, 100% { --gruender-x3: 88%; --gruender-y3: 80%; }
  40% { --gruender-x3: 66%; --gruender-y3: 88%; }
  75% { --gruender-x3: 94%; --gruender-y3: 55%; }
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
          <div aria-hidden className="gruender-bogen-rahmen">
            <div className="gruender-bogen">
              <div className="gruender-funke" />
            </div>
          </div>
          <Badge className="nacht-auftritt mb-[30px]">Gründungssoftware</Badge>
          <h1 id="hero-titel" className="nacht-h1 nacht-auftritt" style={{ animationDelay: "100ms", "--wort": 8.8 } as CSSProperties}>
            Starte organisiert in deine Selbstständigkeit&nbsp;– <span className="nacht-gold gruender-schimmer">mit der Gründungssoftware {siteConfig.name}.</span>
          </h1>
          <p className="nacht-lede nacht-auftritt mt-[26px] max-w-[540px]" style={{ animationDelay: "220ms" }}>
            {siteConfig.name} ist die Gründungssoftware, die dich vom ersten Plan bis zur ersten Rechnung begleitet: Businessplan, Preis und Gewerbeanmeldung vorbereiten, dann Kunden, Termine und Rechnungen organisieren – am Handy
            und am Computer.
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
              <div className="gruender-neigung mr-16 overflow-hidden rounded-[22px] ring-1 ring-nacht-linie-stark xl:mr-10">
                <Fenster aktiv="Heute" pfad="heute" schmal>
                  <HeuteInhalt />
                </Fenster>
              </div>
              <div className="gruender-neigung gruender-neigung-handy absolute right-0 bottom-0 z-10 xl:right-[-1.5rem]">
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

/* ---------- 2. Herausforderungen → Lösung ---------- */

const PROBLEME = [
  "Einen Plan aufschreiben und einen Preis finden",
  "Klären, was du anmelden musst",
  "Rechnungen schreiben und wissen, was noch offen ist",
  "Termine und Aufgaben koordinieren",
  "Für jede Verwaltungsaufgabe ein anderes Programm",
  "Von Anfang an eine gute Struktur aufbauen",
] as const;

/** Nur Funktionen, die es in der App wirklich gibt */
const LOESUNG = [
  "Businessplan: Clavo macht einen ersten Entwurf aus deinen Angaben",
  "Preis pro Stunde: ein Richtwert mit zweimal Tippen",
  "Gewerbeanmeldung: Angaben vorbereitet, anmelden tust du selbst",
  "Anfragen über deinen Anfrage-Link oder QR-Code an einer Stelle",
  "Termine mit Zusage deines Kunden statt langem Hin und Her",
  "Rechnung als PDF direkt aus dem Auftrag, „Bezahlt“ mit einem Tipp",
] as const;

function ProblemLoesung() {
  return (
    <section className={ABSCHNITT} aria-labelledby="loesung-titel">
      <div className={cn(BREITE, "grid gap-14 xl:grid-cols-[1.1fr_0.9fr] xl:items-center xl:gap-16")}>
        <div className="@container" data-rein>
          <Eyebrow nummer="01">Unternehmensgründung</Eyebrow>
          <h2 id="loesung-titel" className="nacht-h2" style={LANGES_WORT}>
            Gründen heißt: <span className="nacht-gold">vieles auf einmal.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">Wer sich selbstständig macht, kennt das:</p>
          <ul className="mt-4 flex flex-col gap-2.5 font-light text-nacht-leise">
            {PROBLEME.map((p) => (
              <li key={p} className="flex gap-3">
                <span aria-hidden className="mt-[0.8em] h-px w-3 shrink-0 bg-nacht-linie-stark" />
                <span className="min-w-0">{p}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[560px] font-light text-nacht-leise">
            {siteConfig.name} führt dich Schritt für Schritt: erst planen, dann vorbereiten, dann loslegen. Entscheiden und anmelden tust du selbst. Manche Tätigkeiten brauchen eine Erlaubnis – im Zweifel hilft dein Gewerbeamt. {siteConfig.name} ersetzt keine Rechts- oder Steuerberatung.
          </p>
        </div>

        <div className="relative isolate" data-rein="1">
          <div aria-hidden className="gruender-glanz" />
          <div className="nacht-karte gruender-glanzkarte p-7 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="nacht-mono">So hilft dir {siteConfig.name}</p>
              <span className="nacht-pille whitespace-nowrap">Von Anfang an</span>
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

/* ---------- 3. Vorteile + „Für wen?“ ---------- */

const VORTEILE = [
  { titel: "Struktur von Anfang an", text: "Erst Plan, Preis und Anmeldung vorbereiten, dann Kunden, Aufträge und Rechnungen an einem festen Platz." },
  { titel: "Weniger Programme", text: "Eine Software für die tägliche Verwaltung statt vieler einzelner Lösungen." },
  { titel: "Kunden und Aufträge im Blick", text: "Du siehst, was ansteht, was fertig ist und welche Rechnung noch offen ist." },
  { titel: "Büroarbeit einfacher", text: "Kurze Schritte und große Knöpfe – auch am Handy zwischen zwei Terminen." },
  { titel: "Für den Start allein", text: "Du fängst allein an? Clavo zeigt dir jeden Tag den nächsten Schritt." },
  { titel: "Weniger Zeit für Verwaltung", text: "Weniger Suchen und Wechseln zwischen Programmen – mehr Zeit für deine Kunden." },
] as const;

const ZIELGRUPPEN = [
  "Gründer und Neugründer",
  "Alle, die sich selbstständig machen",
  "Neue Dienstleistungsunternehmen",
  "Handwerksgründer",
  "Alle, die allein anfangen",
] as const;

function Vorteile() {
  return (
    <section className={cn(ABSCHNITT, "border-t border-nacht-linie")} aria-labelledby="vorteile-titel">
      <div className={BREITE}>
        <div className="@container max-w-[760px]" data-rein>
          <Eyebrow nummer="02">Software für Existenzgründer</Eyebrow>
          <h2 id="vorteile-titel" className="nacht-h2" style={LANGES_WORT}>
            Software für Gründer: <span className="nacht-gold">gut aufgestellt ab dem ersten Kunden.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">
            Als Verwaltungssoftware und Bürosoftware für Gründer bündelt {siteConfig.name} deine tägliche Büroarbeit an einem Ort. Das sind die Vorteile einer Gründungssoftware, die
            von Anfang an mitläuft:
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
            <li key={titel} data-rein={String(i % 3)} className="gruender-frage p-6 sm:p-7">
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

/* ---------- 4. FAQ ---------- */

function Fragen() {
  return (
    <section id="faq" className={cn(ABSCHNITT, "border-t border-nacht-linie")} aria-labelledby="faq-titel">
      <div className={cn(BREITE, "grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20")}>
        <div className="@container" data-rein>
          <Eyebrow nummer="03">FAQ</Eyebrow>
          <h2 id="faq-titel" className="nacht-h2" style={LANGES_WORT}>
            Fragen zur <span className="nacht-gold">Gründungssoftware.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-3" data-rein="1">
          {FRAGEN.map(({ frage, text, antwort }) => (
            <details key={frage} name="faq" className="gruender-frage px-5 py-[18px] sm:px-7 sm:py-[22px]">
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

/* ---------- 5. Abschluss ---------- */

function Abschluss() {
  return (
    <section className={cn(ABSCHNITT, "isolate overflow-hidden border-t border-nacht-linie")} aria-labelledby="abschluss-titel">
      {/* wandernder Messing-Schein (siehe SEITEN_CSS, Punkt 4) */}
      <div aria-hidden className="gruender-schein" />
      <div className={cn(BREITE, "grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]")}>
        <div className="@container" data-rein>
          <Eyebrow nummer="04">Loslegen</Eyebrow>
          <h2 id="abschluss-titel" className="nacht-h2" style={LANGES_WORT}>
            Dein Unternehmen. Deine Organisation. <span className="nacht-gold">Dein Start mit {siteConfig.name}.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">
            Probier die Gründungssoftware {siteConfig.name} in deinem eigenen Probe-Betrieb mit Beispieldaten aus – oder schau dir auf der Startseite an, wie alles zusammenspielt.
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
