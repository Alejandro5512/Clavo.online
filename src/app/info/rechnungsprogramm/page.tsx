import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { RechnungBild } from "@/components/website/bereiche";
import { GeldBildschirm, Handy } from "@/components/website/handy";
import { ABSCHNITT, Badge, BREITE, Eyebrow, NachtKnoepfe } from "@/components/website/nacht/nacht";
import { AUSPROBIEREN_LINK } from "@/config/links";
import { ASSET_PREFIX, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * SEO-Landingpage „Rechnungsprogramm“ (15.12.2026, Design „Nacht“ 17.12.2026) – https://www.clavo.online/info/rechnungsprogramm
 * Ziel: Wer bei Google „Rechnungsprogramm“ sucht, landet hier und geht weiter zum Ausprobieren oder zur Startseite.
 * Bewusst kurz (Wunsch der Betreiber): Hero · Kurzfassung · FAQ · Abschluss. Alles Weitere steht auf der Startseite.
 * Abgrenzung: /info/handwerkersoftware = Handwerksbetriebe; /info/software-fuer-dienstleister = Büroorganisation allgemein;
 * diese Seite = nur das Thema Rechnungen.
 * Clavo ist KEIN vollständiges Rechnungsprogramm: nur PDF-Rechnung aus dem Auftrag, „Bezahlt“ eintragen, Bereich „Geld“.
 * Nie E-Rechnung, Mahnwesen, Buchhaltung, Bankanbindung o. Ä. versprechen (siehe CLAUDE.md, Textregeln).
 * App-Ansichten sind Nachbauten (Code, keine Bilddateien) mit erfundenen, als „Beispiel“ markierten Daten.
 */

const ADRESSE = `${siteConfig.websiteUrl}/info/rechnungsprogramm`;
const TITEL = "Rechnungsprogramm für Selbstständige | Clavo";
const BESCHREIBUNG =
  "Rechnungsprogramm für Selbstständige und Dienstleister: Rechnung als PDF aus dem Auftrag, offene und bezahlte Rechnungen im Blick. Probier Clavo aus.";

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
    frage: "Was ist ein Rechnungsprogramm?",
    text: "Ein Rechnungsprogramm – auch Rechnungssoftware genannt – hilft dir, Rechnungen zu erstellen und im Blick zu behalten, welche noch offen und welche bezahlt sind. Du musst sie nicht mehr von Hand oder in einer Tabelle zusammenbauen.",
  },
  {
    frage: "Was sollte ein gutes Rechnungsprogramm können?",
    text: "Das hängt von deiner Arbeit ab. Hilfreich ist, wenn Rechnung, Kunde und Auftrag zusammenhängen und du siehst, was noch offen ist. Genau das deckt Clavo ab: die Rechnung als PDF direkt aus dem Auftrag und den Überblick über offene und bezahlte Rechnungen.",
  },
  {
    frage: "Kann ich mit Clavo meine Rechnungen verwalten?",
    text: "Ja. Im Bereich „Geld“ siehst du deine offenen und bezahlten Rechnungen. Ist die Überweisung da, trägst du mit einem Tipp „Bezahlt“ ein. Die Rechnung verschickst du selbst – Clavo sendet nichts von allein.",
  },
  {
    frage: "Ist Clavo als Rechnungsprogramm für Selbstständige geeignet?",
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

export default function RechnungsprogrammSeite() {
  return (
    <div data-seite-rechnungsprogramm>
      {/* Strukturierte Daten für Google: nur die FAQ, die unten auf der Seite steht. Kein ausführbares Skript. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_DATEN).replace(/</g, "\\u003c") }} />
      {/* Eigene Effekte dieser Seite – reines CSS, nur Farben aus dem Design „Nacht“ */}
      <style href="rechnungsprogramm-effekte" precedence="default">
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
 * 0. Rechnung und Handy im Hero einzeln geneigt; das Teil unter der Maus richtet sich gerade.
 * 1. Messing-Bogen hinter der Überschrift (Idee „Eclipse Ring“): großer, leerer Kreis, nur die Oberkante leuchtet.
 * 2. Leuchtrand um die Karte „Was Clavo kann“ (Idee „Glowcard“): Messing-Verlauf als Rand, weicher Schein dahinter.
 * 3. Lichtkante an den FAQ-Fragen (Idee „Glassribbon“): hauchdünner Rand, leuchtet oben und unten, verschwindet zur Mitte.
 * 4. Wandernder Messing-Schein im Abschluss (Idee „Borderless“): drei weiche Lichtflecken ziehen langsam umher –
 *    nur mit Maus (Computer); am Handy steht der Schein still, das spart Akku.
 * 5. Lichtfunke, der alle 9 Sekunden über den Messing-Bogen läuft.
 * 6. Glanz, der alle 10 Sekunden über „einfachere Büroorganisation.“ streicht.
 * 7. Die Punkte in „Was Clavo kann“ erscheinen nacheinander, sobald die Karte ins Bild kommt. */
const SEITEN_CSS = `
/* App-Nachbau im Hero: Rechnung und Handy einzeln leicht geneigt; nur das Teil unter der Maus richtet sich gerade
   und hebt sich etwas an (nur mit Maus – am Handy gibt es kein Überfahren) */
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .rechnung-neigung {
    transform: perspective(1400px) rotateY(-9deg) rotateX(4deg);
    transform-origin: 50% 50%;
    transition: transform 0.9s var(--nacht-weich);
  }
  .rechnung-neigung-handy {
    transform: perspective(1000px) rotateY(-14deg) rotateX(5deg);
    transform-origin: 100% 100%;
  }
  .rechnung-neigung:hover {
    transform: perspective(1400px) rotateY(0deg) rotateX(0deg) translateY(-6px);
  }
}
/* 1. Messing-Bogen */
.rechnung-bogen-rahmen {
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
.rechnung-bogen {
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
  .rechnung-bogen {
    animation:
      rechnung-bogen-auf 1.6s var(--nacht-weich) both,
      rechnung-bogen-atmen 8s ease-in-out 1.6s infinite;
  }
}
@keyframes rechnung-bogen-auf {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(36px);
  }
}
@keyframes rechnung-bogen-atmen {
  50% {
    opacity: 0.7;
  }
}
/* Lichtfunke: ein heller Punkt läuft alle paar Sekunden über den Bogen (Drehung = günstig, auch am Handy) */
.rechnung-funke {
  position: absolute;
  inset: -1.5px;
  border-radius: 50%;
  filter: drop-shadow(0 0 3px var(--color-nacht-text)) drop-shadow(0 0 14px var(--color-nacht-messing));
  opacity: 0;
}
.rechnung-funke::before {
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
  .rechnung-funke {
    will-change: transform, opacity;
    animation: rechnung-funke 9s ease-in-out 2.2s infinite;
  }
}
@keyframes rechnung-funke {
  0% { transform: rotate(-42deg); opacity: 0; }
  6% { opacity: 1; }
  34% { opacity: 1; }
  40%, 100% { transform: rotate(42deg); opacity: 0; }
}

/* Glanz, der alle paar Sekunden über den goldenen Teil der H1 streicht */
@media (prefers-reduced-motion: no-preference) {
  .nacht-gold.rechnung-schimmer {
    background-image:
      linear-gradient(100deg, transparent 42%, rgb(255 250 238 / 0.85) 50%, transparent 58%),
      var(--nacht-verlauf);
    background-size: 250% 100%, 100% 100%;
    background-repeat: no-repeat;
    background-position: 130% 0, 0 0;
    animation: rechnung-schimmer 10s ease-in-out 1.8s infinite;
  }
}
@keyframes rechnung-schimmer {
  0% { background-position: 130% 0, 0 0; }
  22%, 100% { background-position: -30% 0, 0 0; }
}

/* Punkte der Karte erscheinen nacheinander, sobald die Karte ins Bild kommt (zeitbasiert) */
@media (prefers-reduced-motion: no-preference) {
  [data-nacht][data-bereit] .rechnung-glanzkarte .nacht-liste > li {
    transition:
      opacity 0.7s var(--nacht-weich),
      transform 0.7s var(--nacht-weich);
    transition-delay: calc(var(--rein-folge, 0) * 90ms + 350ms + var(--punkt, 0) * 110ms);
  }
  [data-nacht][data-bereit] [data-rein]:not([data-sichtbar]) .rechnung-glanzkarte .nacht-liste > li {
    opacity: 0;
    transform: translateX(-12px);
  }
}

/* 2. Leuchtrand um die Karte */
.rechnung-glanz {
  position: absolute;
  inset: 8% 6%;
  z-index: -1;
  border-radius: 40px;
  background: linear-gradient(137deg, var(--color-nacht-messing-hell), var(--color-nacht-messing-tief) 55%, transparent);
  filter: blur(48px);
  opacity: 0.28;
  pointer-events: none;
}
.nacht-karte.rechnung-glanzkarte {
  border: 1.5px solid transparent;
  background:
    radial-gradient(60% 50% at 100% 0%, rgb(160 124 62 / 0.16), transparent 70%) padding-box,
    linear-gradient(180deg, rgb(255 255 255 / 0.035), rgb(255 255 255 / 0.012)) padding-box,
    linear-gradient(#0b0907, #0b0907) padding-box,
    linear-gradient(137deg, var(--color-nacht-messing-hell), rgb(201 164 92 / 0.35) 45%, rgb(244 239 231 / 0.08)) border-box;
}

/* 3. Lichtkante an den FAQ-Fragen */
.rechnung-frage {
  position: relative;
  border-radius: 20px;
  background: rgb(255 255 255 / 0.02);
  transition: background-color 0.3s;
}
.rechnung-frage::before {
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
.rechnung-frage[open] {
  background: rgb(255 255 255 / 0.035);
}
.rechnung-frage[open]::before {
  opacity: 1;
}
@media (hover: hover) {
  .rechnung-frage:hover::before {
    opacity: 1;
  }
}

/* 4. Wandernder Messing-Schein im Abschluss */
@property --rechnung-x1 { syntax: "<percentage>"; inherits: false; initial-value: 72%; }
@property --rechnung-y1 { syntax: "<percentage>"; inherits: false; initial-value: 40%; }
@property --rechnung-x2 { syntax: "<percentage>"; inherits: false; initial-value: 30%; }
@property --rechnung-y2 { syntax: "<percentage>"; inherits: false; initial-value: 70%; }
@property --rechnung-x3 { syntax: "<percentage>"; inherits: false; initial-value: 88%; }
@property --rechnung-y3 { syntax: "<percentage>"; inherits: false; initial-value: 80%; }
.rechnung-schein {
  position: absolute;
  inset: 0;
  z-index: -10;
  pointer-events: none;
  background-image:
    radial-gradient(circle at var(--rechnung-x1) var(--rechnung-y1), rgb(201 164 92 / 0.2), transparent 34%),
    radial-gradient(circle at var(--rechnung-x2) var(--rechnung-y2), rgb(227 203 150 / 0.08), transparent 30%),
    radial-gradient(circle at var(--rechnung-x3) var(--rechnung-y3), rgb(138 104 49 / 0.22), transparent 36%);
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .rechnung-schein {
    animation:
      rechnung-fleck1 26s ease-in-out infinite,
      rechnung-fleck2 31s ease-in-out infinite,
      rechnung-fleck3 37s ease-in-out infinite;
  }
}
@keyframes rechnung-fleck1 {
  0%, 100% { --rechnung-x1: 72%; --rechnung-y1: 40%; }
  33% { --rechnung-x1: 58%; --rechnung-y1: 62%; }
  66% { --rechnung-x1: 84%; --rechnung-y1: 28%; }
}
@keyframes rechnung-fleck2 {
  0%, 100% { --rechnung-x2: 30%; --rechnung-y2: 70%; }
  50% { --rechnung-x2: 46%; --rechnung-y2: 35%; }
}
@keyframes rechnung-fleck3 {
  0%, 100% { --rechnung-x3: 88%; --rechnung-y3: 80%; }
  40% { --rechnung-x3: 66%; --rechnung-y3: 88%; }
  75% { --rechnung-x3: 94%; --rechnung-y3: 55%; }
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
          <div aria-hidden className="rechnung-bogen-rahmen">
            <div className="rechnung-bogen">
              <div className="rechnung-funke" />
            </div>
          </div>
          <Badge className="nacht-auftritt mb-[30px]">Rechnungsprogramm</Badge>
          {/* --wort: „Rechnungsprogramm“ ist das längste Wort (gemessen 9.1 em) – so passt es auch bei 375 px in eine Zeile */}
          <h1 id="hero-titel" className="nacht-h1 nacht-auftritt" style={{ animationDelay: "100ms", "--wort": 9.3 } as CSSProperties}>
            Dein Rechnungsprogramm für eine <span className="nacht-gold rechnung-schimmer">einfachere Büroorganisation.</span>
          </h1>
          <p className="nacht-lede nacht-auftritt mt-[26px] max-w-[520px]" style={{ animationDelay: "220ms" }}>
            {siteConfig.name} hilft dir, Rechnungen und die Büroarbeit drumherum an einem Ort zu erledigen.
          </p>
          <NachtKnoepfe className="nacht-auftritt mt-[38px]" />
          <p className="nacht-auftritt mt-[22px] max-w-[460px] text-[13px] text-nacht-still" style={{ animationDelay: "380ms" }}>
            Ohne Anmeldung, ohne E-Mail. Nach 24 Stunden wird alles gelöscht. Unter 18? Dann nur mit Zustimmung deiner Eltern.
          </p>
        </div>

        {/* Blickfang: Nachbau der App mit Beispieldaten (Code, keine Bilddatei) */}
        <figure className="nacht-auftritt" style={{ animationDelay: "300ms" }}>
          {/* Rechnung und Handy neigen sich jeweils einzeln: Maus über der Rechnung → nur die Rechnung richtet sich gerade, über dem Handy → nur das Handy */}
          <div aria-hidden className="relative">
            {/* Handy: nur der Bereich „Geld“ – zwei Ansichten wären bei 375 px nicht lesbar */}
            {/* zoom verkleinert das ganze Beispiel-Handy samt Schrift gleichmäßig – so muss man am Handy nicht weit scrollen */}
            <div className="flex justify-center [zoom:0.7] md:hidden">
              <Handy dunkel className="w-[220px]!">
                <GeldBildschirm />
              </Handy>
            </div>
            {/* Tablet und Computer: Rechnung aus dem Auftrag, davor das Handy mit „Geld“.
                pt-28: Die Rechnung ist niedriger als das Handy – so ragt das Handy nicht über den Text darüber. */}
            <div className="relative mx-auto hidden max-w-2xl pb-10 md:block xl:max-w-none">
              <div className="mr-40 max-w-md pt-28 xl:mr-28">
                {/* Rechnung in Nacht-Tönen statt weiß: Farben nur hier umgestellt, der Baustein bleibt für die Startseite unverändert */}
                <div className="rechnung-neigung overflow-hidden rounded-[22px] ring-1 ring-nacht-linie-stark [--color-ink-muted:var(--color-nacht-leise)] [--color-ink:var(--color-nacht-text)] [--color-line:var(--color-nacht-linie-stark)] [--color-surface-muted:rgb(244_239_231/0.05)] [--color-surface:var(--color-nacht-flaeche)]">
                  <RechnungBild />
                </div>
              </div>
              <div className="rechnung-neigung rechnung-neigung-handy absolute right-0 bottom-0 z-10 xl:right-[-1.5rem]">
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
  "Auftrag „fertig melden“ – daraus die Rechnung als PDF",
  "Kundenliste mit Adresse und deine Leistungen mit Preisen",
  "Bereich „Geld“: offene und bezahlte Rechnungen im Blick",
  "Überweisung da? Mit einem Tipp „Bezahlt“ eintragen",
  "Läuft im Browser – gemacht fürs Handy",
] as const;

function Kurzfassung() {
  return (
    <section className={ABSCHNITT} aria-labelledby="kurz-titel">
      <div className={cn(BREITE, "grid gap-14 xl:grid-cols-[1.1fr_0.9fr] xl:items-center xl:gap-16")}>
        <div className="@container" data-rein>
          <Eyebrow nummer="01">Rechnungsverwaltung</Eyebrow>
          <h2 id="kurz-titel" className="nacht-h2" style={{ "--wort": 8.8 } as CSSProperties}>
            Rechnungen schreiben und verwalten – <span className="nacht-gold">ohne Programm-Wechsel.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">
            Rechnungen von Hand, ein Programm für Rechnungen und ein anderes für Kunden, Daten mehrfach eintragen – und trotzdem fehlt der Überblick, was noch offen ist. Das macht{" "}
            {siteConfig.name} einfacher.
          </p>
          <p className="mt-5 max-w-[560px] font-light text-nacht-leise">
            Ein Rechnungsprogramm für Gründer, Freelancer, Dienstleister und Handwerker – von Selbstständigen bis zu Betrieben mit Team.
          </p>
          <p className="mt-5 max-w-[560px] font-light text-nacht-leise">
            Alles Weitere zeigt dir die{" "}
            {/* Startseite ist ein eigenes Projekt (www.clavo.online): volle Adresse, kein <Link> */}
            <a href={`${siteConfig.websiteUrl}/`} className={LINK_HELL}>
              Startseite von {siteConfig.name}
            </a>
            . Mehr zur Büroorganisation insgesamt findest du bei{" "}
            <Link href="/info/software-fuer-dienstleister" className={LINK_HELL}>
              Software für Dienstleister
            </Link>
            , für Handwerksbetriebe bei{" "}
            <Link href="/info/handwerkersoftware" className={LINK_HELL}>
              Handwerkersoftware
            </Link>
            .
          </p>
        </div>
        <div className="relative isolate" data-rein="1">
          <div aria-hidden className="rechnung-glanz" />
          <div className="nacht-karte rechnung-glanzkarte p-7 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="nacht-mono">Was {siteConfig.name} kann</p>
            <span className="nacht-pille whitespace-nowrap">Rechnung als PDF</span>
          </div>
          <ul className="nacht-liste mt-8 flex flex-col gap-3.5 text-[15px] text-nacht-text/90 sm:text-base">
            {PUNKTE.map((p, i) => (
              <li key={p} style={{ "--punkt": i } as CSSProperties}>
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-8 border-t border-nacht-linie pt-5 text-sm font-light text-nacht-leise">
            Die Rechnung verschickst du selbst – {siteConfig.name} sendet nichts von allein.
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
          <h2 id="faq-titel" className="nacht-h2" style={{ "--wort": 9.45 } as CSSProperties}>
            Fragen zum <span className="nacht-gold">Rechnungsprogramm.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-3" data-rein="1">
          {FRAGEN.map(({ frage, text, antwort }) => (
            <details key={frage} name="faq" className="rechnung-frage px-5 py-[18px] sm:px-7 sm:py-[22px]">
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
      <div aria-hidden className="rechnung-schein" />
      <div className={cn(BREITE, "grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]")}>
        <div className="@container" data-rein>
          <Eyebrow nummer="03">Loslegen</Eyebrow>
          <h2 id="abschluss-titel" className="nacht-h2" style={{ "--wort": 8.6 } as CSSProperties}>
            Rechnungen und Büroorganisation <span className="nacht-gold">einfacher erledigen.</span>
          </h2>
          <p className="nacht-lede mt-[22px]">Probier {siteConfig.name} mit Beispieldaten aus – alles Weitere zeigt dir die Startseite.</p>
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
          className="web-schweben mx-auto w-28 max-w-full drop-shadow-[0_40px_50px_rgb(0_0_0/0.7)] sm:w-60 lg:w-full lg:max-w-xs"
        />
      </div>
    </section>
  );
}
