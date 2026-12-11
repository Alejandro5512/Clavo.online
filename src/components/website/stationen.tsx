import { appConfig } from "@/config/site";
import { FadenBuehne } from "./faden-buehne";
import { Pinnkarte } from "./pinnkarte";

/**
 * Website „Die Pinnwand“ – Schritt 2 (30.11.2026): der Messing-Faden über die vier Stationen.
 * Texte nur über echte Funktionen und Regeln (CLAUDE.md, Abschnitt 5): Termin erst mit Zustimmung
 * (Ausnahme: im Wunschtermin), Rechnung erst nach „fertig gemeldet“, nichts wird ohne Tipp gesendet.
 */
const STATIONEN = [
  {
    titel: "Anfrage",
    text: "Kommt über deinen Anfrage-Link oder den QR-Code auf deinem Flyer. Anrufe und E-Mails trägst du selbst ein.",
    neigung: -2,
  },
  {
    titel: "Termin",
    text: "Du schlägst einen Termin vor, dein Kunde stimmt zu. Passt er in den Wunschtermin, sagst du direkt zu.",
    neigung: 1.5,
  },
  {
    titel: "Rechnung",
    text: "Ist die Arbeit fertig gemeldet, schreibst du die Rechnung direkt aus dem Auftrag.",
    neigung: -1,
  },
  {
    titel: "Bezahlt",
    text: "Ist die Überweisung da: mit einem Tipp „Bezahlt“ eintragen.",
    neigung: 2,
  },
] as const;

/** Versatz auf dem Computer, damit die Karten wie von Hand angepinnt wirken */
const VERSATZ = ["lg:mt-0", "lg:mt-16", "lg:mt-6", "lg:mt-20"] as const;

export function Stationen() {
  return (
    <section className="web-werkstatt relative overflow-hidden" aria-labelledby="stationen-titel" data-faden-abschnitt>
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-24 sm:px-6 lg:flex lg:min-h-dvh lg:flex-col lg:justify-center lg:py-16">
        <p className="text-sm font-semibold tracking-[0.14em] text-web-werkstatt-leise uppercase">So läuft ein Auftrag</p>
        <h2 id="stationen-titel" className="mt-3 max-w-3xl font-display text-4xl leading-[0.98] font-extrabold tracking-[-0.03em] text-web-werkstatt-text sm:text-5xl lg:text-6xl">
          Ein Faden. Vier Stationen.
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-web-werkstatt-leise">
          {appConfig.name} schickt nichts von allein – jeder Schritt ist ein Tipp von dir.
        </p>

        <FadenBuehne className="mt-14 lg:mt-20">
          <ol className="relative z-10 flex flex-col gap-12 lg:grid lg:grid-cols-4 lg:gap-6">
            {STATIONEN.map((s, i) => (
              <Pinnkarte
                key={s.titel}
                as="li"
                neigung={s.neigung}
                className={`w-[86%] sm:w-[70%] lg:w-auto ${i % 2 ? "self-end" : "self-start"} ${VERSATZ[i]}`}
                data-station={s.titel}
                data-neigung={String(s.neigung)}
              >
                <p className="font-display text-sm font-bold tracking-[0.14em] text-web-papier-leise">
                  <span className="sr-only">Station </span>0{i + 1}
                </p>
                <h3 className="mt-1 font-display text-3xl font-extrabold tracking-[-0.02em]">{s.titel}</h3>
                <p className="mt-3 text-base leading-relaxed text-web-papier-leise">{s.text}</p>
              </Pinnkarte>
            ))}
          </ol>
        </FadenBuehne>
      </div>
    </section>
  );
}
