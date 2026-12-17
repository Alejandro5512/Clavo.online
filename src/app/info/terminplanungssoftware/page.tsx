import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Fenster, TermineInhalt } from "@/components/website/app-fenster";
import { Handy, HeuteBildschirm } from "@/components/website/handy";
import { ABSCHNITT, Badge, BREITE, Eyebrow, NachtKnoepfe } from "@/components/website/nacht/nacht";
import { ASSET_PREFIX, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * SEO-Landingpage „Terminplanung Software“ (16.12.2026, Design „Nacht“ am selben Tag, Effekte 17.12.2026) – https://www.clavo.online/info/terminplanungssoftware
 * Ziel: Wer bei Google „Terminplanung Software“ sucht, landet hier und geht weiter zum Ausprobieren oder zur Startseite.
 * Bewusst kurz: Hero · Probleme → Lösung (mit „Für wen?“) · FAQ · Abschluss.
 * Abgrenzung: nur Termine (vorschlagen → Kunde sagt zu → fertig melden). Branchen stehen auf /info/handwerkersoftware und
 * /info/software-fuer-dienstleister, der Rundgang auf der Startseite.
 * Nur bestätigte Funktionen (Wortlaut wie Startseite): Termin vorschlagen, fest erst mit Zusage des Kunden, im Wunschtermin
 * direkt zusagen, Monatsansicht, „fertig melden“, Rechnung als PDF. Senden tut der Betrieb selbst.
 * Nicht behauptet: Erinnerungen, Kalender-Abgleich (Google/Outlook), Online-Buchung, Planung für Mitarbeiter.
 * Bilder: App-Ansichten sind Nachbauten (Code) mit erfundenen Beispieldaten; einzige Bilddatei ist der Nagelkopf (WebP, lazy).
 * Textregeln aus CLAUDE.md: „du“, keine Zahlen, keine Preise, keine Garantien, nie „klein“, Clavo sendet nie selbst.
 */

const ADRESSE = `${siteConfig.websiteUrl}/info/terminplanungssoftware`;
const TITEL = "Terminplanung Software für Handwerk & Dienstleister | Clavo";
const BESCHREIBUNG =
  "Terminplanung Software für Selbstständige: Termin vorschlagen, Zusage vom Kunden abwarten, alles im Kalender sehen – am Handy. Probier Clavo aus.";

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

/** „Terminplanung“ mit weicher Trennstelle (­) – Sicherheit für große Überschriften, falls die Spalte sehr schmal wird. */
const KEYWORD_TEILBAR = "Termin­planung";
/** Breite des längsten Worts („Terminplanung,“) in em – damit schrumpft die H1, statt überzulaufen (siehe .nacht-h1) */
const WORT = { "--wort": 6.9 } as CSSProperties;
const LINK_HELL = "text-nacht-text underline decoration-nacht-messing underline-offset-[3px] hover:decoration-nacht-text";

/* ---------- FAQ (steht genau so auf der Seite und in den strukturierten Daten) ---------- */

const FRAGEN: { frage: string; text: string; antwort?: ReactNode }[] = [
  {
    frage: "Was sollte eine Software für die Terminplanung können?",
    text: "Sie sollte zeigen, welche Termine fest sind und welche noch offen. Wichtig ist außerdem, dass jeder Termin zum passenden Kunden und Auftrag gehört und du ihn auch unterwegs am Handy findest. Genau darauf ist die Terminplanung in Clavo ausgelegt – fürs Handwerk genauso wie für Dienstleister.",
    antwort: (
      <>
        Sie sollte zeigen, welche Termine fest sind und welche noch offen. Wichtig ist außerdem, dass jeder Termin zum passenden Kunden und Auftrag gehört und du ihn auch unterwegs am Handy
        findest. Genau darauf ist die Terminplanung in {siteConfig.name} ausgelegt – fürs{" "}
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
    frage: "Wie stimme ich Termine mit meinen Kunden ab?",
    text: "Du nimmst die Anfrage an und schlägst in Clavo einen Termin vor. Den Vorschlag gibst du selbst an deinen Kunden weiter, zum Beispiel über WhatsApp oder dein E-Mail-Programm – Clavo verschickt nichts von allein. Bis dein Kunde zustimmt, steht der Termin als „wartet auf Zusage“ im Kalender.",
  },
  {
    frage: "Wann ist ein Termin in Clavo fest?",
    text: "Fest ist ein Termin, wenn dein Kunde zugestimmt hat. Liegt dein Vorschlag im Wunschtermin deines Kunden, sagst du direkt zu. So siehst du im Kalender jederzeit, was bestätigt ist und was noch offen.",
  },
  {
    frage: "Kann ich meine Termine unterwegs am Handy planen?",
    text: "Ja. Clavo läuft im Browser – am Handy genauso wie am Computer. Du siehst deine Termine im Monat, schlägst neue vor und hast die Kontaktdaten des Kunden dazu griffbereit – auch auf der Baustelle oder beim Kunden vor Ort.",
  },
  {
    frage: "Was passiert, wenn der Termin erledigt ist?",
    text: "Nach dem Einsatz meldest du den Auftrag „fertig“. Daraus machst du direkt die Rechnung als PDF und markierst sie später als „Bezahlt“. So geht es vom Termin ohne Umweg weiter zur Rechnung.",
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

export default function TerminplanungSeite() {
  return (
    <div data-seite-terminplanung>
      {/* Strukturierte Daten für Google: nur die FAQ, die unten auf der Seite steht. Kein ausführbares Skript. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_DATEN).replace(/</g, "\\u003c") }} />
      {/* Eigene Effekte dieser Seite – reines CSS, nur Farben aus dem Design „Nacht“ */}
      <style href="terminplanungssoftware-effekte" precedence="default">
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
 * 2. Leuchtrand um die Karte „Terminverwaltung mit Clavo“ (Idee „Glowcard“): Messing-Verlauf als Rand, weicher Schein dahinter.
 * 3. Lichtkante an den FAQ-Fragen (Idee „Glassribbon“): hauchdünner Rand, leuchtet oben und unten, verschwindet zur Mitte.
 * 4. Wandernder Messing-Schein im Abschluss (Idee „Borderless“): drei weiche Lichtflecken ziehen langsam umher –
 *    nur mit Maus (Computer); am Handy steht der Schein still, das spart Akku.
 * 5. Lichtfunke, der alle 9 Sekunden über den Messing-Bogen läuft.
 * 6. Glanz, der alle 10 Sekunden über „bei der dein Kunde zusagt.“ streicht.
 * 7. Die Punkte in „Terminverwaltung mit Clavo“ erscheinen nacheinander, jeder sobald er selbst ins Bild kommt. */
const SEITEN_CSS = `
/* App-Nachbau im Hero: leicht geneigt; unter der Maus richtet er sich gerade
   und hebt sich etwas an (nur mit Maus – am Handy gibt es kein Überfahren) */
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .termine-neigung {
    transform: perspective(1400px) rotateY(-9deg) rotateX(4deg);
    transform-origin: 50% 50%;
    transition: transform 0.9s var(--nacht-weich);
  }
  .termine-neigung-handy {
    transform: perspective(1000px) rotateY(-14deg) rotateX(5deg);
    transform-origin: 100% 100%;
  }
  .termine-neigung:hover {
    transform: perspective(1400px) rotateY(0deg) rotateX(0deg) translateY(-6px);
  }
}

/* 1. Messing-Bogen */
.termine-bogen-rahmen {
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
.termine-bogen {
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
  .termine-bogen {
    animation:
      termine-bogen-auf 1.6s var(--nacht-weich) both,
      termine-bogen-atmen 8s ease-in-out 1.6s infinite;
  }
}
@keyframes termine-bogen-auf {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(36px);
  }
}
@keyframes termine-bogen-atmen {
  50% {
    opacity: 0.7;
  }
}
/* Lichtfunke: ein heller Punkt läuft alle paar Sekunden über den Bogen (Drehung = günstig, auch am Handy) */
.termine-funke {
  position: absolute;
  inset: -1.5px;
  border-radius: 50%;
  filter: drop-shadow(0 0 3px var(--color-nacht-text)) drop-shadow(0 0 14px var(--color-nacht-messing));
  opacity: 0;
}
.termine-funke::before {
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
  .termine-funke {
    will-change: transform, opacity;
    animation: termine-funke 9s ease-in-out 2.2s infinite;
  }
}
@keyframes termine-funke {
  0% { transform: rotate(-42deg); opacity: 0; }
  6% { opacity: 1; }
  34% { opacity: 1; }
  40%, 100% { transform: rotate(42deg); opacity: 0; }
}

/* Glanz, der alle paar Sekunden über den goldenen Teil der H1 streicht */
@media (prefers-reduced-motion: no-preference) {
  .nacht-gold.termine-schimmer {
    background-image:
      linear-gradient(100deg, transparent 42%, rgb(255 250 238 / 0.85) 50%, transparent 58%),
      var(--nacht-verlauf);
    background-size: 250% 100%, 100% 100%;
    background-repeat: no-repeat;
    background-position: 130% 0, 0 0;
    animation: termine-schimmer 10s ease-in-out 1.8s infinite;
  }
}
@keyframes termine-schimmer {
  0% { background-position: 130% 0, 0 0; }
  22%, 100% { background-position: -30% 0, 0 0; }
}

/* Lösungs-Punkte: jeder Punkt blendet einzeln ein, sobald ER ins Bild kommt (eigenes data-rein am <li>).
   So wird auch der letzte Punkt sichtbar eingeblendet, wenn die Karte am Handy höher ist als der Bildschirm.
   Kommen mehrere Punkte gleichzeitig ins Bild, erscheinen sie nacheinander (--punkt). Zeitbasiert, nie ans Scrollen gekoppelt. */
@media (prefers-reduced-motion: no-preference) {
  [data-nacht][data-bereit] .termine-glanzkarte .nacht-liste > li[data-rein] {
    /* lange, sanft auslaufende Kurve: startet zügig, gleitet langsam aus – wirkt weicher als ein harter Stopp */
    transition:
      opacity 1.1s cubic-bezier(0.16, 1, 0.3, 1),
      transform 1.1s cubic-bezier(0.16, 1, 0.3, 1);
    transition-delay: calc(80ms + var(--punkt, 0) * 120ms);
  }
  [data-nacht][data-bereit] .termine-glanzkarte .nacht-liste > li[data-rein]:not([data-sichtbar]) {
    opacity: 0;
    transform: translate3d(0, 14px, 0);
  }
}

/* 2. Leuchtrand um die Karte */
.termine-glanz {
  position: absolute;
  inset: 8% 6%;
  z-index: -1;
  border-radius: 40px;
  background: linear-gradient(137deg, var(--color-nacht-messing-hell), var(--color-nacht-messing-tief) 55%, transparent);
  filter: blur(48px);
  opacity: 0.28;
  pointer-events: none;
}
.nacht-karte.termine-glanzkarte {
  border: 1.5px solid transparent;
  background:
    radial-gradient(60% 50% at 100% 0%, rgb(160 124 62 / 0.16), transparent 70%) padding-box,
    linear-gradient(180deg, rgb(255 255 255 / 0.035), rgb(255 255 255 / 0.012)) padding-box,
    linear-gradient(#0b0907, #0b0907) padding-box,
    linear-gradient(137deg, var(--color-nacht-messing-hell), rgb(201 164 92 / 0.35) 45%, rgb(244 239 231 / 0.08)) border-box;
}

/* 3. Lichtkante an den FAQ-Fragen */
.termine-frage {
  position: relative;
  border-radius: 20px;
  background: rgb(255 255 255 / 0.02);
  transition: background-color 0.3s;
}
.termine-frage::before {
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
.termine-frage[open] {
  background: rgb(255 255 255 / 0.035);
}
.termine-frage[open]::before {
  opacity: 1;
}
@media (hover: hover) {
  .termine-frage:hover::before {
    opacity: 1;
  }
}

/* 4. Wandernder Messing-Schein im Abschluss */
@property --termine-x1 { syntax: "<percentage>"; inherits: false; initial-value: 72%; }
@property --termine-y1 { syntax: "<percentage>"; inherits: false; initial-value: 40%; }
@property --termine-x2 { syntax: "<percentage>"; inherits: false; initial-value: 30%; }
@property --termine-y2 { syntax: "<percentage>"; inherits: false; initial-value: 70%; }
@property --termine-x3 { syntax: "<percentage>"; inherits: false; initial-value: 88%; }
@property --termine-y3 { syntax: "<percentage>"; inherits: false; initial-value: 80%; }
.termine-schein {
  position: absolute;
  inset: 0;
  z-index: -10;
  pointer-events: none;
  background-image:
    radial-gradient(circle at var(--termine-x1) var(--termine-y1), rgb(201 164 92 / 0.2), transparent 34%),
    radial-gradient(circle at var(--termine-x2) var(--termine-y2), rgb(227 203 150 / 0.08), transparent 30%),
    radial-gradient(circle at var(--termine-x3) var(--termine-y3), rgb(138 104 49 / 0.22), transparent 36%);
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .termine-schein {
    animation:
      termine-fleck1 26s ease-in-out infinite,
      termine-fleck2 31s ease-in-out infinite,
      termine-fleck3 37s ease-in-out infinite;
  }
}
@keyframes termine-fleck1 {
  0%, 100% { --termine-x1: 72%; --termine-y1: 40%; }
  33% { --termine-x1: 58%; --termine-y1: 62%; }
  66% { --termine-x1: 84%; --termine-y1: 28%; }
}
@keyframes termine-fleck2 {
  0%, 100% { --termine-x2: 30%; --termine-y2: 70%; }
  50% { --termine-x2: 46%; --termine-y2: 35%; }
}
@keyframes termine-fleck3 {
  0%, 100% { --termine-x3: 88%; --termine-y3: 80%; }
  40% { --termine-x3: 66%; --termine-y3: 88%; }
  75% { --termine-x3: 94%; --termine-y3: 55%; }
}
`;

/* ---------- 1. Hero ---------- */

function Hero() {
  return (
    <section className="relative isolate overflow-hidden" aria-labelledby="hero-titel">
      {/* weicher Messing-Schein hinter dem App-Nachbau */}
      <div aria-hidden className="absolute top-[18%] right-[-10%] -z-10 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(201_164_92/0.16),transparent)]" />
      <div className={cn(BREITE, "grid min-h-[100svh] grid-cols-1 items-center gap-16 pt-32 pb-20 sm:pt-36 xl:grid-cols-[1.1fr_0.9fr] xl:gap-10 xl:pt-40")}>
        <div className="@container relative max-w-[760px]">
          {/* Messing-Bogen hinter Badge und Überschrift (reines CSS, siehe SEITEN_CSS) */}
          <div aria-hidden className="termine-bogen-rahmen">
            <div className="termine-bogen">
              <div className="termine-funke" />
            </div>
          </div>
          <Badge className="nacht-auftritt mb-[30px]">Terminplanung Software</Badge>
          <h1 id="hero-titel" className="nacht-h1 nacht-auftritt" style={{ animationDelay: "100ms", ...WORT }}>
            {KEYWORD_TEILBAR}, <span className="nacht-gold termine-schimmer">bei der dein Kunde zusagt.</span>
          </h1>
          <p className="nacht-lede nacht-auftritt mt-[26px] max-w-[520px]" style={{ animationDelay: "220ms" }}>
            Mit {siteConfig.name} schlägst du Termine vor und siehst im Kalender, was zugesagt ist und was noch wartet – am Handy und am Computer.
          </p>
          <NachtKnoepfe className="nacht-auftritt mt-[38px]" />
          <p className="nacht-auftritt mt-[22px] max-w-[460px] text-[13px] text-nacht-still" style={{ animationDelay: "380ms" }}>
            Ohne Anmeldung, ohne E-Mail. Nach 24 Stunden wird alles gelöscht. Unter 18? Dann nur mit Zustimmung deiner Eltern.
          </p>
        </div>

        {/* Blickfang: Nachbau der Termin-Ansicht mit Beispieldaten (Code, keine Bilddatei) */}
        <figure className="nacht-auftritt" style={{ animationDelay: "300ms" }}>
          <div aria-hidden className="relative">
            {/* Handy: nur das Handy mit dem Kalender – ein Computerfenster wäre bei 375 px nicht lesbar */}
            <div className="flex justify-center md:hidden">
              <Handy className="w-[300px]! max-w-full">
                <div className="px-2.5 pt-4">
                  <TermineInhalt />
                </div>
              </Handy>
            </div>
            {/* Tablet und Computer: App-Fenster mit dem Monatskalender, davor das Handy */}
            <div className="relative mx-auto hidden max-w-2xl pb-10 md:block xl:max-w-none">
              <div className="termine-neigung mr-16 overflow-hidden rounded-[22px] ring-1 ring-nacht-linie-stark xl:mr-10">
                <Fenster aktiv="Termine" pfad="plan" schmal>
                  <TermineInhalt />
                </Fenster>
              </div>
              <div className="termine-neigung termine-neigung-handy absolute right-0 bottom-0 z-10 xl:right-[-1.5rem]">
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
  "Termine stehen im Kopf, auf Zetteln oder in alten Chats",
  "Unklar, ob der Kunde den Termin wirklich bestätigt hat",
  "Hin und her am Telefon, bis ein Termin passt",
  "Kalender und Kundendaten liegen in verschiedenen Programmen",
] as const;

/** Nur Funktionen, die es in der App wirklich gibt */
const LOESUNG = [
  "Termin vorschlagen – fest ist er, wenn dein Kunde zustimmt",
  "Monatskalender: zugesagt und „wartet auf Zusage“ auf einen Blick",
  "Jeder Termin hängt am Kunden – anrufen direkt aus der Kundenliste",
  "Nach dem Einsatz „fertig melden“ und daraus die Rechnung als PDF",
  "Weniger Rückfragen, mehr Zeit für die Arbeit – im Browser und am Handy",
] as const;

const ZIELGRUPPEN = ["Handwerk", "Hausmeisterdienste", "Reinigung", "Garten- und Landschaftspflege", "Gründer", "Betriebe mit wenigen Mitarbeitern"] as const;

function ProblemLoesung() {
  return (
    <section className={ABSCHNITT} aria-labelledby="loesung-titel">
      <div className={cn(BREITE, "grid gap-14 xl:grid-cols-[1.1fr_0.9fr] xl:items-center xl:gap-16")}>
        <div className="@container" data-rein>
          <Eyebrow nummer="01">Termine verwalten</Eyebrow>
          <h2 id="loesung-titel" className="nacht-h2" style={WORT}>
            {KEYWORD_TEILBAR} Software statt <span className="nacht-gold">Zettel und Rückrufe.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">Typisch, wenn Termine ohne feste Ordnung laufen:</p>
          <ul className="mt-5 max-w-[560px] border-t border-nacht-linie">
            {PROBLEME.map((p) => (
              <li key={p} className="flex gap-4 border-b border-nacht-linie py-3 text-[15px] font-light text-nacht-leise sm:text-base">
                <span aria-hidden className="text-nacht-still">—</span>
                <span className="min-w-0">{p}</span>
              </li>
            ))}
          </ul>

          {/* Für wen? – nur Schildchen, keine Links (Tippflächen wären zu klein) */}
          <p className="nacht-mono mt-10">Für wen?</p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Für wen ist Clavo gedacht?">
            {ZIELGRUPPEN.map((z) => (
              <li key={z} className="nacht-pille">
                {z}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative isolate" data-rein="1">
          <div aria-hidden className="termine-glanz" />
          <div className="nacht-karte termine-glanzkarte p-7 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="nacht-mono">Terminverwaltung mit {siteConfig.name}</p>
              <span className="nacht-pille whitespace-nowrap">Mit Zusage</span>
            </div>
            <ul className="nacht-liste mt-8 flex flex-col gap-3.5 text-[15px] text-nacht-text/90 sm:text-base">
              {LOESUNG.map((p, i) => (
                <li key={p} data-rein style={{ "--punkt": i } as CSSProperties}>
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
          <h2 id="faq-titel" className="nacht-h2" style={WORT}>
            Fragen zur <span className="nacht-gold">{KEYWORD_TEILBAR}.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-3" data-rein="1">
          {FRAGEN.map(({ frage, text, antwort }) => (
            <details key={frage} name="faq" className="termine-frage px-5 py-[18px] sm:px-7 sm:py-[22px]">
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
      {/* wandernder Messing-Schein (siehe SEITEN_CSS, Punkt 4) */}
      <div aria-hidden className="termine-schein" />
      <div className={cn(BREITE, "grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]")}>
        <div data-rein>
          <Eyebrow nummer="03">Loslegen</Eyebrow>
          <h2 id="abschluss-titel" className="nacht-h2">
            Deine Termine <span className="nacht-gold">an einem Ort.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">Plane deine ersten Termine in deinem eigenen Probe-Betrieb. Alles Weitere zu {siteConfig.name} findest du auf der Startseite.</p>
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
