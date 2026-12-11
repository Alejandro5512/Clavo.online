import { ArrowRight, Mail } from "lucide-react";
import { appConfig } from "@/config/site";
import { AUSPROBIEREN_LINK, BETA_MAIL_LINK } from "@/config/links";

/**
 * Website – So geht's los + Abschluss (Überarbeitung 30.11.2026): drei Schritte (Texte unverändert) auf hellem
 * Grund mit Messing-Nummern, danach ein breites Messing-Band mit dem Aufruf (statt angepinnter Karte).
 * Tinte auf Messing 6,2:1. Angaben zum Probe-Betrieb wie auf /ausprobieren. Hinweis „Unter 18: Zustimmung der Eltern“ (seit 10.12.2026).
 */
const SCHRITTE = [
  { titel: "Anmelden", text: "Konto anlegen und deinen Betrieb eintragen." },
  { titel: "Anfrage-Link teilen", text: "Link weitergeben oder Flyer aushängen." },
  { titel: "Aufträge erledigen", text: `Neue Anfragen landen direkt in ${appConfig.name}.` },
] as const;

export function Abschluss() {
  return (
    <section aria-labelledby="so-gehts" data-abschluss>
      <div className="bg-page">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
          <p className="text-sm font-semibold tracking-[0.14em] text-web-papier-leise uppercase">So geht’s los</p>
          <h2 id="so-gehts" className="mt-3 font-display text-4xl leading-[0.98] font-extrabold tracking-[-0.03em] text-web-papier-text sm:text-5xl lg:text-6xl">
            Drei Schritte.
          </h2>
          <ol className="relative mt-12 grid gap-10 lg:mt-16 lg:grid-cols-3 lg:gap-8">
            {/* Messing-Strich hinter den Nummern: Handy senkrecht, Computer waagerecht */}
            <span aria-hidden className="absolute top-6 bottom-6 left-6 w-0.5 bg-web-messing lg:top-6 lg:right-[calc((100%_-_4rem)/3_-_1.5rem)] lg:bottom-auto lg:left-6 lg:h-0.5 lg:w-auto" />
            {SCHRITTE.map((s, i) => (
              <li key={s.titel} className="relative flex gap-5 lg:block">
                <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-full bg-web-werkstatt font-display text-xl font-extrabold text-web-werkstatt-text ring-4 ring-page">
                  {i + 1}
                </span>
                <div className="lg:mt-5">
                  <h3 className="font-display text-2xl font-bold text-web-papier-text">
                    <span className="sr-only">Schritt {i + 1}: </span>
                    {s.titel}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-web-papier-leise">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Aufruf: breites Messing-Band */}
      <div className="bg-primary text-on-primary" data-abschluss-band>
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:py-24">
          <div>
            <p className="font-display text-5xl leading-[0.92] font-extrabold tracking-[-0.04em] sm:text-6xl lg:text-[5.5rem]">{appConfig.name} ausprobieren.</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed">
              Ein eigener Probe-Betrieb mit Beispieldaten – ohne Anmeldung, ohne E-Mail. Nach 24 Stunden wird alles gelöscht.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <a
              href={AUSPROBIEREN_LINK}
              className="web-knopf-dunkel inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-web-werkstatt px-6 text-lg font-semibold whitespace-nowrap text-web-werkstatt-text active:bg-web-werkstatt-hoch focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-web-werkstatt"
              data-ausprobieren-link-unten
            >
              Jetzt ausprobieren
              <ArrowRight aria-hidden className="size-5" />
            </a>
            <a
              href={BETA_MAIL_LINK}
              className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-2xl border-2 border-on-primary px-6 text-base font-semibold whitespace-nowrap hover:bg-primary-hover active:bg-primary-pressed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-web-werkstatt"
              data-beta-mail-unten
            >
              <Mail aria-hidden className="size-5" />
              Beta-Platz anfragen
            </a>
            <p className="text-center text-sm">Unter 18? Dann nur mit Zustimmung deiner Eltern.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
