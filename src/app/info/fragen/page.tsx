import Link from "next/link";
import type { ReactNode } from "react";
import { anleitungMeta, TEXTLINK } from "@/components/website/nacht/anleitung";
import { Badge, BREITE, NachtKnoepfe } from "@/components/website/nacht/nacht";
import { AUSPROBIEREN_LINK, AVV_LINK, DATENSCHUTZ_LINK, NUTZUNGSBEDINGUNGEN_LINK } from "@/config/links";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * Alle Fragen und Antworten (29.12.2026). Fünf davon stehen gekürzt auf der Startseite
 * (public/clavo-website-static/startseite/index.html, Abschnitt FAQ) – Änderungen an beiden Stellen machen.
 */
export const metadata = anleitungMeta(
  "/info/fragen",
  "Häufige Fragen zu Clavo",
  "Brauche ich schon eine Firma? Meldet Clavo mein Gewerbe an? Wo liegen meine Daten? Antworten auf die häufigsten Fragen zu Clavo.",
);

const MAIL = (
  <a href={`mailto:${siteConfig.contactEmail}`} className={TEXTLINK}>
    {siteConfig.contactEmail}
  </a>
);

const GRUPPEN: { titel: string; fragen: { frage: string; antwort: ReactNode }[] }[] = [
  {
    titel: "Vor dem Start",
    fragen: [
      { frage: "Was ist Clavo?", antwort: "Clavo ist eine App für alle, die ihr eigenes Business starten. Sie hilft dir beim ersten Plan, beim Preis und bei der Vorbereitung der Gewerbeanmeldung. Danach hast du Anfragen, Kunden, Termine und Rechnungen an einem Ort." },
      { frage: "Brauche ich schon eine Firma?", antwort: "Nein. Du kannst mit einer Idee anfangen und dir Plan und Preis überlegen, bevor du etwas anmeldest." },
      { frage: "Ich habe noch keine Idee. Hilft mir Clavo?", antwort: "Eine Idee sucht Clavo nicht für dich. Sobald du eine hast, hilft dir Clavo beim Aufschreiben und Planen." },
      {
        frage: "Darf ich mit jeder Idee sofort loslegen?",
        antwort: (
          <>
            Nicht immer. Ein Gewerbe musst du anmelden, sobald du damit anfängst. Freie Berufe wie künstlerische oder unterrichtende Arbeit zählen in der Regel nicht dazu. Manche Tätigkeiten brauchen eine Erlaubnis oder einen Eintrag, zum Beispiel viele Handwerksberufe. Mehr dazu steht in der{" "}
            <Link href="/info/gewerbe-anmelden" className={TEXTLINK}>
              Anleitung zur Gewerbeanmeldung
            </Link>
            . Im Zweifel hilft dein Gewerbeamt, die IHK oder die Handwerkskammer.
          </>
        ),
      },
      { frage: "Meldet Clavo mein Gewerbe an?", antwort: "Nein. Clavo bereitet die Angaben vor, du prüfst sie und meldest dich selbst an. Clavo ersetzt keine Rechts- oder Steuerberatung." },
      { frage: "Ich bin unter 18. Geht das?", antwort: "Nur mit Zustimmung deiner Eltern. Um selbst einen Betrieb zu führen, kann auch eine Genehmigung des Familiengerichts nötig sein." },
    ],
  },
  {
    titel: "Die App",
    fragen: [
      {
        frage: "Wie fange ich an?",
        antwort: (
          <>
            Am schnellsten über{" "}
            <a href={AUSPROBIEREN_LINK} className={TEXTLINK}>
              Ausprobieren
            </a>
            : Du bekommst einen Probe-Betrieb mit den Beispieldaten eines Malerbetriebs, ohne Anmeldung und ohne E-Mail. Nach 24 Stunden wird alles gelöscht.
          </>
        ),
      },
      {
        frage: "Wie bekomme ich ein Konto?",
        antwort: (
          <>
            Während der Beta laden wir dich persönlich per E-Mail ein. Beta heißt: Clavo ist noch in Entwicklung, Funktionen können sich ändern. Schreib uns dafür an {MAIL}. Was genau gilt, steht in den{" "}
            <a href={NUTZUNGSBEDINGUNGEN_LINK} className={TEXTLINK}>
              Nutzungsbedingungen
            </a>
            .
          </>
        ),
      },
      { frage: "Kann ich Clavo auf dem Smartphone nutzen?", antwort: "Ja. Clavo läuft im Browser und ist fürs Handy gemacht: große Knöpfe und kurze Schritte statt langer Formulare. Am Computer geht es genauso." },
      { frage: "Schickt Clavo Nachrichten an meine Kunden?", antwort: "Nein. Clavo bereitet Texte vor. Senden tust du selbst, zum Beispiel über WhatsApp oder dein E-Mail-Programm." },
      { frage: "Kann ich mit Clavo Produkte verkaufen?", antwort: "Auf Anfrage ja: Kunden melden sich bei dir, du schreibst danach die Rechnung. Einen Online-Shop mit Warenkorb und Bezahlung hat Clavo nicht." },
    ],
  },
  {
    titel: "Deine Daten",
    fragen: [
      {
        frage: "Wo liegen meine Daten?",
        antwort: (
          <>
            Konten und Daten der App speichert der Anbieter Supabase auf Servern in Frankfurt am Main. Nutzt du freiwillig KI oder Handy-Mitteilungen, gehen einzelne Angaben an Mistral AI oder Google. Website und App liefert Vercel Inc. (USA) aus. Dabei entstehen technische Zugriffsprotokolle, die auch in die USA übermittelt werden können. Alles Genaue steht in den{" "}
            <a href={DATENSCHUTZ_LINK} className={TEXTLINK}>
              Datenschutzhinweisen
            </a>
            .
          </>
        ),
      },
      { frage: "Verkauft ihr meine Daten?", antwort: "Nein. Wir verkaufen keine Daten und nutzen sie nicht für Werbung Dritter. Es gibt auch keine Werbe- oder Analyse-Cookies, nur technisch notwendige für die Anmeldung." },
      { frage: "Könnt ihr mein Passwort lesen?", antwort: "Nein. Dein Passwort wird nur verschlüsselt gespeichert." },
      {
        frage: "Was ist mit den Daten meiner Kunden?",
        antwort: (
          <>
            Dafür gibt es einen Auftragsverarbeitungsvertrag, kurz{" "}
            <a href={AVV_LINK} className={TEXTLINK}>
              AVV
            </a>
            . Er regelt nach Art. 28 DSGVO, wie Clavo in deinem Auftrag mit diesen Daten umgeht.
          </>
        ),
      },
    ],
  },
];

