import { ArrowRight, Mail } from "lucide-react";
import { NailMark } from "@/components/ui/nail-mark";
import { appConfig } from "@/config/site";
import { AUSPROBIEREN_LINK, BETA_MAIL_LINK } from "@/config/links";
import { Handy, HeuteBildschirm } from "./handy";

/**
 * Website „Die Pinnwand“ – Schritt 1 (30.11.2026): Kopf und Hero.
 * Dunkle Werkstatt-Fläche (Lochwand), große Überschrift, Handy mit dem „Heute“-Bildschirm der App
 * und ein Rechnungszettel mit Stempel dahinter (Überarbeitung 30.11.2026: weniger Pinnwand, mehr Abwechslung).
 * Nur CSS-Bewegung; bei „Bewegung reduzieren“ steht alles still und ist sofort sichtbar.
 * Hauptknopf (Messing) = Ausprobieren; Beta-Platz per E-Mail (/beta nur mit Einladungslink).
 */
export function WebsiteHero() {
  return (
    <div className="web-werkstatt web-lochwand relative isolate overflow-hidden" data-hero>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 pt-5 sm:px-6">
        <span className="inline-flex items-center gap-2 font-display text-lg font-bold text-web-werkstatt-text">
          <NailMark className="size-6" />
          {appConfig.name}
        </span>
        <a
          href="#funktionen"
          className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-web-werkstatt-text hover:bg-web-werkstatt-hoch focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-accent"
        >
          Funktionen
        </a>
      </header>

      <section
        className="mx-auto grid max-w-6xl gap-12 px-4 pt-10 pb-20 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-10 lg:pt-16 lg:pb-28"
        aria-labelledby="hero-titel"
      >
        <div className="space-y-6">
          <p className="web-auftritt inline-flex items-center gap-2 rounded-full border border-web-werkstatt-linie px-3 py-1.5 text-sm text-web-werkstatt-text" style={{ animationDelay: "60ms" }}>
            <span aria-hidden className="size-2 rounded-full bg-web-messing" />
            Gerade in der Beta
          </p>
          <h1
            id="hero-titel"
            className="web-auftritt font-display text-[3.1rem] leading-[0.92] font-extrabold tracking-[-0.035em] text-web-werkstatt-text sm:text-7xl lg:text-[5.6rem]"
            style={{ animationDelay: "120ms" }}
          >
            Von der Anfrage bis zur <span className="web-unterstrich">Zahlung.</span>
          </h1>
          <p className="web-auftritt max-w-xl text-lg leading-relaxed text-web-werkstatt-leise sm:text-xl" style={{ animationDelay: "200ms" }}>
            {appConfig.name} ist die App für Dienstleister und Handwerk. Alles an einem Ort – einfach am Handy bedienbar, auch unterwegs beim Kunden.
          </p>
          <div className="web-auftritt flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center" style={{ animationDelay: "280ms" }}>
            <a
              href={AUSPROBIEREN_LINK}
              className="web-knopf inline-flex whitespace-nowrap min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 text-base font-semibold text-on-primary hover:bg-primary-hover active:bg-primary-pressed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-accent sm:w-auto"
              data-ausprobieren-link
            >
              Jetzt ausprobieren – ohne Anmeldung
              <ArrowRight aria-hidden className="size-5" />
            </a>
            <a
              href={BETA_MAIL_LINK}
              className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-xl border-2 whitespace-nowrap border-web-werkstatt-linie px-6 text-base font-semibold text-web-werkstatt-text hover:border-web-werkstatt-text active:bg-web-werkstatt-hoch focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-accent sm:w-auto"
              data-beta-mail
            >
              <Mail aria-hidden className="size-5" />
              Beta-Platz anfragen
            </a>
          </div>
          <p className="web-auftritt text-sm text-web-werkstatt-leise" style={{ animationDelay: "340ms" }}>
            Ausprobieren ohne E-Mail, nach 24 Stunden wird alles gelöscht. Unter 18? Dann nur mit Zustimmung deiner Eltern.
          </p>
        </div>

        {/* Handy mit dem „Heute“-Bildschirm, dahinter ein Rechnungszettel – reine Illustration */}
        <div aria-hidden className="relative mx-auto flex w-full max-w-[26rem] justify-center pt-4 pb-10 lg:max-w-[30rem]" data-hero-handy>
          <div className="web-zettel web-auftritt absolute top-[12%] right-[-2%] w-[58%] rotate-[7deg] sm:right-[2%] lg:top-[22%] lg:right-[-16%] lg:w-[52%]" style={{ animationDelay: "520ms" }}>
            <p className="text-[0.65rem] font-semibold tracking-[0.14em] text-web-papier-leise uppercase">Rechnung · Beispiel</p>
            <p className="mt-1 font-display text-lg font-bold">Wohnzimmer streichen</p>
            <div className="mt-3 space-y-1.5 text-xs text-web-papier-leise">
              <p className="flex justify-between border-b border-dashed border-web-papier-kante pb-1.5"><span>Wände, 42 m²</span><span>756,00 €</span></p>
              <p className="flex justify-between border-b border-dashed border-web-papier-kante pb-1.5"><span>Material</span><span>118,00 €</span></p>
              <p className="flex justify-between font-bold text-web-papier-text"><span>Gesamt</span><span>899,00 €</span></p>
            </div>
            <span className="web-stempel mt-4 inline-block">Bezahlt</span>
          </div>
          <Handy className="web-handy-rein relative z-10 -rotate-[4deg] lg:w-[290px]">
            <HeuteBildschirm />
          </Handy>
        </div>
      </section>
    </div>
  );
}
