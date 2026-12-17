import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Fenster, HeuteInhalt } from "@/components/website/app-fenster";
import { Handy, HeuteBildschirm } from "@/components/website/handy";
import { ABSCHNITT, Badge, BREITE, Eyebrow, NachtKnoepfe } from "@/components/website/nacht/nacht";
import { AUSPROBIEREN_LINK } from "@/config/links";
import { ASSET_PREFIX, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * SEO-Landingpage „Büroorganisation“ (15.12.2026, Design „Nacht“ 17.12.2026) – https://www.clavo.online/info/bueroorganisation
 * Ziel: Wer bei Google „Büroorganisation“ sucht, landet hier und geht weiter zum Ausprobieren oder zur Startseite.
 * Bewusst kurz: Hero · Probleme → Lösung (mit „Für wen?“) · FAQ · Abschluss.
 * Abgrenzung: allgemeiner als /info/handwerkersoftware – Clavo als zentrale Anlaufstelle für die tägliche Verwaltung.
 * App-Ansichten sind Nachbauten (Code, keine Bilddateien) mit erfundenen, als „Beispiel“ markierten Daten.
 * Textregeln aus CLAUDE.md: „du“, keine Zahlen, keine Preise, keine Garantien, nie „klein“, Clavo sendet nie selbst.
 */

const ADRESSE = `${siteConfig.websiteUrl}/info/bueroorganisation`;
const TITEL = "Büroorganisation für Selbstständige & Betriebe | Clavo";
const BESCHREIBUNG =
  "Digitale Büroorganisation für Selbstständige und Dienstleister: Anfragen, Kunden, Termine und Rechnungen an einem Ort. Probier Clavo aus.";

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

/** Breite des längsten Worts („Büroorganisation.“) in em – so schrumpft die Überschrift am Handy, statt überzulaufen */
const LANGES_WORT = { "--wort": 8.6 } as CSSProperties;

/* ---------- FAQ (steht genau so auf der Seite und in den strukturierten Daten) ---------- */

const LINK_HELL = "text-nacht-text underline decoration-nacht-messing underline-offset-[3px] hover:decoration-nacht-text";

const FRAGEN: { frage: string; text: string; antwort?: ReactNode }[] = [
  {
    frage: "Was versteht man unter digitaler Büroorganisation?",
    text: "Digitale Büroorganisation heißt: Deine Büroarbeit läuft nicht mehr über Zettel, lose Listen und viele einzelne Programme, sondern über eine Software. Anfragen, Kunden, Termine und Rechnungen liegen an einem Ort – und du findest sie am Handy genauso wie am Computer.",
  },
  {
    frage: "Welche Software eignet sich für die Büroorganisation?",
    text: "Eine, die zu deinem Alltag passt und ohne lange Einarbeitung auskommt. Für Selbstständige und Dienstleister ist wichtig, dass Anfragen, Kunden, Termine und Rechnungen zusammenhängen. Clavo ist dafür gemacht – für Dienstleister genauso wie als Handwerkersoftware.",
    antwort: (
      <>
        Eine, die zu deinem Alltag passt und ohne lange Einarbeitung auskommt. Für Selbstständige und Dienstleister ist wichtig, dass Anfragen, Kunden, Termine und Rechnungen zusammenhängen.{" "}
        {siteConfig.name} ist dafür gemacht – für Dienstleister genauso wie als{" "}
        {/* Infoseite im selben Projekt – darum <Link> */}
        <Link href="/info/handwerkersoftware" className={LINK_HELL}>
          Handwerkersoftware
        </Link>
        .
      </>
    ),
  },
  {
    frage: "Wie kann ich meine Büroarbeit effizienter organisieren?",
    text: "Sammle alles, was zusammengehört, an einer Stelle und erledige kurze Aufgaben gleich – zum Beispiel einen Auftrag direkt nach dem Einsatz „fertig melden“. In Clavo machst du daraus sofort die Rechnung als PDF und markierst sie später als „Bezahlt“. So bleibt weniger für den Feierabend liegen.",
  },
  {
    frage: "Welche Vorteile bietet eine All-in-One-Software?",
    text: "Du wechselst nicht ständig zwischen mehreren Programmen und suchst Informationen nicht an verschiedenen Stellen zusammen. Kunde, Termin, Auftrag und Rechnung hängen zusammen, darum behältst du leichter den Überblick. Die Zeit, die du dabei sparst, bleibt für deine Kunden.",
  },
  {
    frage: "Ist Clavo für Selbstständige und Betriebe mit wenigen Mitarbeitern geeignet?",
    text: "Ja. Clavo ist als Bürosoftware für Selbstständige, Gründer und Betriebe mit wenigen Mitarbeitern gedacht – mit kurzen Schritten und großen Knöpfen, auch am Handy. Wie sich das anfühlt, siehst du über „Clavo jetzt ausprobieren“ in einem Probe-Betrieb mit Beispieldaten.",
    antwort: (
      <>
        Ja. {siteConfig.name} ist als Bürosoftware für Selbstständige, Gründer und Betriebe mit wenigen Mitarbeitern gedacht – mit kurzen Schritten und großen Knöpfen, auch am Handy. Wie
        sich das anfühlt, siehst du über{" "}
        <a href={AUSPROBIEREN_LINK} className={LINK_HELL}>
          „Clavo jetzt ausprobieren“
        </a>{" "}
        in einem Probe-Betrieb mit Beispieldaten.
      </>
    ),
  },
  {
    frage: "Kann ich mit Clavo verschiedene Büroaufgaben zentral verwalten?",
    text: "Ja – die tägliche Büroverwaltung rund um deine Aufträge: Anfragen, Kunden, Termine mit Zusage, Aufträge und Rechnungen als PDF. Buchhaltung, Steuer und Lohn gehören nicht dazu; die erledigst du weiter wie bisher.",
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

export default function BueroorganisationSeite() {
  return (
    <div data-seite-bueroorganisation>
      {/* Strukturierte Daten für Google: nur die FAQ, die unten auf der Seite steht. Kein ausführbares Skript. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_DATEN).replace(/</g, "\\u003c") }} />
      {/* Eigene Effekte dieser Seite – reines CSS, nur Farben aus dem Design „Nacht“ */}
      <style href="bueroorganisation-effekte" precedence="default">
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
 * Steht hier statt in einer CSS-Datei, weil das Projekt keine CSS-Module nutzt (eigene CSS-Regel in next.config.ts).
 *
 * 1. Messing-Bogen hinter der Überschrift (Idee „Eclipse Ring“): großer, leerer Kreis, nur die Oberkante leuchtet.
 * 2. Leuchtrand um die Karte „So hilft dir Clavo“ (Idee „Glowcard“): Messing-Verlauf als Rand, weicher Schein dahinter.
 * 3. Lichtkante an den FAQ-Fragen (Idee „Glassribbon“): hauchdünner Rand, leuchtet oben und unten, verschwindet zur Mitte.
 * 4. Wandernder Messing-Schein im Abschluss (Idee „Borderless“): drei weiche Lichtflecken ziehen langsam umher –
 *    nur mit Maus (Computer); am Handy steht der Schein still, das spart Akku.
 * 5. Lichtfunke, der alle 9 Sekunden über den Messing-Bogen läuft.
 * 6. Glanz, der alle 10 Sekunden über „Mehr Zeit für dein Geschäft.“ streicht.
 * 7. Die Punkte in „So hilft dir Clavo“ erscheinen nacheinander – jeder, sobald er selbst ins Bild kommt. */
const SEITEN_CSS = `
/* App-Nachbau im Hero: Fenster und Handy einzeln leicht geneigt; nur das Teil unter der Maus richtet sich gerade
   und hebt sich etwas an (nur mit Maus – am Handy gibt es kein Überfahren) */
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .buero-neigung {
    transform: perspective(1400px) rotateY(-9deg) rotateX(4deg);
    transform-origin: 50% 50%;
    transition: transform 0.9s var(--nacht-weich);
  }
  .buero-neigung-handy {
    transform: perspective(1000px) rotateY(-14deg) rotateX(5deg);
    transform-origin: 100% 100%;
  }
  .buero-neigung:hover {
    transform: perspective(1400px) rotateY(0deg) rotateX(0deg) translateY(-6px);
  }
}

/* 1. Messing-Bogen */
.buero-bogen-rahmen {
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
.buero-bogen {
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
  .buero-bogen {
    animation:
      buero-bogen-auf 1.6s var(--nacht-weich) both,
      buero-bogen-atmen 8s ease-in-out 1.6s infinite;
  }
}
@keyframes buero-bogen-auf {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(36px);
  }
}
@keyframes buero-bogen-atmen {
  50% {
    opacity: 0.7;
  }
}
/* Lichtfunke: ein heller Punkt läuft alle paar Sekunden über den Bogen (Drehung = günstig, auch am Handy) */
.buero-funke {
  position: absolute;
  inset: -1.5px;
  border-radius: 50%;
  filter: drop-shadow(0 0 3px var(--color-nacht-text)) drop-shadow(0 0 14px var(--color-nacht-messing));
  opacity: 0;
}
.buero-funke::before {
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
  .buero-funke {
    will-change: transform, opacity;
    animation: buero-funke 9s ease-in-out 2.2s infinite;
  }
}
@keyframes buero-funke {
  0% { transform: rotate(-42deg); opacity: 0; }
  6% { opacity: 1; }
  34% { opacity: 1; }
  40%, 100% { transform: rotate(42deg); opacity: 0; }
}

/* Glanz, der alle paar Sekunden über „Mehr Zeit für dein Geschäft.“ streicht */
@media (prefers-reduced-motion: no-preference) {
  .nacht-gold.buero-schimmer {
    background-image:
      linear-gradient(100deg, transparent 42%, rgb(255 250 238 / 0.85) 50%, transparent 58%),
      var(--nacht-verlauf);
    background-size: 250% 100%, 100% 100%;
    background-repeat: no-repeat;
    background-position: 130% 0, 0 0;
    animation: buero-schimmer 10s ease-in-out 1.8s infinite;
  }
}
@keyframes buero-schimmer {
  0% { background-position: 130% 0, 0 0; }
  22%, 100% { background-position: -30% 0, 0 0; }
}

/* Lösungs-Punkte: jeder Punkt hat ein eigenes data-rein und blendet erst ein, wenn ER ins Bild kommt.
   Am Computer kommen alle gleichzeitig ins Bild → sie erscheinen nacheinander (Staffel über --punkt);
   am Handy erscheint jeder Punkt beim Hinscrollen, statt unsichtbar unterhalb des Bildschirms abzulaufen. */
@media (prefers-reduced-motion: no-preference) {
  [data-nacht][data-bereit] .buero-glanzkarte .nacht-liste > li[data-rein] {
    transition:
      opacity 0.7s var(--nacht-weich),
      transform 0.7s var(--nacht-weich);
    transition-delay: calc(250ms + var(--punkt, 0) * 90ms);
  }
  [data-nacht][data-bereit] .buero-glanzkarte .nacht-liste > li[data-rein]:not([data-sichtbar]) {
    opacity: 0;
    transform: translateX(-12px);
  }
}

/* 2. Leuchtrand um die Karte */
.buero-glanz {
  position: absolute;
  inset: 8% 6%;
  z-index: -1;
  border-radius: 40px;
  background: linear-gradient(137deg, var(--color-nacht-messing-hell), var(--color-nacht-messing-tief) 55%, transparent);
  filter: blur(48px);
  opacity: 0.28;
  pointer-events: none;
}
.nacht-karte.buero-glanzkarte {
  border: 1.5px solid transparent;
  background:
    radial-gradient(60% 50% at 100% 0%, rgb(160 124 62 / 0.16), transparent 70%) padding-box,
    linear-gradient(180deg, rgb(255 255 255 / 0.035), rgb(255 255 255 / 0.012)) padding-box,
    linear-gradient(#0b0907, #0b0907) padding-box,
    linear-gradient(137deg, var(--color-nacht-messing-hell), rgb(201 164 92 / 0.35) 45%, rgb(244 239 231 / 0.08)) border-box;
}

/* 3. Lichtkante an den FAQ-Fragen */
.buero-frage {
  position: relative;
  border-radius: 20px;
  background: rgb(255 255 255 / 0.02);
  transition: background-color 0.3s;
}
.buero-frage::before {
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
.buero-frage[open] {
  background: rgb(255 255 255 / 0.035);
}
.buero-frage[open]::before {
  opacity: 1;
}
@media (hover: hover) {
  .buero-frage:hover::before {
    opacity: 1;
  }
}

/* 4. Wandernder Messing-Schein im Abschluss */
@property --buero-x1 { syntax: "<percentage>"; inherits: false; initial-value: 72%; }
@property --buero-y1 { syntax: "<percentage>"; inherits: false; initial-value: 40%; }
@property --buero-x2 { syntax: "<percentage>"; inherits: false; initial-value: 30%; }
@property --buero-y2 { syntax: "<percentage>"; inherits: false; initial-value: 70%; }
@property --buero-x3 { syntax: "<percentage>"; inherits: false; initial-value: 88%; }
@property --buero-y3 { syntax: "<percentage>"; inherits: false; initial-value: 80%; }
.buero-schein {
  position: absolute;
  inset: 0;
  z-index: -10;
  pointer-events: none;
  background-image:
    radial-gradient(circle at var(--buero-x1) var(--buero-y1), rgb(201 164 92 / 0.2), transparent 34%),
    radial-gradient(circle at var(--buero-x2) var(--buero-y2), rgb(227 203 150 / 0.08), transparent 30%),
    radial-gradient(circle at var(--buero-x3) var(--buero-y3), rgb(138 104 49 / 0.22), transparent 36%);
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .buero-schein {
    animation:
      buero-fleck1 26s ease-in-out infinite,
      buero-fleck2 31s ease-in-out infinite,
      buero-fleck3 37s ease-in-out infinite;
  }
}
@keyframes buero-fleck1 {
  0%, 100% { --buero-x1: 72%; --buero-y1: 40%; }
  33% { --buero-x1: 58%; --buero-y1: 62%; }
  66% { --buero-x1: 84%; --buero-y1: 28%; }
}
@keyframes buero-fleck2 {
  0%, 100% { --buero-x2: 30%; --buero-y2: 70%; }
  50% { --buero-x2: 46%; --buero-y2: 35%; }
}
@keyframes buero-fleck3 {
  0%, 100% { --buero-x3: 88%; --buero-y3: 80%; }
  40% { --buero-x3: 66%; --buero-y3: 88%; }
  75% { --buero-x3: 94%; --buero-y3: 55%; }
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
          <div aria-hidden className="buero-bogen-rahmen">
            <div className="buero-bogen">
              <div className="buero-funke" />
            </div>
          </div>
          <Badge className="nacht-auftritt mb-[30px]">Büroorganisation</Badge>
          <h1 id="hero-titel" className="nacht-h1 nacht-auftritt" style={{ animationDelay: "100ms", ...LANGES_WORT }}>
            Bessere Büroorganisation. Weniger Aufwand. <span className="nacht-gold buero-schimmer">Mehr Zeit für dein Geschäft.</span>
          </h1>
          <p className="nacht-lede nacht-auftritt mt-[26px] max-w-[520px]" style={{ animationDelay: "220ms" }}>
            {siteConfig.name} bringt Anfragen, Kunden, Termine und Rechnungen an einem Ort zusammen. Ein Programm für deine tägliche Verwaltung – am Handy und am Computer.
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
            {/* zoom verkleinert das ganze Beispiel-Handy samt Schrift gleichmäßig – so muss man am Handy nicht weit scrollen */}
            <div className="flex justify-center [zoom:0.7] md:hidden">
              <Handy dunkel className="w-[220px]!">
                <HeuteBildschirm />
              </Handy>
            </div>
            {/* Tablet und Computer: App-Fenster, davor das Handy */}
            <div className="relative mx-auto hidden max-w-2xl pb-10 md:block xl:max-w-none">
              <div className="buero-neigung mr-16 overflow-hidden rounded-[22px] ring-1 ring-nacht-linie-stark xl:mr-10">
                <Fenster aktiv="Heute" pfad="heute" schmal>
                  <HeuteInhalt />
                </Fenster>
              </div>
              <div className="buero-neigung buero-neigung-handy absolute right-0 bottom-0 z-10 xl:right-[-1.5rem]">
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

/* ---------- 2. Probleme → Lösung (Vorteile stehen mit in der Liste) ---------- */

const PROBLEME = [
  "Zu viele Programme für eine einzige Aufgabe",
  "Infos verteilt auf Zettel, Chats und Tabellen",
  "Kunden und Aufträge schwer zu überblicken",
  "Termine werden unübersichtlich",
  "Zu viel Zeit geht für Verwaltung drauf",
] as const;

/** Nur Funktionen, die es in der App wirklich gibt */
const LOESUNG = [
  "Anfragen kommen über deinen Anfrage-Link oder QR-Code an einer Stelle an",
  "Alle Kunden in einer Kundenliste – mehr Übersicht",
  "Termine mit Zusage deines Kunden statt langem Hin und Her",
  "Aufträge „fertig melden“ und daraus die Rechnung als PDF machen",
  "Rechnungen als „Bezahlt“ markieren – du siehst, was noch offen ist",
  "Ein Programm statt vieler: weniger Wechsel, mehr Zeit für deine Kunden",
  "Läuft im Browser und am Handy",
] as const;

const ZIELGRUPPEN = ["Selbstständige und Freelancer", "Handwerksbetriebe", "Reinigungsfirmen", "Dienstleister"] as const;

function ProblemLoesung() {
  return (
    <section className={ABSCHNITT} aria-labelledby="loesung-titel">
      <div className={cn(BREITE, "grid gap-14 xl:grid-cols-[1.1fr_0.9fr] xl:items-center xl:gap-16")}>
        <div className="@container" data-rein>
          <Eyebrow nummer="01">Büroarbeit organisieren</Eyebrow>
          <h2 id="loesung-titel" className="nacht-h2" style={LANGES_WORT}>
            Digitale Büroorganisation <span className="nacht-gold">statt Zettelwirtschaft.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">Kennst du das?</p>
          <ul className="mt-4 flex flex-col gap-2.5 font-light text-nacht-leise">
            {PROBLEME.map((p) => (
              <li key={p} className="flex gap-3">
                <span aria-hidden className="mt-[0.8em] h-px w-3 shrink-0 bg-nacht-linie-stark" />
                <span className="min-w-0">{p}</span>
              </li>
            ))}
          </ul>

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

        <div className="relative isolate" data-rein="1">
          <div aria-hidden className="buero-glanz" />
          <div className="nacht-karte buero-glanzkarte p-7 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="nacht-mono">So hilft dir {siteConfig.name}</p>
              <span className="nacht-pille whitespace-nowrap">Alles an einem Ort</span>
            </div>
            <ul className="nacht-liste mt-8 flex flex-col gap-3.5 text-[15px] text-nacht-text/90 sm:text-base">
              {LOESUNG.map((p, i) => (
                <li key={p} data-rein="" style={{ "--punkt": i } as CSSProperties}>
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

/* ---------- 3. FAQ ---------- */

function Fragen() {
  return (
    <section id="faq" className={cn(ABSCHNITT, "border-t border-nacht-linie")} aria-labelledby="faq-titel">
      <div className={cn(BREITE, "grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20")}>
        <div className="@container" data-rein>
          <Eyebrow nummer="02">FAQ</Eyebrow>
          <h2 id="faq-titel" className="nacht-h2" style={LANGES_WORT}>
            Fragen zur <span className="nacht-gold">Büroorganisation.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-3" data-rein="1">
          {FRAGEN.map(({ frage, text, antwort }) => (
            <details key={frage} name="faq" className="buero-frage px-5 py-[18px] sm:px-7 sm:py-[22px]">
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

/* ---------- 4. Abschluss ---------- */

function Abschluss() {
  return (
    <section className={cn(ABSCHNITT, "isolate overflow-hidden border-t border-nacht-linie")} aria-labelledby="abschluss-titel">
      {/* wandernder Messing-Schein (siehe SEITEN_CSS, Punkt 4) */}
      <div aria-hidden className="buero-schein" />
      <div className={cn(BREITE, "grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]")}>
        <div className="@container" data-rein>
          <Eyebrow nummer="03">Loslegen</Eyebrow>
          <h2 id="abschluss-titel" className="nacht-h2">
            Bring Ordnung in deinen Büroalltag&nbsp;– <span className="nacht-gold">mit {siteConfig.name}.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">
            Probier {siteConfig.name} in deinem eigenen Probe-Betrieb aus – oder schau dir auf der Startseite an, wie alles zusammenspielt.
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
