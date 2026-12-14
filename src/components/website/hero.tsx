import { ArrowDown, ArrowRight } from "lucide-react";
import { AUSPROBIEREN_LINK } from "@/config/links";
import { AppFenster } from "./app-fenster";
import { Handy, HeuteBildschirm } from "./handy";

/**
 * Website-Redesign (14.12.2026) – Hero: eine klare Aussage, zwei Knöpfe, darunter die App als
 * Blickfang (Computer: App-Fenster mit Handy davor; Handy: nur das Handy – ein Computerfenster
 * wäre bei 390 px nicht lesbar). Die Navigation liegt darüber (navigation.tsx).
 * Nur CSS-Bewegung; bei „Bewegung reduzieren“ steht alles still und ist sofort sichtbar.
 * Hauptknopf (Messing) = Ausprobieren in der App.
 */
export function WebsiteHero() {
  return (
    <section className="web-werkstatt web-lochwand relative isolate overflow-hidden" aria-labelledby="hero-titel" data-hero>
      <div className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 sm:pt-20 lg:pt-24">
        <div className="mx-auto max-w-3xl sm:text-center">
          <p className="web-auftritt inline-flex items-center gap-2 rounded-full border border-web-werkstatt-linie px-3 py-1.5 text-sm text-web-werkstatt-text" style={{ animationDelay: "60ms" }}>
            <span aria-hidden className="size-2 rounded-full bg-web-messing" />
            Gerade in der Beta
          </p>
          <h1
            id="hero-titel"
            className="web-auftritt mt-6 font-display text-[2.75rem] leading-[0.95] font-extrabold tracking-[-0.035em] text-balance text-web-werkstatt-text sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "120ms" }}
          >
            Weniger Büroarbeit. <span className="text-web-werkstatt-leise">Mehr Zeit für dein Handwerk.</span>
          </h1>
          <p className="web-auftritt mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-web-werkstatt-leise sm:text-xl" style={{ animationDelay: "200ms" }}>
            Anfragen, Kunden, Termine und Rechnungen – verwalte deinen Betrieb zentral an einem Ort. Einfach, übersichtlich und gemacht für deinen Arbeitsalltag.
          </p>
          <div className="web-auftritt mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center" style={{ animationDelay: "280ms" }}>
            <a
              href={AUSPROBIEREN_LINK}
              className="web-knopf inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-base font-semibold whitespace-nowrap text-on-primary hover:bg-primary-hover active:bg-primary-pressed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-accent"
              data-ausprobieren-link
            >
              Clavo ausprobieren
              <ArrowRight aria-hidden className="size-5" />
            </a>
            <a
              href="#funktionen"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border-2 border-web-werkstatt-linie px-6 text-base font-semibold whitespace-nowrap text-web-werkstatt-text hover:border-web-werkstatt-text active:bg-web-werkstatt-hoch focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-accent"
            >
              Funktionen entdecken
              <ArrowDown aria-hidden className="size-5" />
            </a>
          </div>
          <p className="web-auftritt mt-4 text-sm text-web-werkstatt-leise" style={{ animationDelay: "340ms" }}>
            Ohne Anmeldung, ohne E-Mail. Nach 24 Stunden wird alles gelöscht. Unter 18? Dann nur mit Zustimmung deiner Eltern.
          </p>
        </div>

        {/* Blickfang: die App. Reine Illustration mit Beispieldaten. */}
        <div aria-hidden className="relative mt-14 sm:mt-16 lg:mt-20" data-hero-app>
          {/* Lichtschein hinter der App */}
          <div className="absolute inset-x-[10%] top-[15%] -z-10 h-[70%] rounded-full bg-web-messing/20 blur-[90px]" />

          {/* Handy (bis Tablet) */}
          <div className="flex justify-center pb-16 md:hidden">
            <Handy className="web-handy-rein">
              <HeuteBildschirm />
            </Handy>
          </div>

          {/* Computer: App-Fenster, unten angeschnitten, davor das Handy */}
          <div className="relative mx-auto hidden max-w-5xl md:block">
            <div className="web-auftritt [mask-image:linear-gradient(to_bottom,#000_75%,transparent)]" style={{ animationDelay: "420ms" }}>
              <AppFenster className="rounded-b-none" />
            </div>
            <Handy className="web-handy-rein absolute right-[-1rem] bottom-[-2rem] z-10 w-[200px]! lg:right-[-3rem] lg:w-[230px]!">
              <HeuteBildschirm />
            </Handy>
          </div>
        </div>
      </div>
      <div className="h-12 md:h-28" />
    </section>
  );
}
