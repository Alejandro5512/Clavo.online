import { appConfig } from "@/config/site";
import { Fenster, KundenInhalt, TermineInhalt } from "./app-fenster";
import { GeldBildschirm, Handy } from "./handy";

/**
 * Website-Redesign (14.12.2026) – Abschnitt 5 „App-Schau“: drei Ansichten, die sonst nirgends auf der Seite
 * stehen (Termine als Monat, Kunden, Geld am Handy) – das „Heute“-Fenster steht schon im Hero.
 * Computer: übereinander geschobene Fenster auf einer dunklen Bühne. Handy: untereinander.
 * Reine Illustration mit Beispieldaten; wird gegen echte Screenshots getauscht, sobald es sie gibt.
 */
function Beschriftung({ children }: { children: string }) {
  return <p className="mt-3 text-center text-sm font-medium text-web-werkstatt-leise lg:hidden">{children}</p>;
}

export function AppSchau() {
  return (
    <section className="bg-page" aria-labelledby="schau-titel" data-app-schau>
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="mx-auto max-w-3xl sm:text-center">
          <p className="text-sm font-semibold tracking-[0.14em] text-web-papier-leise uppercase">Die App</p>
          <h2 id="schau-titel" className="mt-3 font-display text-4xl leading-[0.98] font-extrabold tracking-[-0.03em] text-balance text-web-papier-text sm:text-5xl lg:text-6xl">
            Aufgeräumt. Am Computer und am Handy.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-pretty text-web-papier-leise">
            Große Knöpfe, kurze Wege, alles auf Deutsch. {appConfig.name} läuft im Browser – im Büro genauso wie unterwegs beim Kunden.
          </p>
        </div>

        <div className="web-werkstatt web-lochwand relative isolate mt-12 overflow-hidden rounded-[2rem] px-4 py-10 sm:px-8 lg:mt-16 lg:px-12 lg:py-16">
          <div aria-hidden className="absolute inset-x-[15%] top-[20%] -z-10 h-[60%] rounded-full bg-web-messing/15 blur-[100px]" />

          {/* Handy und Tablet: untereinander */}
          <div className="space-y-10 lg:hidden">
            <div>
              <Fenster aktiv="Termine" pfad="plan" schmal>
                <TermineInhalt />
              </Fenster>
              <Beschriftung>Termine im Monat</Beschriftung>
            </div>
            <div>
              <Fenster aktiv="Mehr" pfad="kunden" schmal>
                <KundenInhalt />
              </Fenster>
              <Beschriftung>Alle Kunden an einem Ort</Beschriftung>
            </div>
            <div className="flex flex-col items-center">
              <Handy>
                <GeldBildschirm />
              </Handy>
              <Beschriftung>Rechnungen und Zahlungen am Handy</Beschriftung>
            </div>
          </div>

          {/* Computer: Komposition */}
          <div aria-hidden className="relative hidden h-[44rem] lg:block">
            <Fenster aktiv="Termine" pfad="plan" className="absolute top-0 left-0 w-[64%]">
              <TermineInhalt />
            </Fenster>
            <Fenster aktiv="Mehr" pfad="kunden" schmal className="absolute bottom-0 left-[30%] w-[46%] shadow-[0_50px_90px_-30px_rgb(0_0_0/0.85)]">
              <KundenInhalt />
            </Fenster>
            <Handy className="absolute top-[6%] right-0 w-[280px]! rotate-[3deg]">
              <GeldBildschirm />
            </Handy>
            {/* Beschriftungen */}
            <span className="absolute top-[-2.25rem] left-0 text-sm font-medium text-web-werkstatt-leise">Termine im Monat</span>
            <span className="absolute right-[1.5rem] bottom-[3%] w-[14rem] text-right text-sm font-medium text-web-werkstatt-leise">
              Rechnungen und Zahlungen am Handy · Kunden mit Kontakt und Anschrift
            </span>
          </div>
        </div>
        <p className="mt-4 text-sm text-web-papier-leise">Nachbauten der App mit erfundenen Beispieldaten.</p>
      </div>
    </section>
  );
}
