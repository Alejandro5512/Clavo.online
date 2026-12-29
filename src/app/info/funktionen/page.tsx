import Link from "next/link";
import type { ReactNode } from "react";
import { anleitungMeta } from "@/components/website/nacht/anleitung";
import { ABSCHNITT, Badge, BREITE, Eyebrow, NachtKnoepfe } from "@/components/website/nacht/nacht";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * „Funktionen“ (30.12.2026): was Clavo kann, sortiert nach dem Weg vom Start bis zur Rechnung, mit Links zu den Themenseiten.
 * Nur Funktionen, die im Probe-Betrieb zu sehen waren. Neue Themenseite → unten bei THEMEN eintragen.
 */
export const metadata = anleitungMeta(
  "/info/funktionen",
  "Funktionen: vom Businessplan bis zur Rechnung",
  "Businessplan, Preis, Gewerbeanmeldung, Website, Kunden, Termine und Rechnungen: alle Funktionen von Clavo einfach erklärt.",
);

function Zeile({ links, rechts }: { links: string; rechts: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-t border-nacht-linie py-3 text-[15px]">
      <span className="text-nacht-leise">{links}</span>
      <span className="text-right">{rechts}</span>
    </div>
  );
}

const BEREICHE: { anker: string; titel: string; text: string; punkte: string[]; bild: { kopf: string; titel: string; inhalt: ReactNode }; mehr?: { name: string; ziel: string } }[] = [
  {
    anker: "start",
    titel: "Dein Start",
    text: "Clavo nimmt dich an die Hand, bevor es richtig losgeht.",
    punkte: ["Businessplan: ein erster Entwurf aus deinen Angaben, den du änderst und als PDF speicherst", "Preis pro Stunde: zweimal tippen, dann siehst du einen Richtwert", "Gewerbeanmeldung: Angaben für Gewerbeamt und Finanzamt vorbereitet, anmelden tust du selbst"],
    bild: { kopf: "Gründung", titel: "Schritt für Schritt", inhalt: <><Zeile links="Dein Businessplan" rechts="Entwurf ist da" /><Zeile links="Dein Preis pro Stunde" rechts="31 €" /><Zeile links="Gewerbe anmelden" rechts="vorbereitet" /></> },
    mehr: { name: "Zu den Anleitungen", ziel: "/info/anleitungen" },
  },
  {
    anker: "kunden",
    titel: "Deine ersten Kunden",
    text: "Damit man dich findet und dir leicht schreiben kann.",
    punkte: ["Eine einfache eigene Website mit deinen Leistungen", "Ein Link, über den Kunden bei dir anfragen, mit Fragen passend zu deiner Arbeit", "Flyer aus fertigen Designs, mit deinem Namen und QR-Code"],
    bild: { kopf: "Neue Anfrage", titel: "Max Beispiel", inhalt: <><Zeile links="Was" rechts="Familienfotos" /><Zeile links="Woher" rechts="Anfrage-Link" /><Zeile links="Nächster Schritt" rechts="Annehmen" /></> },
    mehr: { name: "Lieber eine ganz eigene Website?", ziel: "/info/clavo-studio" },
  },
  {
    anker: "auftraege",
    titel: "Deine Aufträge",
    text: "Jeden Tag siehst du, was zu tun ist.",
    punkte: ["Anfragen, Kunden und Aufträge an einem Ort", "Termine: Du schlägst vor, fest ist der Termin, wenn dein Kunde zusagt", "Anrufe und WhatsApp-Nachrichten trägst du selbst nach"],
    bild: { kopf: "Heute", titel: "Drei Sachen zu tun", inhalt: <><Zeile links="Max Beispiel" rechts="Termin vorschlagen" /><Zeile links="Lena Beispiel" rechts="Anrufen" /><Zeile links="Tierfotos" rechts="Rechnung schreiben" /></> },
  },
  {
    anker: "geld",
    titel: "Dein Geld",
    text: "Die Rechnung entsteht aus dem Auftrag.",
    punkte: ["Rechnung als PDF, mit oder ohne Umsatzsteuer", "Leistungen und Preise einmal anlegen, danach nur noch antippen", "Überweisung da? Ein Tipp auf „Bezahlt“"],
    bild: { kopf: "Rechnung", titel: "Familienfotos", inhalt: <><Zeile links="Fotografieren, 3 Std." rechts="93,00 €" /><Zeile links="Anfahrt" rechts="25,00 €" /><Zeile links="Gesamt" rechts={<strong className="text-[22px] font-medium">118,00 €</strong>} /></> },
    mehr: { name: "Anleitung: Deine erste Rechnung", ziel: "/info/erste-rechnung-schreiben" },
  },
];

