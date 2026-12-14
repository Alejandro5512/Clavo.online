"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NailMark } from "@/components/ui/nail-mark";
import { appConfig } from "@/config/site";
import { ANMELDEN_LINK, AUSPROBIEREN_LINK } from "@/config/links";
import { cn } from "@/lib/cn";

/**
 * Website-Redesign (14.12.2026) – Navigation: bleibt beim Scrollen oben stehen.
 * Sprungmarken nur innerhalb der Startseite; Anmelden und Ausprobieren gehören der App
 * (volle Adresse aus links.ts, normales <a>). Am Handy ein Menü zum Aufklappen –
 * Tippflächen mindestens 44 px, nichts nur per Hover, Escape und Antippen eines Links schließen es.
 */
const SPRUNGMARKEN = [
  { href: "#funktionen", text: "Funktionen" },
  { href: "#ablauf", text: "So funktioniert’s" },
  { href: "#fuer-wen", text: "Für wen?" },
  { href: "#faq", text: "FAQ" },
] as const;

const FOKUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-accent";

export function Navigation() {
  const [offen, setOffen] = useState(false);

  useEffect(() => {
    if (!offen) return;
    const beiTaste = (e: KeyboardEvent) => e.key === "Escape" && setOffen(false);
    window.addEventListener("keydown", beiTaste);
    return () => window.removeEventListener("keydown", beiTaste);
  }, [offen]);

  return (
    <header className="sticky top-0 z-50 border-b border-web-werkstatt-linie/70 bg-web-werkstatt/85 text-web-werkstatt-text backdrop-blur-md" data-navigation>
      <nav aria-label="Hauptmenü" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#" className={cn("inline-flex min-h-11 items-center gap-2 rounded-lg font-display text-lg font-bold", FOKUS)} aria-label={`${appConfig.name} – nach oben`}>
          <NailMark className="size-6" />
          {appConfig.name}
        </a>

        {/* Computer: Sprungmarken in der Mitte, rechts Anmelden und Hauptknopf */}
        <ul className="hidden items-center gap-1 lg:flex">
          {SPRUNGMARKEN.map((m) => (
            <li key={m.href}>
              <a href={m.href} className={cn("inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-web-werkstatt-leise transition-colors hover:text-web-werkstatt-text", FOKUS)}>
                {m.text}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-2 lg:flex">
          <a href={ANMELDEN_LINK} className={cn("inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold transition-colors hover:bg-web-werkstatt-hoch", FOKUS)}>
            Anmelden
          </a>
          <a
            href={AUSPROBIEREN_LINK}
            className={cn("inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-hover active:bg-primary-pressed", FOKUS)}
            data-ausprobieren-link
          >
            Jetzt ausprobieren
            <ArrowRight aria-hidden className="size-4" />
          </a>
        </div>

        {/* Handy und Tablet: Menü-Knopf */}
        <button
          type="button"
          onClick={() => setOffen((o) => !o)}
          aria-expanded={offen}
          aria-controls="menue-handy"
          className={cn("inline-flex size-11 items-center justify-center rounded-lg hover:bg-web-werkstatt-hoch lg:hidden", FOKUS)}
        >
          {offen ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
          <span className="sr-only">{offen ? "Menü schließen" : "Menü öffnen"}</span>
        </button>
      </nav>

      <div id="menue-handy" hidden={!offen} className="border-t border-web-werkstatt-linie lg:hidden">
        <ul className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
          {SPRUNGMARKEN.map((m) => (
            <li key={m.href}>
              <a href={m.href} onClick={() => setOffen(false)} className={cn("flex min-h-12 items-center rounded-lg px-2 text-base font-medium", FOKUS)}>
                {m.text}
              </a>
            </li>
          ))}
        </ul>
        <div className="mx-auto grid max-w-6xl gap-2 px-4 pb-5 sm:grid-cols-2 sm:px-6">
          <a href={ANMELDEN_LINK} className={cn("inline-flex min-h-12 items-center justify-center rounded-xl border-2 border-web-werkstatt-linie text-base font-semibold", FOKUS)}>
            Anmelden
          </a>
          <a
            href={AUSPROBIEREN_LINK}
            className={cn("inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary text-base font-semibold text-on-primary active:bg-primary-pressed", FOKUS)}
            data-ausprobieren-link
          >
            Jetzt ausprobieren
            <ArrowRight aria-hidden className="size-5" />
          </a>
        </div>
      </div>
    </header>
  );
}