export default function FragenSeite() {
  return (
    <div className={cn(BREITE, "pt-32 pb-24 lg:pt-44 lg:pb-36")}>
      <Badge className="nacht-auftritt mb-[30px]">Fragen</Badge>
      <h1 className="nacht-h1 nacht-auftritt">
        Häufige <span className="nacht-gold">Fragen.</span>
      </h1>
      <p className="nacht-lede nacht-auftritt mt-[26px]">Deine Frage ist nicht dabei? Schreib uns an {MAIL}.</p>

      {GRUPPEN.map((g) => (
        <section key={g.titel} data-rein className="mt-14 grid gap-5 border-t border-nacht-linie pt-10 sm:mt-20 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
          <h2 className="text-[28px] leading-tight font-normal tracking-[-0.03em] sm:text-[34px]">{g.titel}</h2>
          <div>
            {g.fragen.map(({ frage, antwort }) => (
              <details key={frage} className="border-b border-nacht-linie py-4 sm:py-5">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-5 [&::-webkit-details-marker]:hidden">
                  <h3 className="min-w-0 text-[17px] leading-snug font-normal tracking-[-0.02em] text-pretty sm:text-[21px]">{frage}</h3>
                  <span aria-hidden className="nacht-pm" />
                </summary>
                <p className="max-w-[620px] pt-3.5 font-light text-nacht-leise">{antwort}</p>
              </details>
            ))}
          </div>
        </section>
      ))}

      <NachtKnoepfe className="mt-16" />
    </div>
  );
}
