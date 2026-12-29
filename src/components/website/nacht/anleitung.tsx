import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Badge, BREITE } from "@/components/website/nacht/nacht";
import { AUSPROBIEREN_LINK } from "@/config/links";
import { ANLEITUNGEN } from "@/config/menue";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * Rahmen für alle Anleitungen („So fängst du an“). Neue Anleitung: Seite unter src/app/info/<name>/page.tsx anlegen und in
 * src/config/menue.ts (ANLEITUNGEN) eintragen.
 * Regeln: kurze Sätze, Fachwörter erklären, Beispielzahlen als Beispiel kennzeichnen. Aussagen zu Recht und Steuern nur mit
 * offizieller Quelle – und „Stand“ anpassen, wenn sie neu geprüft wurden.
 */

export const TEXTLINK = "text-nacht-text underline decoration-nacht-messing underline-offset-[3px] hover:decoration-nacht-text";

export function anleitungMeta(ziel: string, titel: string, beschreibung: string): Metadata {
  const url = `${siteConfig.websiteUrl}${ziel}`;
  return {
    title: { absolute: `${titel} | ${siteConfig.name}` },
    description: beschreibung,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: { type: "article", locale: "de_DE", siteName: siteConfig.name, title: titel, description: beschreibung, url },
  };
}

type Props = {
  ziel: string;
  ueberschrift: ReactNode;
  einleitung: string;
  schritte: { titel: string; text: ReactNode }[];
  /** Was die App an dieser Stelle wirklich macht */
  inClavo: { titel: string; punkte: string[]; hinweis: string };
  stand?: string;
  quellen?: { name: string; url: string }[];
};

export function Anleitung({ ziel, ueberschrift, einleitung, schritte, inClavo, stand, quellen }: Props) {
  const nr = ANLEITUNGEN.findIndex((a) => a.ziel === ziel);
  const naechste = ANLEITUNGEN[nr + 1];
  return (
    <article className={cn(BREITE, "pt-32 pb-24 lg:pt-44 lg:pb-36")}>
      <div className="mx-auto max-w-[760px]">
        <Badge className="nacht-auftritt mb-[26px]">
          Anleitung {nr + 1} von {ANLEITUNGEN.length}
        </Badge>
        <div className="@container">
          <h1 className="nacht-auftritt text-[clamp(40px,6vw,76px)] leading-[0.98] font-medium tracking-[-0.05em] text-balance hyphens-manual">{ueberschrift}</h1>
        </div>
        <p className="nacht-lede nacht-auftritt mt-[22px] max-w-[640px]!">{einleitung}</p>

        <ol className="mt-14 sm:mt-20">
          {schritte.map((s, i) => (
            <li key={s.titel} data-rein className="grid gap-x-8 gap-y-3 border-t border-nacht-linie py-9 sm:grid-cols-[56px_1fr] sm:py-11">
              <span aria-hidden className="nacht-mono pt-2">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <h2 className="text-[24px] leading-tight font-normal tracking-[-0.03em] text-balance sm:text-[30px]">{s.titel}</h2>
                <div className="mt-3 flex flex-col gap-3 text-[17px] font-light text-nacht-leise">{s.text}</div>
              </div>
            </li>
          ))}
        </ol>

        <section data-rein className="nacht-karte mt-6 p-7 sm:p-10" aria-labelledby="in-clavo">
          <p className="nacht-mono">So hilft dir {siteConfig.name}</p>
          <h2 id="in-clavo" className="mt-4 text-[26px] leading-tight font-normal tracking-[-0.03em] text-balance sm:text-[34px]">
            {inClavo.titel}
          </h2>
          <ul className="nacht-liste mt-7 flex flex-col gap-3.5 text-nacht-text/90">
            {inClavo.punkte.map((p) => (
              <li key={p}>
                <span className="min-w-0">{p}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-nacht-still">{inClavo.hinweis}</p>
          <a href={AUSPROBIEREN_LINK} className="nacht-knopf nacht-knopf-gold mt-7">
            {siteConfig.name} ausprobieren <span aria-hidden className="nacht-pfeil">→</span>
          </a>
        </section>

        {quellen && (
          <section className="mt-12 text-sm text-nacht-still" aria-labelledby="quellen">
            <h2 id="quellen" className="text-nacht-leise">
              Quellen · Stand {stand}
            </h2>
            <ul className="mt-1">
              {quellen.map((q) => (
                <li key={q.url}>
                  <a href={q.url} className="inline-flex min-h-11 items-center underline decoration-nacht-linie-stark underline-offset-[3px] hover:text-nacht-text">
                    {q.name}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3">Diese Anleitung ist eine Übersicht und ersetzt keine Rechts- oder Steuerberatung.</p>
          </section>
        )}

        <nav aria-label="Weiter" className="mt-14 flex flex-col gap-3 border-t border-nacht-linie pt-8 sm:flex-row sm:flex-wrap">
          {naechste && (
            <Link href={naechste.ziel} className="nacht-knopf nacht-knopf-glas">
              Weiter: {naechste.titel} <span aria-hidden className="nacht-pfeil">→</span>
            </Link>
          )}
          <Link href="/info/anleitungen" className="inline-flex min-h-12 items-center px-2 text-[15px] text-nacht-leise hover:text-nacht-text">
            Alle Anleitungen
          </Link>
        </nav>
      </div>
    </article>
  );
}

/** Beispielkasten in einem Schritt – immer sichtbar als Beispiel gekennzeichnet */
export function Beispiel({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-nacht-linie bg-white/[0.03] px-5 py-4 text-[16px]">
      <span className="nacht-mono mb-1 block">Beispiel</span>
      {children}
    </div>
  );
}

export function Punkte({ punkte }: { punkte: string[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {punkte.map((p) => (
        <li key={p} className="flex gap-3">
          <span aria-hidden className="mt-[0.75em] h-px w-3 shrink-0 bg-nacht-messing" />
          <span className="min-w-0">{p}</span>
        </li>
      ))}
    </ul>
  );
}
