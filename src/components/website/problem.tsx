import { Check, FileSpreadsheet, FileText, Mail, MessageCircle, NotebookPen, X } from "lucide-react";
import { NailMark } from "@/components/ui/nail-mark";
import { appConfig } from "@/config/site";

/**
 * Website-Redesign (14.12.2026) – Abschnitt 2 „Das Problem“: kompakter Vergleich
 * „verstreut“ (Papier, gekippte Zettel) gegen „an einem Ort“ (Werkstatt, gerade Liste).
 * Fünf Zeilen links und rechts stehen sich genau gegenüber. Keine Zahlen, keine Garantien.
 */
const VORHER = [
  "Zu viele verschiedene Programme",
  "Kundendaten überall verstreut",
  "Termine im Kopf oder auf Zetteln",
  "Papierkram nach Feierabend",
  "Rechnungen mühsam zusammengebastelt",
] as const;

const NACHHER = [
  "Eine App für den ganzen Ablauf",
  "Kunden mit Kontakt und Anschrift an einem Ort",
  "Ein Kalender für alle Termine",
  "Schritt für Schritt geführt – auch unterwegs",
  "Rechnung direkt aus dem Auftrag",
] as const;

/** Verstreute Zettel – reiner Schmuck */
const ZETTEL = [
  { text: "WhatsApp", icon: MessageCircle, lage: "left-[4%] top-[8%] -rotate-6" },
  { text: "Excel-Liste", icon: FileSpreadsheet, lage: "right-[6%] top-[2%] rotate-3" },
  { text: "Notizblock", icon: NotebookPen, lage: "left-[28%] top-[42%] rotate-2" },
  { text: "E-Mails", icon: Mail, lage: "right-[2%] top-[52%] -rotate-3" },
  { text: "Word-Vorlage", icon: FileText, lage: "left-[2%] bottom-[4%] rotate-[4deg]" },
] as const;

export function Problem() {
  return (
    <section className="bg-page" aria-labelledby="problem-titel" data-problem>
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-[0.14em] text-web-papier-leise uppercase">Kennst du das?</p>
          <h2 id="problem-titel" className="mt-3 font-display text-4xl leading-[0.98] font-extrabold tracking-[-0.03em] text-balance text-web-papier-text sm:text-5xl lg:text-6xl">
            Zettel hier, WhatsApp da, Excel dort.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-pretty text-web-papier-leise">
            Wenn alles an verschiedenen Stellen liegt, geht Zeit fürs Suchen drauf – und manches geht verloren.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-2">
          {/* Ohne Clavo */}
          <div className="web-rein rounded-[1.75rem] border border-web-papier-kante bg-web-papier p-6 sm:p-8">
            <p className="text-sm font-semibold text-web-papier-leise">Ohne {appConfig.name}</p>
            <div aria-hidden className="relative mt-5 h-44 sm:h-48">
              {ZETTEL.map(({ text, icon: Icon, lage }) => (
                <span key={text} className={`absolute inline-flex items-center gap-2 rounded-lg bg-surface px-3 py-2 text-sm font-semibold text-web-papier-text shadow-[0_8px_18px_-10px_rgb(21_23_28/0.45)] ${lage}`}>
                  <Icon className="size-4 text-web-papier-leise" />
                  {text}
                </span>
              ))}
            </div>
            <ul className="mt-6 divide-y divide-web-papier-kante border-t border-web-papier-kante">
              {VORHER.map((v) => (
                <li key={v} className="flex items-center gap-3 py-3 text-base text-web-papier-text">
                  <span aria-hidden className="flex size-6 shrink-0 items-center justify-center rounded-full bg-web-papier-kante">
                    <X className="size-3.5 text-web-papier-leise" />
                  </span>
                  {v}
                </li>
              ))}
            </ul>
          </div>

          {/* Mit Clavo */}
          <div className="web-rein web-werkstatt rounded-[1.75rem] p-6 sm:p-8">
            <p className="text-sm font-semibold text-web-werkstatt-leise">Mit {appConfig.name}</p>
            <div aria-hidden className="relative mt-5 flex h-44 items-center justify-center sm:h-48">
              {/* Vier Bereiche laufen in einem Punkt zusammen */}
              <svg viewBox="0 0 320 180" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
                {[
                  [40, 30],
                  [280, 30],
                  [40, 150],
                  [280, 150],
                ].map(([x, y]) => (
                  <line key={`${x}-${y}`} x1={x} y1={y} x2={160} y2={90} stroke="var(--color-web-werkstatt-linie)" strokeWidth="1.5" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
                ))}
              </svg>
              {["Anfragen", "Termine", "Kunden", "Rechnungen"].map((t, i) => (
                <span
                  key={t}
                  className={`absolute rounded-full border border-web-werkstatt-linie bg-web-werkstatt-hoch px-3 py-1.5 text-sm font-semibold text-web-werkstatt-text ${
                    ["top-[4%] left-0", "top-[4%] right-0", "bottom-[4%] left-0", "right-0 bottom-[4%]"][i]
                  }`}
                >
                  {t}
                </span>
              ))}
              <span className="relative flex size-16 items-center justify-center rounded-2xl bg-web-werkstatt ring-1 ring-web-werkstatt-linie shadow-[0_0_40px_-6px_rgb(184_145_79/0.5)]">
                <NailMark className="size-9" />
              </span>
            </div>
            <ul className="mt-6 divide-y divide-web-werkstatt-linie border-t border-web-werkstatt-linie">
              {NACHHER.map((n) => (
                <li key={n} className="flex items-center gap-3 py-3 text-base text-web-werkstatt-text">
                  <span aria-hidden className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary">
                    <Check className="size-3.5 text-on-primary" />
                  </span>
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
