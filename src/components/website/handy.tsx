import { ArrowRight, Banknote, CalendarDays, Home, MapPin, MoreHorizontal, Phone, RotateCcw } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Website (30.11.2026): nachgebautes Handy mit Bildschirmen der App (Lage – relative/absolute – gibt der Aufrufer per className vor) – reine Illustration (aria-hidden),
 * Inhalte als „Beispiel“ gekennzeichnet. Aufbau wie die echte App: „Heute“ mit Zeilen statt Kartenkästen,
 * ein Messing-Hauptknopf, Leiste unten mit Heute · Termine · Geld · Mehr, Wisch-Aktionen Anrufen/Route/Nachhaken.
 */
export function Handy({ children, dunkel = false, className }: { children: ReactNode; dunkel?: boolean; className?: string }) {
  return (
    <div aria-hidden className={cn("web-handy w-[264px] shrink-0 rounded-[2.75rem] p-[9px]", className)} data-handy>
      <div
        className={cn(
          "relative flex aspect-[9/19] flex-col overflow-hidden rounded-[2.2rem] text-left",
          dunkel ? "bg-web-werkstatt text-web-werkstatt-text" : "bg-page text-web-papier-text",
        )}
      >
        <div className="flex items-center justify-between px-6 pt-3 text-[11px] font-semibold">
          <span>9:41</span>
          <span className={cn("h-[22px] w-[76px] rounded-full", dunkel ? "bg-black" : "bg-web-werkstatt")} />
          <span className="tracking-widest">•••</span>
        </div>
        {children}
      </div>
    </div>
  );
}

function Leiste({ dunkel, aktiv }: { dunkel: boolean; aktiv: "Heute" | "Geld" }) {
  const punkte = [
    { name: "Heute", icon: Home },
    { name: "Termine", icon: CalendarDays },
    { name: "Geld", icon: Banknote },
    { name: "Mehr", icon: MoreHorizontal },
  ] as const;
  return (
    <div className={cn("mt-auto grid grid-cols-4 border-t px-2 pt-2 pb-4", dunkel ? "border-web-werkstatt-linie" : "border-line")}>
      {punkte.map(({ name, icon: Icon }) => (
        <span key={name} className={cn("flex flex-col items-center gap-0.5 text-[9px] font-semibold", name === aktiv ? "" : "opacity-55")}>
          <Icon className="size-4" />
          {name}
          <span className={cn("mt-0.5 h-0.5 w-5 rounded-full", name === aktiv ? "bg-web-messing" : "bg-transparent")} />
        </span>
      ))}
    </div>
  );
}

