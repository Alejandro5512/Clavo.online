import { Eye } from "lucide-react";
import type { ReactNode } from "react";
import { appConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * Website – Funktionen (Überarbeitung 30.11.2026): abwechslungsreiches Raster statt lauter Pinnkarten.
 * Nur Funktionen, die es im Profil Simple Solo gibt (src/config/profiles.ts: Angebote und
 * „Formular auf eigener Website“ sind dort aus und werden deshalb nicht gezeigt).
 * Bilder in den Kacheln sind Illustrationen (aria-hidden), Beispielinhalte als „Beispiel“ gekennzeichnet.
 */
type Art = "papier" | "dunkel" | "messing";

const FARBE: Record<Art, { flaeche: string; leise: string }> = {
  papier: { flaeche: "bg-web-papier text-web-papier-text", leise: "text-web-papier-leise" },
  dunkel: { flaeche: "bg-web-werkstatt text-web-werkstatt-text", leise: "text-web-werkstatt-leise" },
  messing: { flaeche: "bg-primary text-on-primary", leise: "text-on-primary" },
};

function Kachel({ art, titel, text, bild, className }: { art: Art; titel: string; text: string; bild?: ReactNode; className?: string }) {
  const f = FARBE[art];
  return (
    <li className={cn("web-kachel web-kachel-rein flex flex-col gap-5 overflow-hidden rounded-[1.75rem] p-6 lg:p-7", f.flaeche, className)}>
      <div>
        <h3 className="font-display text-2xl leading-[1.05] font-extrabold tracking-[-0.02em] lg:text-[1.7rem]">{titel}</h3>
        <p className={cn("mt-2 text-base leading-relaxed", f.leise)}>{text}</p>
      </div>
      {bild && (
        <div aria-hidden className="mt-auto">
          {bild}
        </div>
      )}
    </li>
  );
}

/** Dekorativer QR-Code (fest erzeugtes Muster, kein echter Link) */
function QrBild() {
  const n = 21;
  const finder = (x: number, y: number) => {
    for (const [fx, fy] of [[0, 0], [n - 7, 0], [0, n - 7]]) {
      const dx = x - fx;
      const dy = y - fy;
      if (dx >= 0 && dx < 7 && dy >= 0 && dy < 7) return dx === 0 || dy === 0 || dx === 6 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4) ? 1 : 0;
    }
    return -1;
  };
  const zellen: [number, number][] = [];
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const f = finder(x, y);
      const an = f === -1 ? ((x * 7 + y * 13 + x * y * 3) % 5) < 2 : f === 1;
      if (an) zellen.push([x, y]);
    }
  return (
    <div className="inline-block rounded-2xl bg-white p-3 shadow-[0_10px_24px_-12px_rgb(0_0_0/0.45)]">
      <svg viewBox={`0 0 ${n} ${n}`} className="size-28 lg:size-32" shapeRendering="crispEdges">
        {zellen.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#15171c" />
        ))}
      </svg>
    </div>
  );
}

function FormularBild() {
  return (
    <div className="rounded-2xl bg-surface p-4 text-sm text-web-papier-text shadow-[0_14px_30px_-16px_rgb(21_23_28/0.5)]">
      <p className="text-xs font-semibold tracking-[0.12em] text-web-papier-leise uppercase">Anfrage an Malerbetrieb · Beispiel</p>
      <p className="mt-3 font-semibold">Was soll gemacht werden?</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {["Streichen", "Tapezieren", "Lackieren"].map((c, i) => (
          <span key={c} className={cn("rounded-full border px-3 py-1 text-xs font-semibold", i === 0 ? "border-web-papier-text bg-web-papier-text text-web-papier" : "border-line")}>
            {c}
          </span>
        ))}
      </div>
      <p className="mt-3 font-semibold">Wie viele Räume?</p>
      <div className="mt-2 h-9 rounded-xl border border-line px-3 leading-9 text-web-papier-leise">2 Räume</div>
      <p className="mt-3 font-semibold">Wann?</p>
      <div className="mt-2 h-9 rounded-xl border border-line px-3 leading-9 text-web-papier-leise">Nächste Woche</div>
      <div className="mt-4 h-10 rounded-xl bg-web-werkstatt text-center leading-10 font-semibold text-web-werkstatt-text">Anfrage senden</div>
    </div>
  );
}

function ChatBild() {
  return (
    <div className="space-y-2 text-sm">
      <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-web-werkstatt px-4 py-2.5 text-web-werkstatt-text">Wie groß ist die Fläche ungefähr?</p>
      <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-surface px-4 py-2.5 text-web-papier-text">Etwa 40 m², zwei Fenster.</p>
      <p className="pt-1 text-xs text-web-papier-leise">Beispiel · Antwort steht direkt in der Anfrage</p>
    </div>
  );
}

