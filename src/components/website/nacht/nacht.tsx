import { Home } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { MenueHandy, MenueZeile } from "@/components/website/nacht/menue";
import { ANMELDEN_LINK, AUSPROBIEREN_LINK, AVV_LINK, DATENSCHUTZ_LINK, IMPRESSUM_LINK, NUTZUNGSBEDINGUNGEN_LINK } from "@/config/links";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * Design „Nacht“ (16.12.2026) – Bausteine für alle Seiten unter /info/…, passend zu www.clavo.online.
 * Stile in src/app/globals.css (Klassen nacht-…). Links in die App immer <a> mit Adresse aus src/config/links.ts.
 */

/** Startseite: immer www.clavo.online – egal, unter welcher Adresse die Infoseite gerade geöffnet ist */
const STARTSEITE = `${siteConfig.websiteUrl}/`;

/** Seitenbreite wie auf der Startseite: höchstens 1240 px bzw. 92 % */
export const BREITE = "mx-auto w-[min(1240px,92vw)]";

/** Abstand zwischen Abschnitten: am Handy knapper (Seite bleibt kurz), am Computer viel Luft */
export const ABSCHNITT = "relative py-16 sm:py-32 lg:py-40";

/* ---------- Logo ---------- */

export function NachtLogo() {
  return (
    <span className="inline-flex items-center gap-[9px] font-[family-name:var(--font-bricolage)] text-[21px] font-bold tracking-[-0.02em] text-nacht-text">
      <svg viewBox="0 0 32 32" aria-hidden className="size-[26px] shrink-0 text-nacht-messing drop-shadow-[0_0_10px_rgb(201_164_92/0.45)]">
        <circle cx="16" cy="16" r="12.5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        <circle cx="16" cy="16" r="6" fill="currentColor" />
      </svg>
      {siteConfig.name}
    </span>
  );
}

/* ---------- Kopfzeile ---------- */

export function NachtKopf() {
  return (
    <header className="nacht-kopf py-3 sm:py-4" data-nacht-kopf>
      <div className={cn(BREITE, "flex items-center justify-between gap-6")}>
        {/* Startseite liegt auf www.clavo.online in einem eigenen Projekt: volle Adresse, kein <Link> */}
        <a href={STARTSEITE} className="inline-flex min-h-11 items-center rounded-lg" aria-label={`${siteConfig.name} – zur Startseite`}>
          <NachtLogo />
        </a>
        <MenueZeile />
        <div className="flex items-center gap-2.5 text-sm min-[901px]:gap-[18px]">
          <a href={AUSPROBIEREN_LINK} className="nacht-knopf nacht-knopf-gold min-h-11! px-[18px]! text-sm!">
            <span className="max-[420px]:capitalize">
              <span className="max-[420px]:hidden">Jetzt </span>ausprobieren
            </span>{" "}
            <span aria-hidden className="nacht-pfeil max-[420px]:hidden">→</span>
          </a>
          <MenueHandy />
        </div>
      </div>
    </header>
  );
}

/* ---------- Fußzeile ---------- */

const RECHTLICHES = [
  { name: "Impressum", ziel: IMPRESSUM_LINK },
  { name: "Datenschutz", ziel: DATENSCHUTZ_LINK },
  { name: "Nutzungsbedingungen", ziel: NUTZUNGSBEDINGUNGEN_LINK },
  { name: "AVV", ziel: AVV_LINK },
] as const;

export function NachtFuss() {
  return (
    <footer className="relative z-[2] border-t border-nacht-linie bg-nacht pt-10 pb-12">
      <div className={cn(BREITE, "flex flex-col gap-y-3 text-sm text-nacht-still sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-5")}>
        <div className="flex items-center gap-x-6">
          <span>© 2026 {siteConfig.name}</span>
          <Link href="/info/clavo-studio" className="inline-flex min-h-11 items-center transition-colors hover:text-nacht-text">
            Clavo Studio
          </Link>
          <Link href="/info/fragen" className="inline-flex min-h-11 items-center transition-colors hover:text-nacht-text">
            Fragen
          </Link>
          <a href={ANMELDEN_LINK} className="inline-flex min-h-11 items-center transition-colors hover:text-nacht-text">
            Anmelden
          </a>
        </div>
        {/* Handy: zwei ordentliche Spalten statt eines einzelnen Links in der letzten Zeile */}
        <nav aria-label="Rechtliches" className="grid grid-cols-2 gap-x-6 sm:flex sm:flex-wrap">
          {RECHTLICHES.map((r) => (
            <a key={r.name} href={r.ziel} className="inline-flex min-h-11 min-w-11 items-center transition-colors hover:text-nacht-text">
              {r.name}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

/* ---------- Bausteine für die Seiten ---------- */

/** Mono-Label über jeder Sektion: „02 — FUNKTIONEN“ mit kurzer Linie */
export function Eyebrow({ nummer, children }: { nummer: string; children: ReactNode }) {
  return (
    <p className="nacht-mono mb-[22px] flex items-center gap-[14px]">
      <span className="text-nacht-messing">{nummer}</span>
      <span aria-hidden className="h-px w-12 bg-nacht-linie-stark" />
      <span>{children}</span>
    </p>
  );
}

/** Badge oben im Hero mit pulsierendem Messing-Punkt */
export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("nacht-badge", className)}>
      <span aria-hidden className="nacht-punkt" />
      {children}
    </p>
  );
}

/** Die zwei Wege von jeder Infoseite: Ausprobieren (App, <a>) und Startseite (eigenes Projekt auf www.clavo.online, <a>) */
export function NachtKnoepfe({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap", className)}>
      <a href={AUSPROBIEREN_LINK} className="nacht-knopf nacht-knopf-gold">
        {siteConfig.name} jetzt ausprobieren <span aria-hidden className="nacht-pfeil">→</span>
      </a>
      {/* Startseite ist ein eigenes Projekt, siehe Kopfzeile */}
      <a href={STARTSEITE} className="nacht-knopf nacht-knopf-glas">
        <Home aria-hidden className="size-4" />
        Zur Startseite
      </a>
    </div>
  );
}