/* Kalender im Nachbau: Dezember 2026 beginnt an einem Dienstag */
const TAGE = [30, ...Array.from({ length: 31 }, (_, i) => i + 1), 1, 2, 3];
const TERMINE: Record<number, { name: string; fest: boolean }> = {
  9: { name: "Café", fest: true },
  11: { name: "Nachhilfe", fest: true },
  14: { name: "Fenster", fest: true },
  16: { name: "Garten", fest: false },
  18: { name: "Fotos", fest: false },
};

/** Nachbau der App: Kalender am Computer, Rechnungen am Handy */
function Geraete() {
  return (
    <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_320px] lg:items-stretch">
      <div className="nacht-karte p-4 sm:p-8">
        <p className="nacht-mono">Am Computer · Beispiel</p>
        <p className="mt-3 text-[24px] tracking-[-0.03em]">Termine · Dezember 2026</p>
        <p className="mt-2 text-sm text-nacht-leise">Gold gefüllt: zugesagt. Gestrichelt: wartet auf Zusage.</p>
        <div className="mt-5 grid grid-cols-7 gap-1 sm:gap-1.5">
          {["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map((t) => (
            <span key={t} className="text-center text-xs text-nacht-still">
              {t}
            </span>
          ))}
          {TAGE.map((tag, i) => {
            const imMonat = i > 0 && i <= 31;
            const termin = imMonat ? TERMINE[tag] : undefined;
            return (
              <span
                key={i}
                className={cn(
                  "flex min-h-11 min-w-0 flex-col rounded-lg p-1.5 text-xs sm:min-h-16 sm:p-2",
                  !imMonat && "opacity-35",
                  !termin && "bg-white/[0.03] text-nacht-still",
                  termin?.fest && "bg-nacht-messing text-nacht-auf-messing",
                  termin && !termin.fest && "border border-dashed border-nacht-messing text-nacht-messing-hell",
                )}
              >
                {tag}
                {termin && <span className="mt-auto hidden truncate font-medium sm:block">{termin.name}</span>}
              </span>
            );
          })}
        </div>
      </div>
      <div className="nacht-karte p-6 sm:p-8">
        <p className="nacht-mono">Am Handy · Beispiel</p>
        <p className="mt-3 mb-5 text-[24px] tracking-[-0.03em]">Geld</p>
        <Zeile links="Offen" rechts={<strong className="text-[22px] font-medium">481,00 €</strong>} />
        <Zeile links="Fensterreinigung" rechts="Offen" />
        <Zeile links="Website Onepager" rechts="Bezahlt" />
        <Zeile links="Familienfotos" rechts="Bezahlt" />
      </div>
    </div>
  );
}

const NICHT = [
  "Clavo verschickt nichts von selbst. Senden tust immer du.",
  "Clavo ist kein Online-Shop mit Warenkorb und Bezahlung.",
  "Clavo meldet dein Gewerbe nicht für dich an.",
  "Clavo ersetzt keine Steuer- oder Rechtsberatung und keine Buchhaltung.",
];

const THEMEN = [
  { gruppe: "Nach Aufgabe", seiten: [["Gründen", "gruendungssoftware"], ["Kunden", "kundenverwaltungssoftware"], ["Termine", "terminplanungssoftware"], ["Aufträge", "auftragsverwaltung"], ["Angebote", "angebotssoftware"], ["Rechnungen", "rechnungsprogramm"], ["Büro organisieren", "bueroorganisation"]] },
  { gruppe: "Nach Beruf", seiten: [["Dienstleister", "software-fuer-dienstleister"], ["Handwerk", "handwerkersoftware"], ["Garten- und Landschaftsbau", "galabau-software"], ["Gebäudereinigung", "software-fuer-gebaeudereinigungsunternehmen"]] },
];

