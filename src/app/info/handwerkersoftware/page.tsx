import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  CalendarCheck,
  ClipboardList,
  Droplets,
  FileStack,
  Hammer,
  House,
  Inbox,
  KeyRound,
  LayoutGrid,
  Mail,
  MonitorSmartphone,
  Moon,
  Paintbrush,
  Plus,
  ReceiptText,
  Rocket,
  Route,
  Sparkles,
  Timer,
  Trees,
  UserRound,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { NailMark } from "@/components/ui/nail-mark";
import { Fenster, HeuteInhalt, KundenInhalt, TermineInhalt } from "@/components/website/app-fenster";
import { AnfrageBild, RechnungBild, UebersichtBild } from "@/components/website/bereiche";
import { AnfrageLinkBild, AuftragBild, LeistungenBild, NachrichtBild } from "@/components/website/funktions-bilder";
import { GeldBildschirm, Handy, HeuteBildschirm } from "@/components/website/handy";
import { AUSPROBIEREN_LINK, BETA_MAIL_LINK } from "@/config/links";
import { ASSET_PREFIX, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * SEO-Landingpage „Handwerkersoftware“ (15.12.2026) – https://clavo.online/info/handwerkersoftware
 * Für Besucher, die bei Google nach Software für ihren Handwerksbetrieb suchen.
 * Reihenfolge: Hero · Problem · Lösung · Vorteile · Funktionen (#funktionen) · Für wen · FAQ · Abschluss.
 * Bausteine und Stil der Startseite (src/components/website/). Alle App-Ansichten sind Nachbauten
 * mit erfundenen, als „Beispiel“ markierten Daten. Textregeln aus CLAUDE.md: „du“, keine Zahlen,
 * keine Preise, keine Garantien, nie „klein“, Clavo sendet nie selbst.
 */

const ADRESSE = `${siteConfig.url}/info/handwerkersoftware`;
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

/* ---------- gemeinsame Stile ---------- */

const UEBER = "text-sm font-semibold tracking-[0.14em] uppercase";
const H2 = "mt-3 font-display text-[2.125rem] hyphens-auto leading-[0.98] font-extrabold tracking-[-0.03em] text-balance sm:text-5xl lg:text-6xl";
const FOKUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-accent";
const HAUPTKNOPF = cn(
  "web-knopf inline-flex items-center justify-center gap-2 rounded-xl bg-primary font-semibold whitespace-nowrap text-on-primary hover:bg-primary-hover active:bg-primary-pressed",
  FOKUS,
);
const ZWEITKNOPF_DUNKEL = cn(
  "inline-flex items-center justify-center gap-2 rounded-xl border-2 border-web-werkstatt-linie font-semibold whitespace-nowrap text-web-werkstatt-text hover:border-web-werkstatt-text active:bg-web-werkstatt-hoch",
  FOKUS,
);

/* ---------- FAQ (steht genau so auf der Seite und in den strukturierten Daten) ---------- */

const LINK_HELL = "font-semibold text-web-papier-text underline decoration-web-papier-kante underline-offset-4 hover:decoration-web-papier-text";

const FRAGEN: { frage: string; text: string; antwort?: ReactNode }[] = [
  {
    frage: "Was ist eine Handwerkersoftware?",
    text: "Eine Handwerkersoftware ist ein Programm für die Büroarbeit in deinem Handwerksbetrieb: Anfragen, Kunden, Termine, Aufträge und Rechnungen. Statt Zetteln, Excel-Listen und mehreren Programmen hast du alles an einem Ort. Clavo ist so eine Software – gemacht fürs Handy, am Computer genauso nutzbar.",
  },
  {
    frage: "Welche Vorteile hat eine Handwerkersoftware?",
    text: "Du suchst weniger, weil alle Angaben zu Kunde und Auftrag zusammen liegen. Du siehst jederzeit, was offen ist und was als Nächstes ansteht. Und Schritte wie Termin vorschlagen oder Rechnung schreiben gehen leichter, weil die Angaben schon da sind.",
  },
  {
    frage: "Welche Software eignet sich für Selbstständige und Betriebe mit wenigen Mitarbeitern?",
    text: "Eine, die ohne lange Einarbeitung auskommt und am Handy funktioniert – denn Büroarbeit passiert oft zwischen zwei Einsätzen. Clavo ist dafür gemacht: kurze Schritte, große Knöpfe, alles auf Deutsch. Ob es zu deinem Betrieb passt, probierst du am besten selbst aus.",
  },
  {
    frage: "Kann ich mit Clavo meine Büroarbeit organisieren?",
    text: "Ja. Mit Clavo nimmst du Anfragen an, verwaltest deine Kunden, planst Termine mit Zusage deines Kunden, meldest Einsätze fertig und schreibst die Rechnung als PDF direkt aus dem Auftrag. Zahlungen trägst du mit einem Tipp als „Bezahlt“ ein. Texte an deine Kunden bereitet Clavo vor – senden tust du selbst.",
  },
  {
    frage: "Ist Clavo auch für Einzelunternehmer und Gründer geeignet?",
    text: "Ja. Clavo ist für Handwerk und Dienstleister gemacht – ob du gerade gründest, allein arbeitest oder ein Team führst. Gerade am Anfang hilft es, Anfragen, Kunden und Rechnungen von Beginn an an einem Ort zu haben.",
  },
  {
    frage: "Wie kann ich Clavo ausprobieren?",
    text: "Über „Clavo ausprobieren“ bekommst du einen eigenen Probe-Betrieb mit Beispieldaten – ohne Anmeldung und ohne E-Mail. Nach 24 Stunden wird alles gelöscht. Gefällt es dir, fragst du per E-Mail einen Beta-Platz an.",
    antwort: (
      <>
        Über{" "}
        <a href={AUSPROBIEREN_LINK} className={LINK_HELL}>
          „Clavo ausprobieren“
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
      <Probleme />
      <Loesung />
      <Vorteile />
      <Funktionen />
      <FuerWen />
      <Fragen />
      <Abschluss />
    </div>
  );
}

/* ---------- 1. Hero ---------- */

function Hero() {
  return (
    <section className="web-werkstatt web-lochwand relative isolate overflow-hidden" aria-labelledby="hero-titel">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-4 pt-12 pb-16 sm:px-6 sm:pt-16 xl:grid-cols-[1.05fr_0.95fr] xl:gap-10 lg:pt-20 lg:pb-24">
        <div>
          <p className="web-auftritt inline-flex items-center gap-2 rounded-full border border-web-werkstatt-linie px-3 py-1.5 text-sm text-web-werkstatt-text" style={{ animationDelay: "60ms" }}>
            <span aria-hidden className="size-2 rounded-full bg-web-messing" />
            Software für Handwerker
          </p>
          <h1
            id="hero-titel"
            className="web-auftritt mt-6 font-display text-[2.125rem] leading-[0.98] font-extrabold tracking-[-0.035em] text-balance hyphens-auto text-web-werkstatt-text sm:text-6xl"
            style={{ animationDelay: "120ms" }}
          >
            Die Handwerkersoftware, <span className="text-web-werkstatt-leise">die deinen Büroalltag einfacher macht.</span>
          </h1>
          <p className="web-auftritt mt-6 max-w-xl text-lg leading-relaxed text-pretty text-web-werkstatt-leise sm:text-xl" style={{ animationDelay: "200ms" }}>
            {siteConfig.name} hilft Handwerksbetrieben, Anfragen, Kunden, Termine und Rechnungen an einem Ort zu organisieren – am Handy und am Computer.
          </p>
          <div className="web-auftritt mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "280ms" }}>
            <a href={AUSPROBIEREN_LINK} className={cn(HAUPTKNOPF, "min-h-13 px-6 text-base")}>
              {siteConfig.name} jetzt ausprobieren
              <ArrowRight aria-hidden className="size-5" />
            </a>
            <a href="#funktionen" className={cn(ZWEITKNOPF_DUNKEL, "min-h-13 px-6 text-base")}>
              Funktionen entdecken
              <ArrowDown aria-hidden className="size-5" />
            </a>
          </div>
          <p className="web-auftritt mt-4 text-sm text-web-werkstatt-leise" style={{ animationDelay: "340ms" }}>
            Ohne Anmeldung, ohne E-Mail. Nach 24 Stunden wird alles gelöscht.
          </p>
        </div>

        {/* Blickfang: Nachbau der App mit Beispieldaten */}
        <figure>
          <div aria-hidden className="relative">
            <div className="absolute inset-x-[10%] top-[10%] -z-10 h-[75%] rounded-full bg-web-messing/20 blur-[90px]" />
            {/* Handy: nur das Handy – ein Computerfenster wäre bei 390 px nicht lesbar */}
            <div className="flex justify-center md:hidden">
              <Handy className="web-handy-rein">
                <HeuteBildschirm />
              </Handy>
            </div>
            {/* Tablet und Computer: App-Fenster, davor das Handy */}
            <div className="relative mx-auto hidden max-w-2xl pb-10 md:block xl:max-w-none">
              <div className="web-auftritt mr-16 xl:mr-10" style={{ animationDelay: "420ms" }}>
                <Fenster aktiv="Heute" pfad="heute" schmal>
                  <HeuteInhalt />
                </Fenster>
              </div>
              <Handy className="web-handy-rein absolute right-0 bottom-0 z-10 w-[220px]! xl:right-[-1.5rem]">
                <HeuteBildschirm />
              </Handy>
            </div>
          </div>
          <figcaption className="mt-4 text-center text-sm text-web-werkstatt-leise xl:text-left">Beispielansicht: Nachbau der App mit erfundenen Daten.</figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ---------- 2. Problem ---------- */

const PROBLEME = [
  {
    icon: FileStack,
    titel: "Zu viele Programme und Zettel",
    text: "Anfragen kommen per WhatsApp, Telefon und E-Mail, Kundendaten stehen in einer Excel-Liste, Notizen auf dem Block. Wer etwas sucht, muss an vielen Stellen schauen.",
  },
  {
    icon: ClipboardList,
    titel: "Unübersichtliche Aufträge",
    text: "Welcher Auftrag ist angenommen, welcher wartet noch, was ist schon erledigt? Ohne festen Platz behältst du das nur im Kopf.",
  },
  {
    icon: Moon,
    titel: "Büroarbeit am Abend",
    text: "Tagsüber bist du beim Kunden. Rückrufe, Termine und Rechnungen bleiben für den Feierabend liegen.",
  },
  {
    icon: CalendarCheck,
    titel: "Termine abstimmen",
    text: "Ein Vorschlag hin, eine Rückfrage her: Bis feststeht, wann du kommst, gehen oft etliche Nachrichten hin und her.",
  },
  {
    icon: ReceiptText,
    titel: "Rechnungen schreiben",
    text: "Kundendaten abtippen, Leistungen zusammensuchen, Vorlage anpassen – jede Rechnung fängt wieder fast von vorn an.",
  },
] as const;

function Probleme() {
  return (
    <section className="bg-page" aria-labelledby="problem-titel">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="max-w-3xl">
          <p className={cn(UEBER, "text-web-papier-leise")}>Kennst du das?</p>
          <h2 id="problem-titel" className={cn(H2, "text-web-papier-text")}>
            Das Problem im Handwerksalltag.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-pretty text-web-papier-leise">
            Die eigentliche Arbeit machst du gern. Was nervt, ist alles drumherum – verteilt auf Zettel, Postfächer und Listen.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {PROBLEME.map(({ icon: Icon, titel, text }) => (
            <li key={titel} className="web-rein rounded-[1.75rem] border border-web-papier-kante bg-web-papier p-6 sm:p-8">
              <span aria-hidden className="flex size-10 items-center justify-center rounded-xl bg-surface ring-1 ring-web-papier-kante">
                <Icon className="size-5 text-web-papier-text" />
              </span>
              <h3 className="mt-5 font-display text-xl leading-tight font-bold text-web-papier-text">{titel}</h3>
              <p className="mt-2 text-base leading-relaxed text-web-papier-leise">{text}</p>
            </li>
          ))}
          <li className="web-rein web-werkstatt rounded-[1.75rem] p-6 sm:p-8">
            <NailMark className="size-10" />
            <h3 className="mt-5 font-display text-xl leading-tight font-bold text-web-werkstatt-text">Warum eine zentrale Handwerkersoftware sinnvoll ist</h3>
            <p className="mt-2 text-base leading-relaxed text-web-werkstatt-leise">
              Eine Software für Handwerker bündelt alles, was zu einem Auftrag gehört: Anfrage, Kunde, Termin und Rechnung. Du trägst Angaben einmal ein und findest sie wieder, wenn du sie brauchst –
              im Büro und unterwegs.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ---------- 3. Lösung ---------- */

const SCHRITTE = [
  { icon: Inbox, titel: "Anfrage kommt rein", text: "Über deinen Anfrage-Link oder den QR-Code auf deinem Flyer. Anrufe trägst du selbst ein." },
  { icon: UserRound, titel: "Annehmen und Kunde informieren", text: `${siteConfig.name} bereitet den Text vor, du sendest ihn selbst – zum Beispiel per WhatsApp.` },
  { icon: CalendarCheck, titel: "Termin mit Zusage", text: "Du schlägst einen Termin vor. Fest ist er, wenn dein Kunde zusagt." },
  { icon: ClipboardList, titel: "Einsatz fertig melden", text: "Ist die Arbeit erledigt, meldest du den Einsatz im Auftrag fertig." },
  { icon: ReceiptText, titel: "Rechnung aus dem Auftrag", text: "Die Rechnung entsteht als PDF direkt aus dem Auftrag – mit deinen Leistungen und Preisen." },
  { icon: Wallet, titel: "Bezahlt eintragen", text: "Ist das Geld da, trägst du „Bezahlt“ mit einem Tipp ein." },
] as const;

function Loesung() {
  return (
    <section className="web-werkstatt relative overflow-hidden" aria-labelledby="loesung-titel">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="max-w-4xl">
          <p className={cn(UEBER, "text-web-werkstatt-leise")}>Die Lösung</p>
          <h2 id="loesung-titel" className={cn(H2, "text-web-werkstatt-text")}>
            {siteConfig.name}: Handwerkersoftware von der Anfrage bis zur Zahlung.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-pretty text-web-werkstatt-leise">
            {siteConfig.name} ist eine Bürosoftware für Handwerksbetriebe, die den ganzen Weg eines Auftrags in einer App zusammenführt. Was du bei der Anfrage einträgst, steht später im Auftrag
            und in der Rechnung bereit. Gesendet wird nichts von allein – jeder Schritt ist ein Tipp von dir.
          </p>
        </div>

        <ol className="mt-12 grid gap-px overflow-hidden rounded-[1.75rem] bg-web-werkstatt-linie ring-1 ring-web-werkstatt-linie sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {SCHRITTE.map(({ icon: Icon, titel, text }, i) => (
            <li key={titel} className="bg-web-werkstatt p-6 sm:p-8">
              <span className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-web-werkstatt-hoch font-display text-sm font-extrabold text-web-werkstatt-text ring-1 ring-web-messing/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Icon aria-hidden className="size-5 text-web-werkstatt-leise" />
              </span>
              <h3 className="mt-5 font-display text-xl leading-tight font-bold text-web-werkstatt-text">{titel}</h3>
              <p className="mt-2 text-base leading-relaxed text-web-werkstatt-leise">{text}</p>
            </li>
          ))}
        </ol>

        <p className="mt-8 text-base text-web-werkstatt-leise">
          Mehr über {siteConfig.name} findest du auf der{" "}
          <Link
            href="/"
            className={cn("inline-flex min-h-11 items-center font-semibold text-web-werkstatt-text underline decoration-web-werkstatt-linie underline-offset-4 hover:decoration-web-werkstatt-text", FOKUS)}
          >
            Startseite
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

/* ---------- 4. Vorteile ---------- */

const VORTEILE = [
  { icon: LayoutGrid, titel: "Alles an einem Ort", text: "Anfragen, Kunden, Termine, Aufträge und Rechnungen liegen in einer App – statt verteilt auf Zettel, Listen und Postfächer." },
  { icon: Timer, titel: "Weniger Verwaltungsaufwand", text: "Angaben zu Kunde und Auftrag trägst du einmal ein. Für Termin und Rechnung sind sie schon da." },
  { icon: BarChart3, titel: "Besserer Überblick über den Betrieb", text: "„Heute“ zeigt dir, was zu tun ist, welcher Einsatz ansteht und was noch offen ist. Dazu siehst du, woher deine Anfragen kommen." },
  { icon: Route, titel: "Einfachere Organisation", text: `${siteConfig.name} führt dich Schritt für Schritt – vom Annehmen bis zur Rechnung. Große Knöpfe, kurze Wege, alles auf Deutsch.` },
  { icon: Hammer, titel: "Mehr Zeit für die eigentliche Arbeit", text: "Weniger suchen und abtippen heißt: mehr Kopf frei für dein Handwerk – und für deinen Feierabend." },
] as const;

function Vorteile() {
  return (
    <section className="bg-web-wand" aria-labelledby="vorteile-titel">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="max-w-3xl">
          <p className={cn(UEBER, "text-web-papier-leise")}>Vorteile</p>
          <h2 id="vorteile-titel" className={cn(H2, "text-web-papier-text")}>
            Was dir eine Handwerkersoftware im Alltag bringt.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-pretty text-web-papier-leise">
            Gute Handwerker-Verwaltung heißt nicht mehr Programme, sondern weniger. Und sie muss dort funktionieren, wo du arbeitest – auch zwischen zwei Einsätzen.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {VORTEILE.map(({ icon: Icon, titel, text }) => (
            <li key={titel} className="web-rein rounded-[1.75rem] bg-web-papier p-6 ring-1 ring-web-papier-kante sm:p-8">
              <Icon aria-hidden className="size-6 text-web-papier-text" />
              <h3 className="mt-5 font-display text-xl leading-tight font-bold text-web-papier-text">{titel}</h3>
              <p className="mt-2 text-base leading-relaxed text-web-papier-leise">{text}</p>
            </li>
          ))}
          <li className="web-rein web-werkstatt flex flex-col justify-between gap-6 rounded-[1.75rem] p-6 sm:p-8">
            <p className="font-display text-2xl leading-tight font-bold text-web-werkstatt-text">Sieh selbst, wie es sich anfühlt.</p>
            <a href={AUSPROBIEREN_LINK} className={cn(HAUPTKNOPF, "min-h-12 px-5 text-base")}>
              {siteConfig.name} ausprobieren
              <ArrowRight aria-hidden className="size-5" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ---------- 5. Funktionen ---------- */

type Flaeche = "papier" | "weiss";

function Funktion({ titel, flaeche, umgekehrt = false, bild, children }: { titel: string; flaeche: Flaeche; umgekehrt?: boolean; bild: ReactNode; children: ReactNode }) {
  return (
    <article
      className={cn(
        "web-rein grid gap-10 rounded-[1.75rem] p-6 text-web-papier-text sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-12 lg:p-12",
        flaeche === "papier" ? "bg-web-papier" : "border border-line bg-surface",
      )}
    >
      <div className={cn(umgekehrt && "lg:order-2")}>
        <h3 className="font-display text-3xl leading-[1.02] font-extrabold tracking-[-0.025em] text-balance sm:text-4xl">{titel}</h3>
        <div className="mt-4 space-y-3 text-base leading-relaxed text-web-papier-leise">{children}</div>
      </div>
      <div className={cn("min-w-0", umgekehrt && "lg:order-1")}>{bild}</div>
    </article>
  );
}

function Hinweis({ children }: { children: string }) {
  return <p className="mt-3 text-center text-xs text-web-papier-leise">{children}</p>;
}

function Funktionen() {
  return (
    <section id="funktionen" className="bg-page" aria-labelledby="funktionen-titel">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="max-w-3xl">
          <p className={cn(UEBER, "text-web-papier-leise")}>Funktionen</p>
          <h2 id="funktionen-titel" className={cn(H2, "text-web-papier-text")}>
            Funktionen der Handwerkersoftware im Detail.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-pretty text-web-papier-leise">
            Das kann {siteConfig.name} heute. Die Bilder sind Nachbauten der App mit erfundenen Beispieldaten.
          </p>
        </div>

        <div className="mt-12 space-y-4 lg:mt-16">
          <Funktion flaeche="papier" titel="Anfrage-Link und QR-Code für deinen Flyer" bild={<AnfrageLinkBild />}>
            <p>
              Du bekommst einen eigenen Anfrage-Link – für deine Website, deine E-Mail-Signatur oder als QR-Code auf Flyer und Fahrzeug. Kunden füllen ein Anfrageformular aus, das zu deiner
              Branche passt.
            </p>
            <p>Anrufe, WhatsApp-Nachrichten und E-Mails trägst du mit wenigen Tipps selbst nach. So landet jede Anfrage am selben Ort.</p>
          </Funktion>

          <Funktion flaeche="weiss" umgekehrt titel="Anfragen annehmen und Kunden informieren" bild={<div className="space-y-6"><AnfrageBild /><NachrichtBild /></div>}>
            <p>Jede neue Anfrage siehst du mit allen Angaben. Du nimmst sie an, fragst nach oder schlägst eine Besichtigung vor.</p>
            <p>
              Den Text für deinen Kunden bereitet {siteConfig.name} vor. Senden tust du selbst – zum Beispiel per WhatsApp oder über dein E-Mail-Programm. {siteConfig.name} verschickt nie etwas
              von allein.
            </p>
          </Funktion>

          <Funktion
            flaeche="papier"
            titel="Kundenliste mit Adresse und Anrufen"
            bild={
              <Fenster aktiv="Mehr" pfad="kunden" schmal>
                <KundenInhalt />
              </Fenster>
            }
          >
            <p>Alle Kunden mit Kontaktdaten und Anschrift an einem Ort. Aus der Liste rufst du direkt an – praktisch, wenn du unterwegs bist.</p>
            <p>Fehlt noch eine Adresse, siehst du das sofort.</p>
          </Funktion>

          <Funktion
            flaeche="weiss"
            umgekehrt
            titel="Termine mit Zusage deines Kunden"
            bild={
              <Fenster aktiv="Termine" pfad="plan" schmal>
                <TermineInhalt />
              </Fenster>
            }
          >
            <p>Du schlägst einen Termin vor, dein Kunde sagt zu. Im Kalender siehst du auf einen Blick, was „zugesagt“ ist und was noch „wartet auf Zusage“.</p>
            <p>Liegt dein Vorschlag im Wunschtermin des Kunden, sagst du direkt zu.</p>
          </Funktion>

          <Funktion flaeche="papier" titel="Aufträge und Einsätze fertig melden" bild={<AuftragBild />}>
            <p>Jede angenommene Anfrage wird zum Auftrag. Dort steht, was schon erledigt ist und was als Nächstes kommt.</p>
            <p>Ist die Arbeit getan, meldest du den Einsatz „fertig“ – und kannst direkt die Rechnung schreiben.</p>
          </Funktion>

          <Funktion
            flaeche="weiss"
            umgekehrt
            titel="Rechnung als PDF direkt aus dem Auftrag"
            bild={
              <div>
                <ol aria-hidden className="mb-3 grid grid-cols-3 gap-2 text-center text-xs font-semibold text-web-papier-text">
                  {["Prüfen", "Senden", "Fertig"].map((s, i) => (
                    <li key={s} className={cn("rounded-full px-2 py-1.5", i === 0 ? "bg-web-werkstatt text-web-werkstatt-text" : "bg-surface-muted ring-1 ring-line")}>
                      {i + 1}. {s}
                    </li>
                  ))}
                </ol>
                <RechnungBild />
              </div>
            }
          >
            <p>Die Rechnung entsteht aus dem Auftrag – mit Kunde, Leistungen und Preisen. In drei Schritten: Prüfen, Senden, Fertig. Das PDF sendest du selbst an deinen Kunden.</p>
            <p>Ist die Überweisung da, trägst du „Bezahlt“ mit einem Tipp ein.</p>
          </Funktion>

          <Funktion flaeche="papier" titel="„Meine Leistungen“ mit Preisrechner" bild={<LeistungenBild />}>
            <p>Lege deine Leistungen mit Preis einmal an – zum Beispiel pro Quadratmeter oder pauschal.</p>
            <p>Der Preisrechner rechnet Menge mal Preis für dich aus. Auf der Rechnung stehen deine Leistungen dann schon bereit.</p>
          </Funktion>

          <Funktion flaeche="weiss" umgekehrt titel="Woher kommen meine Anfragen?" bild={<UebersichtBild />}>
            <p>Kommen deine Kunden über den Anfrage-Link, per Telefon, WhatsApp oder auf Empfehlung? {siteConfig.name} zeigt dir, woher deine Anfragen kommen – und wie viele davon zum Auftrag werden.</p>
            <p>So siehst du, ob sich zum Beispiel dein Flyer lohnt.</p>
          </Funktion>

          <Funktion
            flaeche="papier"
            titel="Läuft im Browser – gemacht fürs Handy"
            bild={
              <div className="flex flex-col items-center">
                <Handy>
                  <GeldBildschirm />
                </Handy>
                <Hinweis>Beispiel · Rechnungen und Zahlungen am Handy</Hinweis>
              </div>
            }
          >
            <p>{siteConfig.name} läuft im Browser – du installierst nichts. Gemacht ist es fürs Handy: große Knöpfe unter dem Daumen, kurze Schritte statt langer Formulare.</p>
            <p>Am Computer im Büro funktioniert alles genauso.</p>
            <p className="flex items-center gap-2 font-semibold text-web-papier-text">
              <MonitorSmartphone aria-hidden className="size-5 shrink-0" /> Handy, Tablet und Computer
            </p>
          </Funktion>
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. Für wen ---------- */

const BRANCHEN = [
  { name: "Maler", icon: Paintbrush },
  { name: "Elektriker", icon: Zap },
  { name: "Garten- und Landschaftsbau", icon: Trees },
  { name: "Sanitär und Heizung", icon: Droplets },
  { name: "Reinigung", icon: Sparkles },
  { name: "Fliesenleger", icon: LayoutGrid },
  { name: "Tischler und Schreiner", icon: Hammer },
  { name: "Dachdecker", icon: House },
  { name: "Hausmeisterdienste", icon: KeyRound },
] as const;

const GROESSEN = [
  { icon: Rocket, titel: "Gründer", text: "Du fängst gerade an? Dann richtest du deine Abläufe von Beginn an an einem Ort ein." },
  { icon: UserRound, titel: "Selbstständige", text: `Du machst alles selbst – Baustelle und Büro. Mit ${siteConfig.name} erledigst du die Büroarbeit am Handy zwischendurch.` },
  { icon: Users, titel: "Betriebe mit Team", text: "Du führst ein Team? Dann behältst du Anfragen, Termine und Rechnungen deines Betriebs an einem Ort im Blick." },
] as const;

function FuerWen() {
  return (
    <section className="web-werkstatt" aria-labelledby="fuer-wen-titel">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className={cn(UEBER, "text-web-werkstatt-leise")}>Für wen?</p>
            <h2 id="fuer-wen-titel" className={cn(H2, "text-web-werkstatt-text")}>
              Für welche Handwerksbetriebe eignet sich {siteConfig.name}?
            </h2>
            <p className="mt-4 max-w-xl text-lg text-pretty text-web-werkstatt-leise">
              {siteConfig.name} ist Software für Handwerker und Dienstleister. Das Anfrageformular passt sich deiner Branche an.
            </p>
          </div>

          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-2">
            {BRANCHEN.map(({ name, icon: Icon }) => (
              <li key={name} className="flex min-h-14 items-center gap-3 rounded-2xl bg-web-werkstatt-hoch px-4 py-3 text-sm font-semibold text-web-werkstatt-text ring-1 ring-web-werkstatt-linie sm:text-base">
                <Icon aria-hidden className="size-5 shrink-0 text-web-werkstatt-leise" />
                <span className="min-w-0 leading-tight hyphens-auto">{name}</span>
              </li>
            ))}
            <li className="col-span-2 flex min-h-14 items-center gap-3 rounded-2xl border-2 border-dashed border-web-werkstatt-linie px-4 py-3 text-sm font-semibold text-web-werkstatt-leise sm:col-span-3 sm:text-base lg:col-span-2">
              <Plus aria-hidden className="size-5 shrink-0" />
              und viele weitere Handwerks- und Dienstleistungsbetriebe
            </li>
          </ul>
        </div>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-[1.75rem] bg-web-werkstatt-linie ring-1 ring-web-werkstatt-linie md:grid-cols-3 lg:mt-16">
          {GROESSEN.map(({ icon: Icon, titel, text }) => (
            <li key={titel} className="bg-web-werkstatt p-6 sm:p-8">
              <Icon aria-hidden className="size-6 text-web-werkstatt-text" />
              <h3 className="mt-5 font-display text-xl leading-tight font-bold text-web-werkstatt-text">{titel}</h3>
              <p className="mt-2 text-base leading-relaxed text-web-werkstatt-leise">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 7. FAQ ---------- */

function Fragen() {
  return (
    <section id="faq" className="bg-page" aria-labelledby="faq-titel">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-28">
        <div>
          <p className={cn(UEBER, "text-web-papier-leise")}>FAQ</p>
          <h2 id="faq-titel" className={cn(H2, "text-web-papier-text")}>
            Häufige Fragen zur Handwerkersoftware.
          </h2>
          <p className="mt-4 max-w-md text-lg text-pretty text-web-papier-leise">Deine Frage ist nicht dabei? Schreib uns an {siteConfig.contactEmail}.</p>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {FRAGEN.map(({ frage, text, antwort }) => (
            <details key={frage} className="group" name="faq">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left font-display text-lg font-bold text-web-papier-text sm:text-xl [&::-webkit-details-marker]:hidden">
                <h3>{frage}</h3>
                <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none">
                  <Plus className="size-4" />
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-base leading-relaxed text-web-papier-leise">{antwort ?? text}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 8. Abschluss ---------- */

function Abschluss() {
  return (
    <section className="web-werkstatt relative isolate overflow-hidden" aria-labelledby="abschluss-titel">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 size-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-web-messing/20 blur-[120px] lg:left-[72%]" />
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-20 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:py-32">
        <div>
          <h2 id="abschluss-titel" className="font-display text-[2.5rem] hyphens-auto leading-[0.92] font-extrabold tracking-[-0.04em] text-balance text-web-werkstatt-text sm:text-6xl lg:text-7xl">
            Mach deinen Büroalltag einfacher mit {siteConfig.name}.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-web-werkstatt-leise sm:text-xl">
            Probier die Handwerkersoftware in deinem eigenen Probe-Betrieb aus und sieh selbst, ob sie zu deinem Betrieb passt.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={AUSPROBIEREN_LINK} className={cn(HAUPTKNOPF, "min-h-14 px-7 text-lg")}>
              {siteConfig.name} ausprobieren
              <ArrowRight aria-hidden className="size-5" />
            </a>
            <a href={BETA_MAIL_LINK} className={cn(ZWEITKNOPF_DUNKEL, "min-h-14 px-6 text-base")}>
              <Mail aria-hidden className="size-5" />
              Beta-Platz anfragen
            </a>
          </div>
          <p className="mt-4 text-sm text-web-werkstatt-leise">
            Eigener Probe-Betrieb mit Beispieldaten – ohne Anmeldung, ohne E-Mail. Nach 24 Stunden wird alles gelöscht. Unter 18? Dann nur mit Zustimmung deiner Eltern.
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- Datei liegt unter assetPrefix; next/image würde den Pfad der App-Zone nicht kennen */}
        <img
          src={`${ASSET_PREFIX}/brand/3d/nagelkopf.webp`}
          alt=""
          width={1200}
          height={1200}
          loading="lazy"
          decoding="async"
          className="web-schweben mx-auto -mt-4 w-56 max-w-full drop-shadow-[0_40px_50px_rgb(0_0_0/0.55)] sm:w-72 lg:mt-0 lg:w-full"
        />
      </div>
    </section>
  );
}
