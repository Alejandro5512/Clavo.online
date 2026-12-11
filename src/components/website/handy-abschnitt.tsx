import { Hand, MoonStar, MousePointerClick, ListChecks } from "lucide-react";
import { Handy, HeuteBildschirm, RechnungBildschirm } from "./handy";

/**
 * Website – „Gebaut fürs Handy“ (30.11.2026): zwei Handys (hell und dunkel) und vier echte
 * Bedienprinzipien der App (CLAUDE.md, Abschnitt 4 und 7): großer Hauptknopf unten, Wisch-Aktionen,
 * geführte Mini-Abläufe statt Formular, Dunkelmodus automatisch nach Handy-Einstellung.
 */
const PUNKTE = [
  { icon: MousePointerClick, titel: "Ein großer Knopf, genau unter dem Daumen.", text: "Jeder Bildschirm hat einen Hauptknopf unten – bedienbar mit einer Hand, auch auf der Baustelle." },
  { icon: Hand, titel: "Wischen statt suchen.", text: "Auf „Heute“ zur Seite wischen: anrufen, Route starten oder nachhaken." },
  { icon: ListChecks, titel: "Schritt für Schritt statt langer Formulare.", text: "Rechnung, Termin, Antwort – kurze geführte Abläufe mit einer Zusammenfassung zum Prüfen." },
  { icon: MoonStar, titel: "Hell oder dunkel – wie dein Handy.", text: "Die App folgt automatisch deiner Handy-Einstellung." },
] as const;

export function HandyAbschnitt() {
  return (
    <section className="web-werkstatt relative overflow-hidden" aria-labelledby="handy-titel" data-handy-abschnitt>
      <div className="mx-auto grid max-w-6xl gap-14 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-10 lg:py-28">
        <div>
          <p className="text-sm font-semibold tracking-[0.14em] text-web-werkstatt-leise uppercase">Gebaut fürs Handy</p>
          <h2 id="handy-titel" className="mt-3 font-display text-4xl leading-[0.98] font-extrabold tracking-[-0.03em] text-web-werkstatt-text sm:text-5xl lg:text-6xl">
            Eine Hand frei reicht.
          </h2>
          <ul className="mt-10 space-y-7">
            {PUNKTE.map(({ icon: Icon, titel, text }) => (
              <li key={titel} className="web-kachel-rein flex gap-4">
                <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-web-werkstatt-linie text-web-messing">
                  <Icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl leading-tight font-bold text-web-werkstatt-text">{titel}</h3>
                  <p className="mt-1.5 text-base leading-relaxed text-web-werkstatt-leise">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex justify-center pb-6 lg:pb-0" data-handys>
          <Handy dunkel className="web-kachel-rein absolute top-10 left-1/2 -translate-x-[88%] rotate-[-8deg] scale-[0.88] opacity-95 sm:-translate-x-[95%]">
            <HeuteBildschirm dunkel />
          </Handy>
          <Handy className="web-kachel-rein relative translate-x-[22%] rotate-[4deg] sm:translate-x-[30%]">
            <RechnungBildschirm />
          </Handy>
        </div>
      </div>
    </section>
  );
}
