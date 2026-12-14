import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import { AUSPROBIEREN_LINK, BETA_MAIL_LINK, NUTZUNGSBEDINGUNGEN_LINK } from "@/config/links";
import { appConfig } from "@/config/site";

/**
 * Website-Redesign (14.12.2026) – Abschnitt 8 „FAQ“ (Sprungmarke #faq).
 * Aufklappen mit <details> – ohne Skript, per Tastatur bedienbar. Antworten nur aus dem, was die App
 * (Probe-Betrieb 14.12.2026), /beta, /ausprobieren und die Nutzungsbedingungen tatsächlich sagen.
 */
const LINK = "font-semibold text-web-papier-text underline decoration-web-papier-kante underline-offset-4 hover:decoration-web-papier-text";

const FRAGEN: { frage: string; antwort: ReactNode }[] = [
  {
    frage: `Was ist ${appConfig.name}?`,
    antwort: `${appConfig.name} ist eine App für Dienstleister und Handwerk. Du verwaltest Anfragen, Kunden, Termine und Rechnungen an einem Ort – von der ersten Anfrage bis zur Zahlung.`,
  },
  {
    frage: `Für wen ist ${appConfig.name} gemacht?`,
    antwort:
      "Für Handwerk und Dienstleister – zum Beispiel Maler, Elektriker, Reinigung oder Garten- und Landschaftspflege. Ob du gerade anfängst, allein arbeitest oder ein Team führst. Die Beta richtet sich an Betriebe und Selbstständige ab 18 Jahren.",
  },
  {
    frage: `Welche Funktionen hat ${appConfig.name}?`,
    antwort:
      "Anfrage-Link und QR-Code für deinen Flyer, ein Anfrageformular passend zu deiner Branche, eine Kundenliste, Termine mit Zusage deines Kunden, Aufträge, Rechnungen als PDF direkt aus dem Auftrag und „Bezahlt“ mit einem Tipp. Dazu siehst du, woher deine Anfragen kommen.",
  },
  {
    frage: `Kann ich ${appConfig.name} auf dem Smartphone nutzen?`,
    antwort: `Ja. ${appConfig.name} läuft im Browser und ist fürs Handy gemacht: ein großer Knopf unter dem Daumen, kurze Schritte statt langer Formulare. Am Computer funktioniert alles genauso.`,
  },
  {
    frage: `Schickt ${appConfig.name} Nachrichten an meine Kunden?`,
    antwort: `Nein. ${appConfig.name} bereitet Texte vor – senden tust du selbst, zum Beispiel über WhatsApp oder dein E-Mail-Programm.`,
  },
  {
    frage: "Wie funktioniert die Beta?",
    antwort: (
      <>
        Die Beta läuft mit persönlichen Einladungen per E-Mail: Du tippst in der E-Mail auf den Knopf und legst dein Passwort fest. {appConfig.name} ist während der Beta noch in
        Entwicklung – Funktionen können sich ändern. Was genau gilt, steht in den{" "}
        <a href={NUTZUNGSBEDINGUNGEN_LINK} className={LINK}>
          Nutzungsbedingungen
        </a>
        .
      </>
    ),
  },
  {
    frage: "Wie fange ich an?",
    antwort: (
      <>
        Am schnellsten über{" "}
        <a href={AUSPROBIEREN_LINK} className={LINK}>
          Ausprobieren
        </a>
        : Du bekommst einen eigenen Probe-Betrieb mit erfundenen Anfragen – ohne Anmeldung, ohne E-Mail. Nach 24 Stunden wird alles gelöscht. Gefällt es dir,{" "}
        <a href={BETA_MAIL_LINK} className={LINK}>
          fragst du einen Beta-Platz an
        </a>
        .
      </>
    ),
  },
];

export function Faq() {
  return (
    <section id="faq" className="bg-page" aria-labelledby="faq-titel" data-faq>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-28">
        <div>
          <p className="text-sm font-semibold tracking-[0.14em] text-web-papier-leise uppercase">FAQ</p>
          <h2 id="faq-titel" className="mt-3 font-display text-4xl leading-[0.98] font-extrabold tracking-[-0.03em] text-balance text-web-papier-text sm:text-5xl lg:text-6xl">
            Häufige Fragen.
          </h2>
          <p className="mt-4 max-w-md text-lg text-pretty text-web-papier-leise">Deine Frage ist nicht dabei? Schreib uns an {appConfig.contactEmail}.</p>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {FRAGEN.map(({ frage, antwort }) => (
            <details key={frage} className="group" name="faq">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left font-display text-lg font-bold text-web-papier-text sm:text-xl [&::-webkit-details-marker]:hidden">
                {frage}
                <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none">
                  <Plus className="size-4" />
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-base leading-relaxed text-web-papier-leise">{antwort}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
