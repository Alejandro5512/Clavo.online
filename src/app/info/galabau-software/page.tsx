import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Fenster, HeuteInhalt } from "@/components/website/app-fenster";
import { Handy, HeuteBildschirm } from "@/components/website/handy";
import { ABSCHNITT, Badge, BREITE, Eyebrow, NachtKnoepfe } from "@/components/website/nacht/nacht";
import { ASSET_PREFIX, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * SEO-Landingpage „Software für Garten- und Landschaftsbauer“ (27.12.2026, Design „Nacht“)
 * – https://www.clavo.online/info/galabau-software
 * Ziel: Wer „GaLaBau Software“, „Gartenbau Software“ oder „Software für Landschaftsgärtner“ sucht, landet hier und geht weiter
 * zum Ausprobieren oder zur Startseite.
 * Bewusst kurz (Wunsch vom 27.12.2026), Aufbau und Design wie /info/handwerkersoftware: Hero · Kurzfassung · FAQ · Abschluss.
 * Wer mehr wissen will, geht zur Startseite.
 * Angebote: Man antwortet auf eine Anfrage mit einer eigenen Nachricht. Nicht versprechen: Angebot als PDF, Angebotsliste,
 * Dokumentenablage (siehe /info/angebotssoftware).
 * Textregeln aus CLAUDE.md: „du“, keine Zahlen, keine Preise, keine Garantien, nie „klein“, Clavo sendet nie selbst.
 */

const ADRESSE = `${siteConfig.websiteUrl}/info/galabau-software`;
const TITEL = "GaLaBau-Software für Garten- und Landschaftsbauer | Clavo";
const BESCHREIBUNG =
  "Software für Garten- und Landschaftsbauer: Anfragen, Kunden, Termine, Aufträge und Rechnungen an einem Ort organisieren. Weniger Papierkram mit Clavo.";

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

/** Breite des längsten Worts („Landschaftsbauer“) in em – so schrumpft die Überschrift am Handy, statt überzulaufen */
const LANGES_WORT = { "--wort": 8.6 } as CSSProperties;

/* ---------- FAQ (steht genau so auf der Seite und in den strukturierten Daten) ---------- */

const FRAGEN: { frage: string; text: string }[] = [
  {
    frage: "Welche Software eignet sich für Garten- und Landschaftsbauer?",
    text: "Eine, die am Handy auf der Baustelle genauso funktioniert wie am Computer im Büro. Clavo ist dafür gemacht: kurze Schritte, große Knöpfe, alles auf Deutsch.",
  },
  {
    frage: "Was sollte eine gute GaLaBau-Software können?",
    text: "Sie sollte Kunden, Termine, Aufträge und Rechnungen zusammenhalten und zeigen, was noch offen ist. Clavo führt dich von der Anfrage bis zur Rechnung als PDF.",
  },
  {
    frage: "Brauche ich eine spezielle Software für Gartenpflegeunternehmen?",
    text: "Für die tägliche Büroarbeit meist nicht. Anfragen, Kunden, Termine und Rechnungen gibt es in der Gartenpflege genauso wie im Landschaftsbau – genau das organisiert Clavo.",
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

export default function GartenLandschaftsbauSeite() {
  return (
    <div data-seite-garten-landschaftsbau>
      {/* Strukturierte Daten für Google: nur die FAQ, die unten auf der Seite steht. Kein ausführbares Skript. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_DATEN).replace(/</g, "\\u003c") }} />
      {/* Eigene Effekte dieser Seite – reines CSS, nur Farben aus dem Design „Nacht“ */}
      <style href="garten-landschaftsbau-effekte" precedence="default">
        {SEITEN_CSS}
      </style>
      <Hero />
      <Kurzfassung />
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
 * 2. Leuchtrand um die Karte „Was Clavo kann“, Punkte erscheinen nacheinander.
 * 3. Lichtkante an den FAQ-Fragen.
 * 4. Wandernder Messing-Schein im Abschluss – nur mit Maus (Computer); am Handy steht er still.
 * 5. Glanz, der alle 10 Sekunden über „weniger Papierkram.“ streicht. */
const SEITEN_CSS = `
/* App-Nachbau im Hero: Fenster und Handy einzeln leicht geneigt; nur das Teil unter der Maus richtet sich gerade
   und hebt sich etwas an (nur mit Maus – am Handy gibt es kein Überfahren) */
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .garten-neigung {
    transform: perspective(1400px) rotateY(-9deg) rotateX(4deg);
    transform-origin: 50% 50%;
    transition: transform 0.9s var(--nacht-weich);
  }
  .garten-neigung-handy {
    transform: perspective(1000px) rotateY(-14deg) rotateX(5deg);
    transform-origin: 100% 100%;
  }
  .garten-neigung:hover {
    transform: perspective(1400px) rotateY(0deg) rotateX(0deg) translateY(-6px);
  }
}

/* 1. Messing-Bogen */
.garten-bogen-rahmen {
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
.garten-bogen {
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
  .garten-bogen {
    animation:
      garten-bogen-auf 1.6s var(--nacht-weich) both,
      garten-bogen-atmen 8s ease-in-out 1.6s infinite;
  }
}
@keyframes garten-bogen-auf {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(36px);
  }
}
@keyframes garten-bogen-atmen {
  50% {
    opacity: 0.7;
  }
}
/* Lichtfunke: ein heller Punkt läuft alle paar Sekunden über den Bogen (Drehung = günstig, auch am Handy) */
.garten-funke {
  position: absolute;
  inset: -1.5px;
  border-radius: 50%;
  filter: drop-shadow(0 0 3px var(--color-nacht-text)) drop-shadow(0 0 14px var(--color-nacht-messing));
  opacity: 0;
}
.garten-funke::before {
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
  .garten-funke {
    will-change: transform, opacity;
    animation: garten-funke 9s ease-in-out 2.2s infinite;
  }
}
@keyframes garten-funke {
  0% { transform: rotate(-42deg); opacity: 0; }
  6% { opacity: 1; }
  34% { opacity: 1; }
  40%, 100% { transform: rotate(42deg); opacity: 0; }
}

/* Glanz, der alle paar Sekunden über „weniger Papierkram.“ streicht */
@media (prefers-reduced-motion: no-preference) {
  .nacht-gold.garten-schimmer {
    background-image:
      linear-gradient(100deg, transparent 42%, rgb(255 250 238 / 0.85) 50%, transparent 58%),
      var(--nacht-verlauf);
    background-size: 250% 100%, 100% 100%;
    background-repeat: no-repeat;
    background-position: 130% 0, 0 0;
    animation: garten-schimmer 10s ease-in-out 1.8s infinite;
  }
}
@keyframes garten-schimmer {
  0% { background-position: 130% 0, 0 0; }
  22%, 100% { background-position: -30% 0, 0 0; }
}

/* Listenpunkte der Karte: Einblenden steuert data-rein-punkt (globals.css + nacht-bewegung.tsx) – für alle Infoseiten gleich */

/* 2. Leuchtrand um die Karte */
.garten-glanz {
  position: absolute;
  inset: 8% 6%;
  z-index: -1;
  border-radius: 40px;
  background: linear-gradient(137deg, var(--color-nacht-messing-hell), var(--color-nacht-messing-tief) 55%, transparent);
  filter: blur(48px);
  opacity: 0.28;
  pointer-events: none;
}
.nacht-karte.garten-glanzkarte {
  border: 1.5px solid transparent;
  background:
    radial-gradient(60% 50% at 100% 0%, rgb(160 124 62 / 0.16), transparent 70%) padding-box,
    linear-gradient(180deg, rgb(255 255 255 / 0.035), rgb(255 255 255 / 0.012)) padding-box,
    linear-gradient(#0b0907, #0b0907) padding-box,
    linear-gradient(137deg, var(--color-nacht-messing-hell), rgb(201 164 92 / 0.35) 45%, rgb(244 239 231 / 0.08)) border-box;
}

/* 3. Lichtkante an den FAQ-Fragen */
.garten-frage {
  position: relative;
  border-radius: 20px;
  background: rgb(255 255 255 / 0.02);
  transition: background-color 0.3s;
}
.garten-frage::before {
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
.garten-frage[open] {
  background: rgb(255 255 255 / 0.035);
}
.garten-frage[open]::before {
  opacity: 1;
}
@media (hover: hover) {
  .garten-frage:hover::before {
    opacity: 1;
  }
}

/* 4. Wandernder Messing-Schein im Abschluss */
@property --garten-x1 { syntax: "<percentage>"; inherits: false; initial-value: 72%; }
@property --garten-y1 { syntax: "<percentage>"; inherits: false; initial-value: 40%; }
@property --garten-x2 { syntax: "<percentage>"; inherits: false; initial-value: 30%; }
@property --garten-y2 { syntax: "<percentage>"; inherits: false; initial-value: 70%; }
@property --garten-x3 { syntax: "<percentage>"; inherits: false; initial-value: 88%; }
@property --garten-y3 { syntax: "<percentage>"; inherits: false; initial-value: 80%; }
.garten-schein {
  position: absolute;
  inset: 0;
  z-index: -10;
  pointer-events: none;
  background-image:
    radial-gradient(circle at var(--garten-x1) var(--garten-y1), rgb(201 164 92 / 0.2), transparent 34%),
    radial-gradient(circle at var(--garten-x2) var(--garten-y2), rgb(227 203 150 / 0.08), transparent 30%),
    radial-gradient(circle at var(--garten-x3) var(--garten-y3), rgb(138 104 49 / 0.22), transparent 36%);
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .garten-schein {
    animation:
      garten-fleck1 26s ease-in-out infinite,
      garten-fleck2 31s ease-in-out infinite,
      garten-fleck3 37s ease-in-out infinite;
  }
}
@keyframes garten-fleck1 {
  0%, 100% { --garten-x1: 72%; --garten-y1: 40%; }
  33% { --garten-x1: 58%; --garten-y1: 62%; }
  66% { --garten-x1: 84%; --garten-y1: 28%; }
}
@keyframes garten-fleck2 {
  0%, 100% { --garten-x2: 30%; --garten-y2: 70%; }
  50% { --garten-x2: 46%; --garten-y2: 35%; }
}
@keyframes garten-fleck3 {
  0%, 100% { --garten-x3: 88%; --garten-y3: 80%; }
  40% { --garten-x3: 66%; --garten-y3: 88%; }
  75% { --garten-x3: 94%; --garten-y3: 55%; }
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
          <div aria-hidden className="garten-bogen-rahmen">
            <div className="garten-bogen">
              <div className="garten-funke" />
            </div>
          </div>
          <Badge className="nacht-auftritt mb-[30px]">GaLaBau-Software</Badge>
          <h1 id="hero-titel" className="nacht-h1 nacht-auftritt" style={{ animationDelay: "100ms", ...LANGES_WORT }}>
            Software für Garten- und Landschaftsbauer: <span className="nacht-gold garten-schimmer">weniger Papierkram.</span>
          </h1>
          <p className="nacht-lede nacht-auftritt mt-[26px] max-w-[540px]" style={{ animationDelay: "220ms" }}>
            {siteConfig.name} hilft dir, Anfragen, Kunden, Termine, Aufträge und Rechnungen an einem Ort zu organisieren – am Handy auf der Baustelle und am Computer im Büro.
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
              <div className="garten-neigung mr-16 overflow-hidden rounded-[22px] ring-1 ring-nacht-linie-stark xl:mr-10">
                <Fenster aktiv="Heute" pfad="heute" schmal>
                  <HeuteInhalt />
                </Fenster>
              </div>
              <div className="garten-neigung garten-neigung-handy absolute right-0 bottom-0 z-10 xl:right-[-1.5rem]">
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

/* ---------- 2. Kurzfassung ---------- */

/** Nur Funktionen, die es in der App wirklich gibt */
const PUNKTE = [
  "Anfragen und Kunden an einer Stelle",
  "Termine mit Zusage deines Kunden",
  "Offene und erledigte Aufträge im Blick",
  "Rechnung als PDF direkt aus dem Auftrag",
] as const;

function Kurzfassung() {
  return (
    <section className={ABSCHNITT} aria-labelledby="kurz-titel">
      <div className={cn(BREITE, "grid gap-14 xl:grid-cols-[1.1fr_0.9fr] xl:items-center xl:gap-16")}>
        <div className="@container" data-rein>
          <Eyebrow nummer="01">GaLaBau-Software</Eyebrow>
          <h2 id="kurz-titel" className="nacht-h2" style={LANGES_WORT}>
            Deine GaLaBau-Software für <span className="nacht-gold">alles an einem Ort.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">
            Für Garten- und Landschaftsbau, Gartenpflege und Pflasterbetriebe – ob du allein arbeitest oder ein Team führst.
          </p>
        </div>
        <div className="relative isolate" data-rein="1">
          <div aria-hidden className="garten-glanz" />
          <div className="nacht-karte garten-glanzkarte p-7 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="nacht-mono">Was {siteConfig.name} kann</p>
              <span className="nacht-pille whitespace-nowrap">Am Handy &amp; Computer</span>
            </div>
            <ul className="nacht-liste mt-8 flex flex-col gap-3.5 text-[15px] text-nacht-text/90 sm:text-base">
              {PUNKTE.map((p) => (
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

/* ---------- 3. FAQ ---------- */

function Fragen() {
  return (
    <section id="faq" className={cn(ABSCHNITT, "border-t border-nacht-linie")} aria-labelledby="faq-titel">
      <div className={cn(BREITE, "grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20")}>
        <div className="@container" data-rein>
          <Eyebrow nummer="02">FAQ</Eyebrow>
          <h2 id="faq-titel" className="nacht-h2" style={LANGES_WORT}>
            Fragen zur <span className="nacht-gold">GaLaBau-Software.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-3" data-rein="1">
          {FRAGEN.map(({ frage, text }) => (
            <details key={frage} name="faq" className="garten-frage px-5 py-[18px] sm:px-7 sm:py-[22px]">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-5 [&::-webkit-details-marker]:hidden">
                <h3 className="min-w-0 text-[17px] leading-snug font-normal tracking-[-0.02em] text-pretty sm:text-[21px] sm:text-balance">{frage}</h3>
                <span aria-hidden className="nacht-pm" />
              </summary>
              <p className="max-w-[620px] pt-3.5 font-light text-nacht-leise">{text}</p>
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
      <div aria-hidden className="garten-schein" />
      <div className={cn(BREITE, "grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]")}>
        <div className="@container" data-rein>
          <Eyebrow nummer="03">Loslegen</Eyebrow>
          <h2 id="abschluss-titel" className="nacht-h2" style={LANGES_WORT}>
            Weniger Büro, mehr Garten – <span className="nacht-gold">mit {siteConfig.name}.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">
            Probier {siteConfig.name} direkt aus – oder erfahre auf der Startseite mehr.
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