/** „Heute“: Zahlen oben, Dringend-Kasten mit dem einzigen Messing-Knopf, Zeilen mit Trennlinien */
export function HeuteBildschirm({ dunkel = false }: { dunkel?: boolean }) {
  const linie = dunkel ? "border-web-werkstatt-linie" : "border-line";
  const leise = dunkel ? "text-web-werkstatt-leise" : "text-web-papier-leise";
  const zeilen = [
    { titel: "Wohnzimmer streichen", info: "Einsatz heute · 9:00", aktion: "Route", icon: MapPin },
    { titel: "Bad neu fliesen", info: "Neue Anfrage", aktion: "Anrufen", icon: Phone },
    { titel: "Hecke schneiden", info: "Wartet auf Antwort", aktion: "Nachhaken", icon: RotateCcw },
  ];
  return (
    <>
      <div className="px-5 pt-5">
        <p className={cn("text-[10px] font-semibold tracking-[0.12em] uppercase", leise)}>Dienstag · Beispiel</p>
        <p className="font-display text-[26px] leading-tight font-extrabold">Heute</p>
        <div className={cn("mt-3 grid grid-cols-3 border-y py-2 text-center", linie)}>
          {[
            ["Neu", "2"],
            ["Termine", "1"],
            ["Offen", "3"],
          ].map(([l, z], i) => (
            <span key={l}>
              <span className="block font-display text-lg font-extrabold">{z}</span>
              <span className={cn("block text-[9px] font-semibold", leise)}>{l}</span>
              <span className={cn("mx-auto mt-1 block h-0.5 w-5 rounded-full", i === 0 ? "bg-web-messing" : "bg-transparent")} />
            </span>
          ))}
        </div>
      </div>
      <div className={cn("mx-4 mt-3 rounded-2xl border p-3", linie, dunkel ? "bg-web-werkstatt-hoch" : "bg-surface")}>
        <p className={cn("text-[9px] font-semibold tracking-[0.12em] uppercase", leise)}>Dringend</p>
        <p className="mt-0.5 text-[13px] font-bold">Familie Berger wartet</p>
        <p className={cn("text-[10px]", leise)}>Anfrage seit gestern offen</p>
        <span className="mt-2 flex h-8 items-center justify-center gap-1 rounded-xl bg-primary text-[11px] font-bold text-on-primary">
          Antworten <ArrowRight className="size-3" />
        </span>
      </div>
      <p className={cn("mt-4 px-5 text-[9px] font-semibold tracking-[0.12em] uppercase", leise)}>Zu erledigen</p>
      <ul className="px-5">
        {zeilen.map(({ titel, info, aktion, icon: Icon }) => (
          <li key={titel} className={cn("flex items-center justify-between gap-2 border-b py-2.5 last:border-0", linie)}>
            <span>
              <span className="block text-[12px] font-bold">{titel}</span>
              <span className={cn("block text-[10px]", leise)}>{info}</span>
            </span>
            <span className={cn("flex items-center gap-1 rounded-full border px-2 py-1 text-[9px] font-bold", linie)}>
              <Icon className="size-3" />
              {aktion}
            </span>
          </li>
        ))}
      </ul>
      <Leiste dunkel={dunkel} aktiv="Heute" />
    </>
  );
}

/** Geführter Mini-Ablauf „Rechnung“: Zusammenfassung statt Formular, großer Knopf unten */
export function RechnungBildschirm({ dunkel = false }: { dunkel?: boolean }) {
  const linie = dunkel ? "border-web-werkstatt-linie" : "border-line";
  const leise = dunkel ? "text-web-werkstatt-leise" : "text-web-papier-leise";
  return (
    <>
      <div className="px-5 pt-5">
        <p className={cn("text-[10px] font-semibold tracking-[0.12em] uppercase", leise)}>Schritt 2 von 3 · Beispiel</p>
        <p className="font-display text-[22px] leading-tight font-extrabold">Rechnung prüfen</p>
        <div className="mt-2 flex gap-1">
          {[0, 1, 2].map((i) => (
            <span key={i} className={cn("h-1 flex-1 rounded-full", i < 2 ? "bg-web-messing" : dunkel ? "bg-web-werkstatt-linie" : "bg-line")} />
          ))}
        </div>
      </div>
      <div className={cn("mx-4 mt-4 rounded-2xl border p-3 text-[11px]", linie, dunkel ? "bg-web-werkstatt-hoch" : "bg-surface")}>
        <p className="text-[13px] font-bold">Wohnzimmer streichen</p>
        <p className={cn("text-[10px]", leise)}>Familie Berger</p>
        {[
          ["Wände streichen, 42 m²", "756,00 €"],
          ["Material", "118,00 €"],
          ["Anfahrt", "25,00 €"],
        ].map(([a, b]) => (
          <p key={a} className={cn("mt-2 flex justify-between border-t pt-2", linie)}>
            <span>{a}</span>
            <span className="font-semibold">{b}</span>
          </p>
        ))}
        <p className={cn("mt-2 flex justify-between border-t pt-2 font-bold", linie)}>
          <span>Gesamt</span>
          <span>899,00 €</span>
        </p>
        <p className={cn("mt-1 text-[9px]", leise)}>enthält 19 % USt.</p>
      </div>
      <div className="mt-auto px-4 pb-6">
        <span className="flex h-11 items-center justify-center rounded-2xl bg-primary text-[13px] font-bold text-on-primary">Rechnung fertigstellen</span>
      </div>
    </>
  );
}
