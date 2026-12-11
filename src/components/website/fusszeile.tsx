import { NailMark } from "@/components/ui/nail-mark";
import { AVV_LINK, DATENSCHUTZ_LINK, IMPRESSUM_LINK, NUTZUNGSBEDINGUNGEN_LINK } from "@/config/links";
import { siteConfig } from "@/config/site";

/**
 * Fußzeile auf der dunklen Werkstatt-Fläche – auf jeder Seite der Website.
 * Die Rechtstexte liegen in der App (clavo.online) – hier nur Links darauf. Tippflächen ≥ 44 px.
 */
const RECHTSLINK =
  "inline-flex min-h-11 items-center font-medium text-web-werkstatt-text underline decoration-web-werkstatt-linie underline-offset-4 hover:decoration-web-werkstatt-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-accent";

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2 font-display text-lg font-bold text-web-werkstatt-text">
      <NailMark className="size-6" />
      {siteConfig.name}
    </span>
  );
}

export function Fusszeile() {
  return (
    <footer className="web-werkstatt border-t border-web-werkstatt-linie" data-fusszeile>
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <Logo />
        <nav className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm" aria-label="Rechtliches" data-rechtliches>
          <a href={IMPRESSUM_LINK} className={RECHTSLINK}>
            Impressum
          </a>
          <a href={DATENSCHUTZ_LINK} className={RECHTSLINK}>
            Datenschutz
          </a>
          <a href={NUTZUNGSBEDINGUNGEN_LINK} className={RECHTSLINK}>
            Nutzungsbedingungen
          </a>
          <a href={AVV_LINK} className={`${RECHTSLINK} min-w-11`}>
            AVV
          </a>
        </nav>
        <p className="text-sm text-web-werkstatt-leise">© 2026 {siteConfig.name}</p>
      </div>
    </footer>
  );
}
