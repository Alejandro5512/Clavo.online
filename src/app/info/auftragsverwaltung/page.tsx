import { Home } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Fenster, TermineInhalt } from "@/components/website/app-fenster";
import { Handy, HeuteBildschirm } from "@/components/website/handy";
import { ABSCHNITT, Badge, BREITE, Eyebrow, NachtKnoepfe } from "@/components/website/nacht/nacht";
import { AUSPROBIEREN_LINK } from "@/config/links";
import { ASSET_PREFIX, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * SEO-Landingpage „Auftragsverwaltung“ (15.12.2026, Design „Nacht“ 17.12.2026) – https://www.clavo.online/info/auftragsverwaltung
 * Ziel: Wer bei Google „Auftragsverwaltung“ sucht, landet hier und geht weiter zum Ausprobieren oder zur Startseite.
 * Bewusst kurz: Hero · Kurzfassung · FAQ · Abschluss. Alles Weitere steht auf der Startseite.
 * Abgrenzung: /info/handwerkersoftware = Handwerksbetriebe; /info/software-fuer-dienstleister = Büroorganisation allgemein;
 * /info/rechnungsprogramm = Rechnungen; diese Seite = nur Aufträge (Anfrage → Termin → „fertig“).
 * Nur echte Funktionen (Stand Startseite 14.12.2026): Anfrage wird Auftrag, Termin mit Zusage des Kunden, „fertig melden“,
 * Rechnung als PDF, Auftragsliste, „Heute“, Kundenliste, Anfrage-Link/QR-Code. Nie Aufgabenlisten für Mitarbeiter,
 * Zeiterfassung, Material, Dokumente am Auftrag, Angebote o. Ä. versprechen (siehe CLAUDE.md, Textregeln).
 * App-Ansichten sind Nachbauten (Code, keine Bilddateien) mit erfundenen, als „Beispiel“ markierten Daten.
 */

const ADRESSE = `${siteConfig.websiteUrl}/info/auftragsverwaltung`;
const TITEL = "Auftragsverwaltung für Handwerk & Dienstleister | Clavo";
const BESCHREIBUNG =
  "Auftragsverwaltung für Handwerker und Dienstleister: Anfrage wird Auftrag, Termin mit Zusage, fertig melden, Rechnung als PDF. Probier Clavo aus.";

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

/** Startseite: immer fest auf www.clavo.online (eigenes Projekt), nicht auf clavo.online */
const STARTSEITE = `${siteConfig.websiteUrl}/`;

/** Textlinks: Elfenbein mit Messing-Unterstrich (Messing nie als Textfarbe) */
const LINK_HELL = "text-nacht-text underline decoration-nacht-messing underline-offset-[3px] hover:decoration-nacht-text";

/* ---------- FAQ (steht genau so auf der Seite und in den strukturierten Daten) ---------- */

const FRAGEN: { frage: string; text: string; antwort?: ReactNode }[] = [
  {
    frage: "Was ist eine Auftragsverwaltung?",
    text: "Eine Auftragsverwaltung – auch Auftragsmanagement genannt – hält fest, welche Aufträge du hast, für welchen Kunden, wann sie dran sind und was schon erledigt ist. So suchst du das nicht mehr auf Zetteln, in Tabellen oder in mehreren Programmen zusammen.",
  },
  {
    frage: "Was sollte eine gute Auftragsverwaltung können?",
    text: "Das hängt von deiner Arbeit ab. Hilfreich ist, wenn Anfrage, Kunde, Termin und Rechnung zusammenhängen und du siehst, was noch offen ist. Genau das deckt Clavo ab: Aus der Anfrage wird der Auftrag, du schlägst einen Termin vor, meldest die Arbeit fertig und schreibst daraus die Rechnung als PDF.",
  },
  {
    frage: "Kann ich mit Clavo meine Kunden und Aufträge organisieren?",
    text: "Ja. Deine Kunden stehen mit Adresse in einer Kundenliste, alle Aufträge – offen und erledigt – in einer Liste. Unter „Heute“ siehst du, was zu tun ist und welcher Einsatz ansteht. Texte an deine Kunden bereitet Clavo vor, senden tust du selbst.",
  },
  {
    frage: "Ist Clavo für Handwerker und Dienstleister geeignet?",
    text: "Ja – von Selbstständigen bis zu Betrieben mit Team, etwa im Garten- und Landschaftsbau, als Maler, Elektriker oder in der Reinigung. Über „Clavo jetzt ausprobieren“ bekommst du einen eigenen Probe-Betrieb mit Beispieldaten, ohne Anmeldung. Nach 24 Stunden wird alles gelöscht.",
    antwort: (
      <>
        Ja – von Selbstständigen bis zu Betrieben mit Team, etwa im Garten- und Landschaftsbau, als Maler, Elektriker oder in der Reinigung. Über{" "}
        <a href={AUSPROBIEREN_LINK} className={LINK_HELL}>
          „Clavo jetzt ausprobieren“
        </a>{" "}
        bekommst du einen eigenen Probe-Betrieb mit Beispieldaten, ohne Anmeldung. Nach 24 Stunden wird alles gelöscht.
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

export default function AuftragsverwaltungSeite() {
  return (
    <div data-seite-auftragsverwaltung>
      {/* Strukturierte Daten für Google: nur die FAQ, die unten auf der Seite steht. Kein ausführbares Skript. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_DATEN).replace(/</g, "\\u003c") }} />
      {/* Eigene Effekte dieser Seite – reines CSS, nur Farben aus dem Design „Nacht“ */}
      <style href="auftragsverwaltung-effekte" precedence="default">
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
 * 6. Glanz, der alle 10 Sekunden über „– mit Clavo.“ in der H1 streicht.
 * 7. Die Punkte in „Was Clavo kann“ erscheinen nacheinander – jeder, sobald er selbst ins Bild kommt.
 * 8. PC-Fenster und Handy im Hero neigen sich einzeln; nur das Gerät unter der Maus richtet sich gerade. */
const SEITEN_CSS = `
/* 1. Messing-Bogen */
.auftrag-bogen-rahmen {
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
.auftrag-bogen {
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
  .auftrag-bogen {
    animation:
      auftrag-bogen-auf 1.6s var(--nacht-weich) both,
      auftrag-bogen-atmen 8s ease-in-out 1.6s infinite;
  }
}
@keyframes auftrag-bogen-auf {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(36px);
  }
}
@keyframes auftrag-bogen-atmen {
  50% {
    opacity: 0.7;
  }
}
/* Lichtfunke: ein heller Punkt läuft alle paar Sekunden über den Bogen (Drehung = günstig, auch am Handy) */
.auftrag-funke {
  position: absolute;
  inset: -1.5px;
  border-radius: 50%;
  filter: drop-shadow(0 0 3px var(--color-nacht-text)) drop-shadow(0 0 14px var(--color-nacht-messing));
  opacity: 0;
}
.auftrag-funke::before {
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
  .auftrag-funke {
    will-change: transform, opacity;
    animation: auftrag-funke 9s ease-in-out 2.2s infinite;
  }
}
@keyframes auftrag-funke {
  0% { transform: rotate(-42deg); opacity: 0; }
  6% { opacity: 1; }
  34% { opacity: 1; }
  40%, 100% { transform: rotate(42deg); opacity: 0; }
}

/* Glanz, der alle paar Sekunden über „– mit Clavo.“ in der H1 streicht */
@media (prefers-reduced-motion: no-preference) {
  .nacht-gold.auftrag-schimmer {
    background-image:
      linear-gradient(100deg, transparent 42%, rgb(255 250 238 / 0.85) 50%, transparent 58%),
      var(--nacht-verlauf);
    background-size: 250% 100%, 100% 100%;
    background-repeat: no-repeat;
    background-position: 130% 0, 0 0;
    animation: auftrag-schimmer 10s ease-in-out 1.8s infinite;
  }
}
@keyframes auftrag-schimmer {
  0% { background-position: 130% 0, 0 0; }
  22%, 100% { background-position: -30% 0, 0 0; }
}

/* Punkte erscheinen nacheinander (zeitbasiert). Jeder Punkt hat ein eigenes data-rein und startet erst, wenn ER ins Bild kommt –
   sonst wären die unteren Punkte am Handy schon fertig eingeblendet, bevor man sie sieht. */
@media (prefers-reduced-motion: no-preference) {
  /* Übergang nur beim Hereinkommen – das Verstecken beim Laden passiert sofort (sonst blenden die Punkte erst langsam aus) */
  [data-nacht][data-bereit] .auftrag-glanzkarte .nacht-liste > li[data-rein]:not([data-sichtbar]) {
    transition: none;
  }
  [data-nacht][data-bereit] .auftrag-glanzkarte .nacht-liste > li[data-rein][data-sichtbar] {
    transition:
      opacity 0.7s var(--nacht-weich),
      transform 0.7s var(--nacht-weich);
    transition-delay: calc(250ms + var(--punkt, 0) * 140ms);
  }
  [data-nacht][data-bereit] .auftrag-glanzkarte .nacht-liste > li[data-rein]:not([data-sichtbar]) {
    opacity: 0;
    transform: translateX(-14px);
  }
}

/* App-Nachbau im Hero: PC-Fenster und Handy neigen sich einzeln. Nur das Gerät unter der Maus richtet sich gerade
   (nur mit Maus; am Handy-Bildschirm und bei „Bewegung reduzieren“ keine Neigung). */
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .auftrag-neigung {
    transform: perspective(1400px) rotateY(-9deg) rotateX(4deg);
    transform-origin: 50% 50%;
    transition: transform 0.9s var(--nacht-weich);
  }
  .auftrag-neigung-handy {
    transform: perspective(1000px) rotateY(-14deg) rotateX(5deg);
    transform-origin: 100% 100%;
  }
  .auftrag-neigung:hover {
    transform: perspective(1400px) rotateY(0deg) rotateX(0deg) translateY(-6px);
  }
}

/* 2. Leuchtrand um die Karte */
.auftrag-glanz {
  position: absolute;
  inset: 8% 6%;
  z-index: -1;
  border-radius: 40px;
  background: linear-gradient(137deg, var(--color-nacht-messing-hell), var(--color-nacht-messing-tief) 55%, transparent);
  filter: blur(48px);
  opacity: 0.28;
  pointer-events: none;
}
.nacht-karte.auftrag-glanzkarte {
  border: 1.5px solid transparent;
  background:
    radial-gradient(60% 50% at 100% 0%, rgb(160 124 62 / 0.16), transparent 70%) padding-box,
    linear-gradient(180deg, rgb(255 255 255 / 0.035), rgb(255 255 255 / 0.012)) padding-box,
    linear-gradient(#0b0907, #0b0907) padding-box,
    linear-gradient(137deg, var(--color-nacht-messing-hell), rgb(201 164 92 / 0.35) 45%, rgb(244 239 231 / 0.08)) border-box;
}

/* 3. Lichtkante an den FAQ-Fragen */
.auftrag-frage {
  position: relative;
  border-radius: 20px;
  background: rgb(255 255 255 / 0.02);
  transition: background-color 0.3s;
}
.auftrag-frage::before {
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
.auftrag-frage[open] {
  background: rgb(255 255 255 / 0.035);
}
.auftrag-frage[open]::before {
  opacity: 1;
}
@media (hover: hover) {
  .auftrag-frage:hover::before {
    opacity: 1;
  }
}

/* 4. Wandernder Messing-Schein im Abschluss */
@property --auftrag-x1 { syntax: "<percentage>"; inherits: false; initial-value: 72%; }
@property --auftrag-y1 { syntax: "<percentage>"; inherits: false; initial-value: 40%; }
@property --auftrag-x2 { syntax: "<percentage>"; inherits: false; initial-value: 30%; }
@property --auftrag-y2 { syntax: "<percentage>"; inherits: false; initial-value: 70%; }
@property --auftrag-x3 { syntax: "<percentage>"; inherits: false; initial-value: 88%; }
@property --auftrag-y3 { syntax: "<percentage>"; inherits: false; initial-value: 80%; }
.auftrag-schein {
  position: absolute;
  inset: 0;
  z-index: -10;
  pointer-events: none;
  background-image:
    radial-gradient(circle at var(--auftrag-x1) var(--auftrag-y1), rgb(201 164 92 / 0.2), transparent 34%),
    radial-gradient(circle at var(--auftrag-x2) var(--auftrag-y2), rgb(227 203 150 / 0.08), transparent 30%),
    radial-gradient(circle at var(--auftrag-x3) var(--auftrag-y3), rgb(138 104 49 / 0.22), transparent 36%);
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .auftrag-schein {
    animation:
      auftrag-fleck1 26s ease-in-out infinite,
      auftrag-fleck2 31s ease-in-out infinite,
      auftrag-fleck3 37s ease-in-out infinite;
  }
}
@keyframes auftrag-fleck1 {
  0%, 100% { --auftrag-x1: 72%; --auftrag-y1: 40%; }
  33% { --auftrag-x1: 58%; --auftrag-y1: 62%; }
  66% { --auftrag-x1: 84%; --auftrag-y1: 28%; }
}
@keyframes auftrag-fleck2 {
  0%, 100% { --auftrag-x2: 30%; --auftrag-y2: 70%; }
  50% { --auftrag-x2: 46%; --auftrag-y2: 35%; }
}
@keyframes auftrag-fleck3 {
  0%, 100% { --auftrag-x3: 88%; --auftrag-y3: 80%; }
  40% { --auftrag-x3: 66%; --auftrag-y3: 88%; }
  75% { --auftrag-x3: 94%; --auftrag-y3: 55%; }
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
          <div aria-hidden className="auftrag-bogen-rahmen">
            <div className="auftrag-bogen">
              <div className="auftrag-funke" />
            </div>
          </div>
          <Badge className="nacht-auftritt mb-[30px]">Auftragsverwaltung</Badge>
          {/* --wort 9.2: „Auftragsverwaltung“ passt so auch bei 375 px in eine Zeile */}
          <h1 id="hero-titel" className="nacht-h1 nacht-auftritt" style={{ animationDelay: "100ms", "--wort": 9.2 } as CSSProperties}>
            Auftragsverwaltung leicht gemacht <span className="nacht-gold auftrag-schimmer">– mit {siteConfig.name}.</span>
          </h1>
          <p className="nacht-lede nacht-auftritt mt-[26px] max-w-[520px]" style={{ animationDelay: "220ms" }}>
            {siteConfig.name} hilft dir, Aufträge und die Büroarbeit drumherum an einem Ort zu organisieren.
          </p>
          <div className="nacht-auftritt mt-[38px] flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap" style={{ animationDelay: "300ms" }}>
            <a href={AUSPROBIEREN_LINK} className="nacht-knopf nacht-knopf-gold">
              {siteConfig.name} jetzt ausprobieren <span aria-hidden className="nacht-pfeil">→</span>
            </a>
            <a href={STARTSEITE} className="nacht-knopf nacht-knopf-glas">
              <Home aria-hidden className="size-4" />
              Zur Startseite
            </a>
          </div>
          <p className="nacht-auftritt mt-[22px] max-w-[460px] text-[13px] text-nacht-still" style={{ animationDelay: "380ms" }}>
            Ohne Anmeldung, ohne E-Mail. Nach 24 Stunden wird alles gelöscht. Unter 18? Dann nur mit Zustimmung deiner Eltern.
          </p>
        </div>

        {/* Blickfang: Nachbau der App mit Beispieldaten (Code, keine Bilddatei) */}
        <figure className="nacht-auftritt" style={{ animationDelay: "300ms" }}>
          {/* Jedes Gerät neigt sich einzeln und richtet sich nur selbst gerade, wenn die Maus darauf ist (auftrag-neigung, siehe SEITEN_CSS) */}
          <div aria-hidden className="relative">
            {/* Handy: nur „Heute“ – ein Computerfenster wäre bei 375 px nicht lesbar */}
            <div className="flex justify-center md:hidden">
              <div className="auftrag-neigung">
                <Handy dunkel className="w-[248px]!">
                  <HeuteBildschirm />
                </Handy>
              </div>
            </div>
            {/* Tablet und Computer: Termine (fest erst mit Zusage des Kunden), davor das Handy mit „Heute“ */}
            <div className="relative mx-auto hidden max-w-2xl pb-10 md:block xl:max-w-none">
              <div className="auftrag-neigung mr-16 overflow-hidden rounded-[22px] ring-1 ring-nacht-linie-stark xl:mr-10">
                <Fenster aktiv="Termine" pfad="termine" schmal>
                  <TermineInhalt />
                </Fenster>
              </div>
              <div className="auftrag-neigung auftrag-neigung-handy absolute right-0 bottom-0 z-10 xl:right-[-1.5rem]">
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

/* ---------- 2. Kurzfassung – nur echte Funktionen; Details stehen auf der Startseite ---------- */

const PUNKTE = [
  "Jede angenommene Anfrage wird zum Auftrag – auch über Anfrage-Link oder QR-Code",
  "Termin vorschlagen – fest wird er, wenn dein Kunde zustimmt",
  "Aufträge und Einsätze „fertig melden“ – daraus die Rechnung als PDF",
  "Alle Aufträge, offen und erledigt, in einer Liste – dazu deine Kunden mit Adresse",
  "„Heute“: was zu tun ist, welcher Einsatz ansteht, was noch offen ist",
] as const;

function Kurzfassung() {
  return (
    <section className={ABSCHNITT} aria-labelledby="kurz-titel">
      <div className={cn(BREITE, "grid gap-14 xl:grid-cols-[1.1fr_0.9fr] xl:items-center xl:gap-16")}>
        <div className="@container" data-rein>
          <Eyebrow nummer="01">Aufträge verwalten</Eyebrow>
          <h2 id="kurz-titel" className="nacht-h2" style={{ "--wort": 7.4 } as CSSProperties}>
            Alle Aufträge an einem Ort – <span className="nacht-gold">statt in vielen Programmen.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">
            Aufträge in verschiedenen Programmen, kein Überblick über laufende Arbeiten, Kundendaten verstreut, Termine extra geplant, Infos schwer wiederzufinden – und zu viel Zeit fürs Büro.
            So hilft dir {siteConfig.name} beim Auftragsmanagement.
          </p>
          <p className="mt-5 max-w-[560px] font-light text-nacht-leise">
            Eine Auftragsverwaltung für Handwerker und Dienstleister – ob Garten- und Landschaftsbau, Maler, Elektriker oder Reinigung, von Selbstständigen bis zu Betrieben mit Team.
          </p>
          <p className="mt-5 max-w-[560px] font-light text-nacht-leise">
            Alles Weitere zeigt dir die{" "}
            <a href={STARTSEITE} className={LINK_HELL}>
              Startseite von {siteConfig.name}
            </a>
            . Passend dazu:{" "}
            <Link href="/info/handwerkersoftware" className={LINK_HELL}>
              Handwerkersoftware
            </Link>
            ,{" "}
            <Link href="/info/software-fuer-dienstleister" className={LINK_HELL}>
              Software für Dienstleister
            </Link>{" "}
            und{" "}
            <Link href="/info/rechnungsprogramm" className={LINK_HELL}>
              Rechnungsprogramm
            </Link>
            .
          </p>
        </div>
        <div className="relative isolate" data-rein="1">
          <div aria-hidden className="auftrag-glanz" />
          <div className="nacht-karte auftrag-glanzkarte p-7 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="nacht-mono">Was {siteConfig.name} kann</p>
              <span className="nacht-pille whitespace-nowrap">Von der Anfrage bis „fertig“</span>
            </div>
            <ul className="nacht-liste mt-8 flex flex-col gap-3.5 text-[15px] text-nacht-text/90 sm:text-base">
              {PUNKTE.map((p, i) => (
                <li key={p} data-rein="" style={{ "--punkt": i } as CSSProperties}>
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-7 border-t border-nacht-linie pt-5 text-[14px] font-light text-nacht-leise">
              Läuft im Browser, gemacht fürs Handy. Texte an deine Kunden bereitet {siteConfig.name} vor – senden tust du selbst.
            </p>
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
          <h2 id="faq-titel" className="nacht-h2" style={{ "--wort": 9.2 } as CSSProperties}>
            Fragen zur <span className="nacht-gold">Auftragsverwaltung.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-3" data-rein="1">
          {FRAGEN.map(({ frage, text, antwort }) => (
            <details key={frage} name="faq" className="auftrag-frage px-5 py-[18px] sm:px-7 sm:py-[22px]">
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
      <div aria-hidden className="auftrag-schein" />
      <div className={cn(BREITE, "grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]")}>
        <div className="@container" data-rein>
          <Eyebrow nummer="03">Loslegen</Eyebrow>
          <h2 id="abschluss-titel" className="nacht-h2" style={{ "--wort": 7.4 } as CSSProperties}>
            Behalte deine Aufträge im Griff – <span className="nacht-gold">mit {siteConfig.name}.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">Von der Anfrage bis „fertig“ an einem Ort – probier {siteConfig.name} mit Beispieldaten aus.</p>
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
