import Link from "next/link";
import { anleitungMeta } from "@/components/website/nacht/anleitung";
import { Badge, BREITE, NachtKnoepfe } from "@/components/website/nacht/nacht";
import { ANLEITUNGEN } from "@/config/menue";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/** Übersicht der Anleitungen (30.12.2026). Neue Anleitung: in src/config/menue.ts eintragen, dann erscheint sie hier. */
export const metadata = anleitungMeta(
  "/info/anleitungen",
  "So fängst du an: Anleitungen für dein eigenes Business",
  "Kurze Anleitungen für den Start: Plan schreiben, Preis ausrechnen, Gewerbe anmelden und die erste Rechnung schreiben. Einfach erklärt.",
);

export default function AnleitungenSeite() {
  return (
    <div className={cn(BREITE, "pt-32 pb-24 lg:pt-44 lg:pb-36")}>
      <Badge className="nacht-auftritt mb-[30px]">Anleitungen</Badge>
      <h1 className="nacht-h1 nacht-auftritt">
        So fängst <span className="nacht-gold">du an.</span>
      </h1>
      <p className="nacht-lede nacht-auftritt mt-[26px]">Vier kurze Anleitungen, ohne Fachchinesisch. Am besten liest du sie der Reihe nach.</p>
      <ol className="mt-14 grid gap-4 md:grid-cols-2">
        {ANLEITUNGEN.map((a, i) => (
          <li key={a.ziel} data-rein={String(i % 2)}>
            <Link href={a.ziel} className="nacht-karte group flex h-full flex-col p-7 transition-colors hover:border-nacht-linie-stark sm:p-10">
              <span className="nacht-mono">{String(i + 1).padStart(2, "0")}</span>
              <span className="mt-4 text-[26px] leading-tight tracking-[-0.03em] text-balance sm:text-[34px]">{a.titel}</span>
              <span className="mt-3 mb-8 font-light text-nacht-leise">{a.kurz}</span>
              <span className="mt-auto text-[15px]">
                Anleitung lesen <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="mt-20 border-t border-nacht-linie pt-14 sm:mt-28" data-rein>
        <h2 className="text-[28px] leading-tight tracking-[-0.03em] sm:text-[40px]">Lieber gleich selbst machen?</h2>
        <p className="nacht-lede mt-4">In {siteConfig.name} gehst du dieselben Schritte direkt in der App durch.</p>
        <NachtKnoepfe className="mt-8" />
      </div>
    </div>
  );
}
