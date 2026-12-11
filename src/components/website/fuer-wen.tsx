/**
 * Website – Für wen (Überarbeitung 30.11.2026): Branchen als laufendes Messing-Band statt Etiketten.
 * Texte unverändert (CLAUDE.md: in Werbetexten nie „klein“). Die Liste steht einmal für Screenreader im Text;
 * die zweite Hälfte des Bandes ist nur die Wiederholung für die Endlos-Bewegung (aria-hidden).
 * Bei „Bewegung reduzieren“ steht das Band still und bricht in Zeilen um.
 */
const BRANCHEN = [
  "Maler",
  "Elektriker",
  "Sanitär und Heizung",
  "Fliesenleger",
  "Tischler und Schreiner",
  "Dachdecker",
  "Reinigung",
  "Garten- und Landschaftspflege",
  "Hausmeisterdienste",
  "Umzug und Transport",
] as const;

function Reihe({ versteckt = false }: { versteckt?: boolean }) {
  return (
    <ul className="web-band-reihe" aria-hidden={versteckt || undefined}>
      {BRANCHEN.map((b) => (
        <li key={b} className="flex items-center gap-6 whitespace-nowrap">
          {b}
          <span aria-hidden className="size-2.5 rounded-full border-2 border-on-primary" />
        </li>
      ))}
      <li className="flex items-center gap-6 whitespace-nowrap">
        und viele weitere
        <span aria-hidden className="size-2.5 rounded-full border-2 border-on-primary" />
      </li>
    </ul>
  );
}

export function FuerWen() {
  return (
    <section className="overflow-x-clip bg-page" aria-labelledby="fuer-wen" data-fuer-wen>
      <div className="mx-auto max-w-6xl px-4 pt-20 pb-10 sm:px-6 lg:pt-28 lg:pb-14">
        <p className="text-sm font-semibold tracking-[0.14em] text-web-papier-leise uppercase">Für wen</p>
        <h2 id="fuer-wen" className="mt-3 max-w-3xl font-display text-4xl leading-[0.98] font-extrabold tracking-[-0.03em] text-web-papier-text sm:text-5xl lg:text-6xl">
          Für alle, die Dienstleistungen anbieten.
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-web-papier-leise">
          Für Handwerk und Dienstleister – ob du gerade anfängst, allein arbeitest oder ein Team führst.
        </p>
      </div>
      <div className="web-band -rotate-[1.5deg] bg-primary py-4 font-display text-2xl font-extrabold text-on-primary sm:text-3xl lg:py-5 lg:text-4xl" data-branchen-band>
        <div className="web-band-spur">
          <Reihe />
          <Reihe versteckt />
        </div>
      </div>
      <div className="h-16 lg:h-24" />
    </section>
  );
}
