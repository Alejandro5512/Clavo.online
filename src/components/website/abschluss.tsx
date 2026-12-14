import { ArrowRight, Mail } from "lucide-react";
import { AUSPROBIEREN_LINK, BETA_MAIL_LINK } from "@/config/links";
import { ASSET_PREFIX, appConfig } from "@/config/site";

/**
 * Website-Redesign (14.12.2026) – Abschnitt 9 „Abschluss“: starker Aufruf auf der Werkstatt-Fläche.
 * Bild: Clavo-Nagelkopf in Messing, in Blender gerendert (public/clavo-website-static/brand/3d/nagelkopf.webp,
 * eigene Datei, nichts von fremden Servern). Schwebt sanft – bei „Bewegung reduzieren“ steht es still.
 * Angaben zum Probe-Betrieb wie auf /ausprobieren. Hinweis „Unter 18: Zustimmung der Eltern“ (seit 10.12.2026).
 */
export function Abschluss() {
  return (
    <section className="web-werkstatt relative isolate overflow-hidden" aria-labelledby="abschluss-titel" data-abschluss>
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 size-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-web-messing/20 blur-[120px] lg:left-[72%]" />
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-20 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:py-32">
        <div className="lg:order-1">
          <h2 id="abschluss-titel" className="font-display text-5xl leading-[0.92] font-extrabold tracking-[-0.04em] text-balance text-web-werkstatt-text sm:text-6xl lg:text-7xl">
            Mach Schluss mit unnötigem Bürochaos.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-web-werkstatt-leise sm:text-xl">
            Entdecke, wie einfach die Verwaltung deines Betriebs sein kann.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={AUSPROBIEREN_LINK}
              className="web-knopf inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-primary px-7 text-lg font-semibold whitespace-nowrap text-on-primary hover:bg-primary-hover active:bg-primary-pressed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-accent"
              data-ausprobieren-link-unten
            >
              {appConfig.name} ausprobieren
              <ArrowRight aria-hidden className="size-5" />
            </a>
            <a
              href={BETA_MAIL_LINK}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border-2 border-web-werkstatt-linie px-6 text-base font-semibold whitespace-nowrap text-web-werkstatt-text hover:border-web-werkstatt-text active:bg-web-werkstatt-hoch focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-accent"
              data-beta-mail-unten
            >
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
          className="web-schweben mx-auto -mt-4 w-64 max-w-full drop-shadow-[0_40px_50px_rgb(0_0_0/0.55)] sm:w-80 lg:order-2 lg:mt-0 lg:w-full"
        />
      </div>
    </section>
  );
}
