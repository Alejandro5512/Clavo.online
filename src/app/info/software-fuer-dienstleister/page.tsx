import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Fenster, KundenInhalt } from "@/components/website/app-fenster";
import { GeldBildschirm, Handy } from "@/components/website/handy";
import { ABSCHNITT, Badge, BREITE, Eyebrow, NachtKnoepfe } from "@/components/website/nacht/nacht";
import { AUSPROBIEREN_LINK } from "@/config/links";
import { ASSET_PREFIX, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * SEO-Landingpage „Software für Dienstleister“ (15.12.2026, Design „Nacht“ 17.12.2026) – https://clavo.online/info/software-fuer-dienstleister
 * Ziel: Wer bei Google „Software für Dienstleister“ sucht, landet hier und geht weiter zum Ausprobieren oder zur Startseite.
 * Bewusst kurz (Wunsch der Betreiber): Hero · Kurzfassung · FAQ · Abschluss. Alles Weitere steht auf der Startseite.
 * Abgrenzung: /info/handwerkersoftware = Handwerksbetriebe; diese Seite = Selbstständige und Dienstleister allgemein.
 * App-Ansichten sind Nachbauten (Code, keine Bilddateien) mit erfundenen, als „Beispiel“ markierten Daten.
 * Textregeln aus CLAUDE.md: „du“, keine Zahlen, keine Preise, keine Garantien, Clavo sendet nie selbst.
 * Beim Umbau auf „Nacht“ unverändert geblieben: Adresse, Titel, Beschreibung, Canonical, H1, H2/H3, FAQ, JSON-LD, interne Links.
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

const LINK_HELL = "text-nacht-text underline decoration-nacht-messing underline-offset-[3px] hover:decoration-nacht-text";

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
      {/* Eigene Effekte dieser Seite – reines CSS, nur Farben aus dem Design „Nacht“ */}
      <style href="software-fuer-dienstleister-effekte" precedence="default">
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
 * Ideen von MotionSites, selbst nachgebaut in reinem CSS – keine Bild- oder Videodatei, kein Paket, keine fremde Schrift,
 * nur Farben aus dem Design „Nacht“. Bewegung nur zeitbasiert (nie ans Scrollen gekoppelt); bei „Bewegung reduzieren“ steht alles still.
 * Steht hier statt in einer CSS-Datei, weil das Projekt keine CSS-Module nutzt (eigene CSS-Regel in next.config.ts).
 *
 * 1. Messing-Bogen hinter der Überschrift (Idee „Eclipse Ring“): großer, leerer Kreis, nur die Oberkante leuchtet.
 * 2. Leuchtrand um die Karte „Was Clavo kann“ (Idee „Glowcard“): Messing-Verlauf als Rand, weicher Schein dahinter.
 * 3. Lichtkante an den FAQ-Fragen (Idee „Glassribbon“): hauchdünner Rand, leuchtet oben und unten, verschwindet zur Mitte.
 * 4. Wandernder Messing-Schein im Abschluss (Idee „Borderless“): drei weiche Lichtflecken ziehen langsam umher –
 *    nur mit Maus (Computer); am Handy steht der Schein still, das spart Akku.
 * 5. Lichtfunke, der alle 9 Sekunden über den Messing-Bogen läuft.
 * 6. Glanz, der alle 10 Sekunden über „einfacher macht.“ in der H1 streicht.
 * 7. Die Punkte in „Was Clavo kann“ erscheinen nacheinander, sobald die Karte ins Bild kommt. */
const SEITEN_CSS = `
/* App-Nachbau im Hero: Fenster und Handy einzeln leicht geneigt; nur das Teil unter der Maus richtet sich gerade
   und hebt sich etwas an (nur mit Maus – am Handy gibt es kein Überfahren) */
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .dienst-neigung {
    transform: perspective(1400px) rotateY(-9deg) rotateX(4deg);
    transform-origin: 50% 50%;
    transition: transform 0.9s var(--nacht-weich);
  }
  .dienst-neigung-handy {
    transform: perspective(1000px) rotateY(-14deg) rotateX(5deg);
    transform-origin: 100% 100%;
  }
  .dienst-neigung:hover {
    transform: perspective(1400px) rotateY(0deg) rotateX(0deg) translateY(-6px);
  }
}

/* 1. Messing-Bogen */
.dienst-bogen-rahmen {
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
.dienst-bogen {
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
  .dienst-bogen {
    animation:
      dienst-bogen-auf 1.6s var(--nacht-weich) both,
      dienst-bogen-atmen 8s ease-in-out 1.6s infinite;
  }
}
@keyframes dienst-bogen-auf {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(36px);
  }
}
@keyframes dienst-bogen-atmen {
  50% {
    opacity: 0.7;
  }
}
/* Lichtfunke: ein heller Punkt läuft alle paar Sekunden über den Bogen (Drehung = günstig, auch am Handy) */
.dienst-funke {
  position: absolute;
  inset: -1.5px;
  border-radius: 50%;
  filter: drop-shadow(0 0 3px var(--color-nacht-text)) drop-shadow(0 0 14px var(--color-nacht-messing));
  opacity: 0;
}
.dienst-funke::before {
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
  .dienst-funke {
    will-change: transform, opacity;
    animation: dienst-funke 9s ease-in-out 2.2s infinite;
  }
}
@keyframes dienst-funke {
  0% { transform: rotate(-42deg); opacity: 0; }
  6% { opacity: 1; }
  34% { opacity: 1; }
  40%, 100% { transform: rotate(42deg); opacity: 0; }
}

/* Glanz, der alle paar Sekunden über den goldenen Teil der H1 streicht */
@media (prefers-reduced-motion: no-preference) {
  .nacht-gold.dienst-schimmer {
    background-image:
      linear-gradient(100deg, transparent 42%, rgb(255 250 238 / 0.85) 50%, transparent 58%),
      var(--nacht-verlauf);
    background-size: 250% 100%, 100% 100%;
    background-repeat: no-repeat;
    background-position: 130% 0, 0 0;
    animation: dienst-schimmer 10s ease-in-out 1.8s infinite;
  }
}
@keyframes dienst-schimmer {
  0% { background-position: 130% 0, 0 0; }
  22%, 100% { background-position: -30% 0, 0 0; }
}

/* Lösungs-Punkte erscheinen nacheinander, sobald die Karte ins Bild kommt (zeitbasiert) */
@media (prefers-reduced-motion: no-preference) {
  /* Erst blendet die Karte ein, danach folgen die Punkte – etwas langsamer, damit man das Nacheinander sieht */
  [data-nacht][data-bereit] .dienst-glanzkarte .nacht-liste > li {
    transition:
      opacity 0.8s var(--nacht-weich),
      transform 0.8s var(--nacht-weich);
    transition-delay: calc(var(--rein-folge, 0) * 90ms + 550ms + var(--punkt, 0) * 170ms);
  }
  [data-nacht][data-bereit] [data-rein]:not([data-sichtbar]) .dienst-glanzkarte .nacht-liste > li {
    opacity: 0;
    transform: translateX(-18px);
  }
  /* Der Messing-Punkt „ploppt“ kurz nach seiner Zeile auf */
  [data-nacht][data-bereit] .dienst-glanzkarte .nacht-liste > li::before {
    transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
    transition-delay: calc(var(--rein-folge, 0) * 90ms + 750ms + var(--punkt, 0) * 170ms);
  }
  [data-nacht][data-bereit] [data-rein]:not([data-sichtbar]) .dienst-glanzkarte .nacht-liste > li::before {
    transform: scale(0);
  }
}

/* 2. Leuchtrand um die Karte */
.dienst-glanz {
  position: absolute;
  inset: 8% 6%;
  z-index: -1;
  border-radius: 40px;
  background: linear-gradient(137deg, var(--color-nacht-messing-hell), var(--color-nacht-messing-tief) 55%, transparent);
  filter: blur(48px);
  opacity: 0.28;
  pointer-events: none;
}
.nacht-karte.dienst-glanzkarte {
  border: 1.5px solid transparent;
  background:
    radial-gradient(60% 50% at 100% 0%, rgb(160 124 62 / 0.16), transparent 70%) padding-box,
    linear-gradient(180deg, rgb(255 255 255 / 0.035), rgb(255 255 255 / 0.012)) padding-box,
    linear-gradient(#0b0907, #0b0907) padding-box,
    linear-gradient(137deg, var(--color-nacht-messing-hell), rgb(201 164 92 / 0.35) 45%, rgb(244 239 231 / 0.08)) border-box;
}

/* 3. Lichtkante an den FAQ-Fragen */
.dienst-frage {
  position: relative;
  border-radius: 20px;
  background: rgb(255 255 255 / 0.02);
  transition: background-color 0.3s;
}
.dienst-frage::before {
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
.dienst-frage[open] {
  background: rgb(255 255 255 / 0.035);
}
.dienst-frage[open]::before {
  opacity: 1;
}
@media (hover: hover) {
  .dienst-frage:hover::before {
    opacity: 1;
  }
}

/* 4. Wandernder Messing-Schein im Abschluss */
@property --dienst-x1 { syntax: "<percentage>"; inherits: false; initial-value: 72%; }
@property --dienst-y1 { syntax: "<percentage>"; inherits: false; initial-value: 40%; }
@property --dienst-x2 { syntax: "<percentage>"; inherits: false; initial-value: 30%; }
@property --dienst-y2 { syntax: "<percentage>"; inherits: false; initial-value: 70%; }
@property --dienst-x3 { syntax: "<percentage>"; inherits: false; initial-value: 88%; }
@property --dienst-y3 { syntax: "<percentage>"; inherits: false; initial-value: 80%; }
.dienst-schein {
  position: absolute;
  inset: 0;
  z-index: -10;
  pointer-events: none;
  background-image:
    radial-gradient(circle at var(--dienst-x1) var(--dienst-y1), rgb(201 164 92 / 0.2), transparent 34%),
    radial-gradient(circle at var(--dienst-x2) var(--dienst-y2), rgb(227 203 150 / 0.08), transparent 30%),
    radial-gradient(circle at var(--dienst-x3) var(--dienst-y3), rgb(138 104 49 / 0.22), transparent 36%);
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .dienst-schein {
    animation:
      dienst-fleck1 26s ease-in-out infinite,
      dienst-fleck2 31s ease-in-out infinite,
      dienst-fleck3 37s ease-in-out infinite;
  }
}
@keyframes dienst-fleck1 {
  0%, 100% { --dienst-x1: 72%; --dienst-y1: 40%; }
  33% { --dienst-x1: 58%; --dienst-y1: 62%; }
  66% { --dienst-x1: 84%; --dienst-y1: 28%; }
}
@keyframes dienst-fleck2 {
  0%, 100% { --dienst-x2: 30%; --dienst-y2: 70%; }
  50% { --dienst-x2: 46%; --dienst-y2: 35%; }
}
@keyframes dienst-fleck3 {
  0%, 100% { --dienst-x3: 88%; --dienst-y3: 80%; }
  40% { --dienst-x3: 66%; --dienst-y3: 88%; }
  75% { --dienst-x3: 94%; --dienst-y3: 55%; }
}
`;

/* ---------- 1. Hero ---------- */

function Hero() {
  return (
    <section className="relative isolate overflow-hidden" aria-labelledby="hero-titel">
      {/* weicher Messing-Schein hinter dem App-Nachbau */}
      <div aria-hidden className="absolute top-[18%] right-[-10%] -z-10 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(201_164_92/0.16),transparent)]" />
      <div className={cn(BREITE, "grid min-h-[100svh] grid-cols-1 items-center gap-16 pt-32 pb-20 sm:pt-36 xl:grid-cols-[1.15fr_0.85fr] xl:gap-8 xl:pt-40")}>
        <div className="@container relative max-w-[760px]">
          {/* Messing-Bogen hinter Badge und Überschrift (reines CSS, siehe SEITEN_CSS) */}
          <div aria-hidden className="dienst-bogen-rahmen">
            <div className="dienst-bogen">
              <div className="dienst-funke" />
            </div>
          </div>
          <Badge className="nacht-auftritt mb-[30px]">Software für Dienstleister</Badge>
          {/* --wort 7.2: „Dienstleister,“ muss auch in schmalen Spalten in eine Zeile passen */}
          <h1 id="hero-titel" className="nacht-h1 nacht-auftritt" style={{ animationDelay: "100ms", "--wort": 7.2 } as CSSProperties}>
            Die Software für Dienstleister, die deinen Arbeitsalltag <span className="nacht-gold dienst-schimmer">einfacher macht.</span>
          </h1>
          <p className="nacht-lede nacht-auftritt mt-[26px] max-w-[520px]" style={{ animationDelay: "220ms" }}>
            {siteConfig.name} vereint deine Büroaufgaben an einem zentralen Ort.
          </p>
          <NachtKnoepfe className="nacht-auftritt mt-[38px]" />
          <p className="nacht-auftritt mt-[22px] max-w-[460px] text-[13px] text-nacht-still" style={{ animationDelay: "380ms" }}>
            Ohne Anmeldung, ohne E-Mail. Nach 24 Stunden wird alles gelöscht. Unter 18? Dann nur mit Zustimmung deiner Eltern.
          </p>
        </div>

        {/* Blickfang: Nachbau der App mit Beispieldaten (Code, keine Bilddatei) */}
        <figure className="nacht-auftritt" style={{ animationDelay: "300ms" }}>
          <div aria-hidden className="relative">
            {/* Handy: nur das Handy – ein Computerfenster wäre bei 375 px nicht lesbar */}
            <div className="flex justify-center md:hidden">
              <Handy dunkel className="w-[248px]!">
                <GeldBildschirm />
              </Handy>
            </div>
            {/* Tablet und Computer: App-Fenster mit der Kundenliste, davor das Handy mit den Rechnungen */}
            <div className="relative mx-auto hidden max-w-2xl pb-10 md:block xl:max-w-none">
              {/* Fenster und Handy einzeln geneigt – das Teil unter der Maus richtet sich gerade (siehe SEITEN_CSS) */}
              <div className="dienst-neigung mr-16 overflow-hidden rounded-[22px] ring-1 ring-nacht-linie-stark xl:mr-10">
                <Fenster aktiv="Mehr" pfad="kunden" schmal>
                  <KundenInhalt />
                </Fenster>
              </div>
              <div className="dienst-neigung dienst-neigung-handy absolute right-0 bottom-0 z-10 xl:right-[-1.5rem]">
                <Handy dunkel className="w-[220px]!">
                  <GeldBildschirm />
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
    <section className={ABSCHNITT} aria-labelledby="kurz-titel">
      <div className={cn(BREITE, "grid gap-14 xl:grid-cols-[1.1fr_0.9fr] xl:items-center xl:gap-16")}>
        <div className="@container" data-rein>
          <Eyebrow nummer="01">Alles an einem Ort</Eyebrow>
          <h2 id="kurz-titel" className="nacht-h2" style={{ "--wort": 7.2 } as CSSProperties}>
            Eine Software für Dienstleister <span className="nacht-gold">statt vieler Programme.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">
            Für Selbstständige und Betriebe mit Team – ob Reinigung, Garten- und Landschaftsbau, Maler, Elektriker oder mobile Dienstleister.
          </p>
          <p className="mt-6 max-w-[560px] text-[15px] font-light text-nacht-leise">
            Alles Weitere zeigt dir die{" "}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Startseite ist ein eigenes Projekt (www.clavo.online): volles Laden statt <Link> */}
            <a href="/" className={LINK_HELL}>
              Startseite von {siteConfig.name}
            </a>
            . Du hast einen Handwerksbetrieb? Dann lies auch unsere Seite zur{" "}
            <Link href="/info/handwerkersoftware" className={LINK_HELL}>
              Handwerkersoftware
            </Link>
            .
          </p>
        </div>
        <div className="relative isolate" data-rein="1">
          <div aria-hidden className="dienst-glanz" />
          <div className="nacht-karte dienst-glanzkarte p-7 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="nacht-mono">Was {siteConfig.name} kann</p>
              <span className="nacht-pille whitespace-nowrap">Am Handy &amp; Computer</span>
            </div>
            <ul className="nacht-liste mt-8 flex flex-col gap-3.5 text-[15px] text-nacht-text/90 sm:text-base">
              {PUNKTE.map((p, i) => (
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
          <h2 id="faq-titel" className="nacht-h2" style={{ "--wort": 7.2 } as CSSProperties}>
            Fragen zur Software für <span className="nacht-gold">Dienstleister.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-3" data-rein="1">
          {FRAGEN.map(({ frage, text, antwort }) => (
            <details key={frage} name="faq" className="dienst-frage px-5 py-[18px] sm:px-7 sm:py-[22px]">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-5 [&::-webkit-details-marker]:hidden">
                <h3 className="min-w-0 text-lg font-normal tracking-[-0.02em] text-balance hyphens-auto sm:text-[21px]">{frage}</h3>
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
      <div aria-hidden className="dienst-schein" />
      <div className={cn(BREITE, "grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]")}>
        <div className="@container" data-rein>
          <Eyebrow nummer="03">Loslegen</Eyebrow>
          <h2 id="abschluss-titel" className="nacht-h2" style={{ "--wort": 6 } as CSSProperties}>
            Weniger Büroarbeit. <span className="nacht-gold">Mehr Zeit für dein Geschäft.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">Probier {siteConfig.name} aus – oder sieh dir auf der Startseite an, was {siteConfig.name} alles kann.</p>
          <NachtKnoepfe className="mt-[38px]" />
        </div>
        {/* Einziges Bild der Seite (ca. 42 KB). Datei liegt unter assetPrefix; next/image würde den Pfad der App-Zone nicht kennen */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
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
