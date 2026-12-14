import { CalendarCheck, Inbox, ReceiptText, UserRound, Wallet } from "lucide-react";
import { appConfig } from "@/config/site";

/**
 * Website-Redesign (14.12.2026) – Abschnitt 4 „So funktioniert’s“ (Sprungmarke #ablauf).
 * Fünf Schritte an einem Messing-Strich: Computer waagerecht, Handy senkrecht. Nur CSS, keine Bewegung nötig.
 * Ablauf wie im Probe-Betrieb: Annehmen → Wann? → Kunde informieren → Fertig → Rechnung → Bezahlt.
 */
const SCHRITTE = [
  { icon: Inbox, titel: "Anfrage erhalten", text: "Über deinen Anfrage-Link oder den QR-Code auf deinem Flyer. Anrufe trägst du selbst ein." },
  { icon: UserRound, titel: "Kunden­informationen verwalten", text: "Kontakt und Anschrift landen beim Kunden. Fehlt etwas, fragst du nach." },
  { icon: CalendarCheck, titel: "Termine und Aufträge planen", text: "Annehmen, Termin vorschlagen – fest ist er, wenn dein Kunde zustimmt." },
  { icon: ReceiptText, titel: "Rechnung erstellen", text: "Arbeit fertig melden und die Rechnung direkt aus dem Auftrag schreiben." },
  { icon: Wallet, titel: "Zahlung dokumentieren", text: "Überweisung da? Ein Tipp auf „Bezahlt“ – fertig." },
] as const;

export function Ablauf() {
  return (
    <section id="ablauf" className="web-werkstatt relative overflow-hidden" aria-labelledby="ablauf-titel" data-ablauf>
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-[0.14em] text-web-werkstatt-leise uppercase">So funktioniert’s</p>
          <h2 id="ablauf-titel" className="mt-3 font-display text-4xl leading-[0.98] font-extrabold tracking-[-0.03em] text-balance text-web-werkstatt-text sm:text-5xl lg:text-6xl">
            Von der Anfrage bis zur Zahlung.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-pretty text-web-werkstatt-leise">
            {appConfig.name} führt dich Schritt für Schritt. Gesendet wird nichts von allein – jeder Schritt ist ein Tipp von dir.
          </p>
        </div>

        <ol className="relative mt-14 grid gap-9 lg:mt-20 lg:grid-cols-5 lg:gap-6">
          {/* Messing-Strich: Handy senkrecht links, Computer waagerecht durch die Nummern */}
          <span aria-hidden className="absolute top-2 bottom-2 left-[1.375rem] w-px bg-linear-to-b from-web-messing via-web-messing/60 to-transparent lg:top-[1.375rem] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto lg:bg-linear-to-r" />
          {SCHRITTE.map(({ icon: Icon, titel, text }, i) => (
            <li key={titel} className="web-rein relative flex gap-5 lg:block">
              <span className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-web-werkstatt-hoch font-display text-sm font-extrabold text-web-werkstatt-text ring-1 ring-web-werkstatt-linie">
                <span aria-hidden className="absolute -inset-1 rounded-full ring-4 ring-web-werkstatt" />
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="lg:mt-6">
                <Icon aria-hidden className="hidden size-5 text-web-werkstatt-leise lg:block" />
                <h3 className="font-display text-xl leading-tight font-bold text-web-werkstatt-text lg:mt-3">{titel}</h3>
                <p className="mt-2 text-base leading-relaxed text-web-werkstatt-leise">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