function WocheBild() {
  const tage = ["Mo", "Di", "Mi", "Do", "Fr"];
  return (
    <div>
      <div className="grid grid-cols-5 gap-1.5 text-center text-sm font-semibold">
        {tage.map((t, i) => (
          <span
            key={t}
            className={cn(
              "rounded-xl py-3",
              i === 2 ? "bg-primary text-on-primary" : i >= 1 && i <= 3 ? "border-2 border-dashed border-web-werkstatt-leise" : "bg-web-werkstatt-hoch",
            )}
          >
            {t}
          </span>
        ))}
      </div>
      <p className="mt-2 text-xs text-web-werkstatt-leise">Beispiel · gestrichelt: Wunschtermin des Kunden</p>
    </div>
  );
}

function RechnungBild() {
  return (
    <div className="web-zettel ml-auto max-w-sm rotate-[-2deg] text-sm">
      <p className="flex justify-between text-xs font-semibold tracking-[0.12em] text-web-papier-leise uppercase">
        <span>Rechnung · Beispiel</span>
        <span>PDF</span>
      </p>
      {[
        ["Wände streichen, 42 m²", "756,00 €"],
        ["Material", "118,00 €"],
        ["Anfahrt", "25,00 €"],
      ].map(([a, b]) => (
        <p key={a} className="mt-2 flex justify-between border-b border-dashed border-web-papier-kante pb-2">
          <span>{a}</span>
          <span>{b}</span>
        </p>
      ))}
      <p className="mt-2 flex justify-between font-bold">
        <span>Gesamt</span>
        <span>899,00 €</span>
      </p>
      <p className="text-xs text-web-papier-leise">darin enthalten 19 % USt.: 143,54 €</p>
    </div>
  );
}

export function Funktionen() {
  return (
    <section id="funktionen" className="scroll-mt-4 bg-web-wand" aria-labelledby="das-kann">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <p className="text-sm font-semibold tracking-[0.14em] text-web-papier-leise uppercase">Funktionen</p>
        <h2 id="das-kann" className="mt-3 max-w-3xl font-display text-4xl leading-[0.98] font-extrabold tracking-[-0.03em] text-web-papier-text sm:text-5xl lg:text-6xl">
          Das kann {appConfig.name}.
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-web-papier-leise">Von der ersten Anfrage bis zum Geld auf dem Konto – ohne Zettelwirtschaft.</p>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-16 lg:grid-cols-6">
          <Kachel
            art="papier"
            className="col-span-2 lg:col-span-3 lg:row-span-2"
            titel="Dein Anfrageformular – passend zur Branche"
            text="Kunden fragen über deinen Link an. Das Formular passt zu deiner Branche, dazu bis zu fünf eigene Fragen."
            bild={<FormularBild />}
          />
          <Kachel
            art="dunkel"
            className="col-span-2 lg:col-span-3"
            titel="Link und QR-Code"
            text="Teile deinen Anfrage-Link – oder druck den QR-Code auf einen Flyer, den du direkt in der App gestaltest."
            bild={<QrBild />}
          />
          <Kachel
            art="papier"
            className="col-span-2 lg:col-span-3"
            titel="Fehlt etwas? Nachfragen."
            text="Du fragst fehlende Angaben beim Kunden nach. Seine Antwort landet direkt in der Anfrage."
            bild={<ChatBild />}
          />
          <Kachel
            art="dunkel"
            className="col-span-2 lg:col-span-2"
            titel="Im Wunschtermin? Direkt zusagen."
            text="Sonst schlägst du einen Termin vor – fest ist er, wenn dein Kunde zustimmt."
            bild={<WocheBild />}
          />
          <Kachel
            art="messing"
            className="col-span-1 lg:col-span-2"
            titel="Erst ansehen?"
            text="Schlag eine Besichtigung vor – auf Wunsch mit Hinweis, ob sie etwas kostet."
            bild={<Eye className="size-10" />}
          />
          <Kachel
            art="papier"
            className="col-span-1 lg:col-span-2"
            titel="Ein Tipp: bezahlt."
            text="Überweisung da? „Bezahlt“ – sofort eingetragen."
            bild={<span className="web-stempel">Bezahlt</span>}
          />
          <Kachel
            art="papier"
            className="col-span-2 lg:col-span-4"
            titel="Rechnung direkt aus dem Auftrag"
            text="Als PDF, sobald die Arbeit fertig gemeldet ist. Deine Preise sind Endpreise – die Umsatzsteuer (0, 7 oder 19 %) wird herausgerechnet."
            bild={<RechnungBild />}
          />
          <Kachel
            art="dunkel"
            className="col-span-2 lg:col-span-2"
            titel="Woher kommen deine Anfragen?"
            text="Du siehst, ob Kunden über deinen Anfrage-Link kommen, anrufen, schreiben oder dich empfohlen bekommen."
            bild={
              <div className="flex flex-wrap gap-2 text-xs font-semibold">
                {["Anfrage-Link", "Telefon", "WhatsApp", "E-Mail", "Persönlich", "Empfehlung"].map((h) => (
                  <span key={h} className="rounded-full border border-web-werkstatt-linie px-3 py-1.5">
                    {h}
                  </span>
                ))}
              </div>
            }
          />
        </ul>
      </div>
    </section>
  );
}
