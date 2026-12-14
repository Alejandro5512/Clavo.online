import { Droplets, Hammer, House, KeyRound, LayoutGrid, Paintbrush, Plus, Sparkles, Trees, Truck, Zap } from "lucide-react";

/**
 * Website-Redesign (14.12.2026) – Abschnitt 6 „Für wen“ (Sprungmarke #fuer-wen):
 * ruhiges Raster statt Laufband – jede Branche steht genau einmal da.
 * Texte wie bisher (CLAUDE.md: in Werbetexten nie „klein“).
 */
const BRANCHEN = [
  { name: "Maler", icon: Paintbrush },
  { name: "Elektriker", icon: Zap },
  { name: "Sanitär und Heizung", icon: Droplets },
  { name: "Fliesenleger", icon: LayoutGrid },
  { name: "Tischler und Schreiner", icon: Hammer },
  { name: "Dachdecker", icon: House },
  { name: "Reinigung", icon: Sparkles },
  { name: "Garten- und Landschaftspflege", icon: Trees },
  { name: "Hausmeisterdienste", icon: KeyRound },
  { name: "Umzug und Transport", icon: Truck },
] as const;

export function FuerWen() {
  return (
    <section id="fuer-wen" className="bg-web-wand" aria-labelledby="fuer-wen-titel" data-fuer-wen>
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:py-28">
        <div>
          <p className="text-sm font-semibold tracking-[0.14em] text-web-papier-leise uppercase">Für wen?</p>
          <h2 id="fuer-wen-titel" className="mt-3 font-display text-4xl leading-[0.98] font-extrabold tracking-[-0.03em] text-balance text-web-papier-text sm:text-5xl lg:text-6xl">
            Für alle, die Dienstleistungen anbieten.
          </h2>
          <p className="mt-4 max-w-xl text-lg text-pretty text-web-papier-leise">
            Für Handwerk und Dienstleister – ob du gerade anfängst, allein arbeitest oder ein Team führst. Das Anfrageformular passt sich deiner Branche an.
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
          {BRANCHEN.map(({ name, icon: Icon }) => (
            <li key={name} className="flex min-h-14 items-center gap-3 rounded-2xl bg-web-papier px-4 py-3 text-sm font-semibold text-web-papier-text ring-1 ring-web-papier-kante sm:text-base">
              <Icon aria-hidden className="size-5 shrink-0 text-web-papier-leise" />
              <span className="leading-tight">{name}</span>
            </li>
          ))}
          <li className="flex min-h-14 items-center gap-3 rounded-2xl border-2 border-dashed border-web-papier-kante px-4 py-3 text-sm font-semibold text-web-papier-leise sm:text-base">
            <Plus aria-hidden className="size-5 shrink-0" />
            und viele weitere
          </li>
        </ul>
      </div>
    </section>
  );
}