export default function FunktionenSeite() {
  return (
    <>
      <section className={cn(BREITE, "pt-32 pb-10 lg:pt-44")}>
        <Badge className="nacht-auftritt mb-[30px]">Funktionen</Badge>
        <h1 className="nacht-h1 nacht-auftritt max-w-[950px]">
          Alles für <span className="nacht-gold">deinen Anfang.</span>
        </h1>
        <p className="nacht-lede nacht-auftritt mt-[26px]">Vom ersten Plan bis zur bezahlten Rechnung. Du brauchst nicht alles auf einmal: Fang mit dem an, was gerade dran ist.</p>
        <NachtKnoepfe className="nacht-auftritt mt-[38px]" />
      </section>

      <div className={cn(BREITE, "pb-16 sm:pb-24")}>
        {BEREICHE.map((b, i) => (
          <section key={b.titel} id={b.anker} className="grid scroll-mt-16 gap-9 border-t border-nacht-linie py-14 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-24" aria-labelledby={`bereich-${i}`}>
            <div data-rein>
              <Eyebrow nummer={String(i + 1).padStart(2, "0")}>{b.titel}</Eyebrow>
              <h2 id={`bereich-${i}`} className="text-[32px] leading-[1.05] font-medium tracking-[-0.04em] text-balance sm:text-[46px]">
                {b.text}
              </h2>
              <ul className="nacht-liste mt-7 flex flex-col gap-3.5 font-light text-nacht-text/90">
                {b.punkte.map((p) => (
                  <li key={p}>
                    <span className="min-w-0">{p}</span>
                  </li>
                ))}
              </ul>
              {b.mehr && (
                <Link href={b.mehr.ziel} className="mt-6 inline-flex min-h-11 items-center gap-2 text-[15px] underline decoration-nacht-messing underline-offset-[5px]">
                  {b.mehr.name} <span aria-hidden>→</span>
                </Link>
              )}
            </div>
            <div data-rein="1" className={cn("nacht-karte p-6 sm:p-9", i % 2 === 1 && "lg:order-first")}>
              <p className="nacht-mono">{b.bild.kopf} · Beispiel</p>
              <p className="mt-3 mb-5 text-[24px] tracking-[-0.03em]">{b.bild.titel}</p>
              {b.bild.inhalt}
            </div>
          </section>
        ))}
        <section className="border-t border-nacht-linie py-14 lg:py-24" aria-labelledby="geraete-titel">
          <div data-rein>
            <h2 id="geraete-titel" className="nacht-h2">
              Am Computer <span className="nacht-gold">und am Handy.</span>
            </h2>
            <p className="nacht-lede mt-6">Große Knöpfe, kurze Wege, alles auf Deutsch. Clavo läuft im Browser, am Schreibtisch genauso wie unterwegs.</p>
            <Geraete />
          </div>
        </section>
        <p className="text-sm text-nacht-still">Die Bilder sind vereinfachte Nachbauten von {siteConfig.name} mit erfundenen Daten.</p>
      </div>

      <section className={cn(ABSCHNITT, "border-t border-nacht-linie")} aria-labelledby="nicht-titel">
        <div className={cn(BREITE, "grid gap-10 lg:grid-cols-2 lg:gap-20")}>
          <h2 id="nicht-titel" data-rein className="nacht-h2">
            Was Clavo <span className="nacht-gold">nicht macht.</span>
          </h2>
          <ul data-rein="1" className="nacht-liste flex flex-col gap-3.5 text-[17px] font-light">
            {NICHT.map((n) => (
              <li key={n}>
                <span className="min-w-0">{n}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={cn(ABSCHNITT, "border-t border-nacht-linie")} aria-labelledby="themen-titel">
        <div className={BREITE} data-rein>
          <h2 id="themen-titel" className="nacht-h2">
            Mehr <span className="nacht-gold">nachlesen.</span>
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {THEMEN.map((t) => (
              <div key={t.gruppe}>
                <h3 className="nacht-mono">{t.gruppe}</h3>
                <ul className="mt-4">
                  {t.seiten.map(([name, ordner]) => (
                    <li key={ordner} className="border-t border-nacht-linie">
                      <Link href={`/info/${ordner}`} className="flex min-h-13 items-center justify-between gap-4 text-[17px] transition-colors hover:text-nacht-messing-hell">
                        {name} <span aria-hidden className="text-nacht-still">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
