import { ArrowRight, Banknote, CalendarDays, Home, MapPin, MessageCircle, MoreHorizontal, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Website (30.11.2026, Redesign 14.12.2026): nachgebautes Handy mit Bildschirmen der App (Lage – relative/absolute –
 * gibt der Aufrufer per className vor) – reine Illustration (aria-hidden), Inhalte als „Beispiel“ gekennzeichnet.
 * Beispieldaten wie im Probe-Betrieb (clavo.online/ausprobieren, 14.12.2026), passend zu den App-Fenstern.
 * Leiste unten mit Heute · Termine · Geld · Mehr.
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

function Leiste({ aktiv }: { aktiv: "Heute" | "Geld" }) {
  const punkte = [
    { name: "Heute", icon: Home },
    { name: "Termine", icon: CalendarDays },
    { name: "Geld", icon: Banknote },
    { name: "Mehr", icon: MoreHorizontal },
  ] as const;
  return (
    <div className="mt-auto grid grid-cols-4 border-t border-line px-2 pt-2 pb-4">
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

/** „Heute“ am Handy: Zahlen oben, erste neue Anfrage mit dem einzigen Messing-Knopf, darunter die Liste */
export function HeuteBildschirm() {
  const zeilen = [
    { titel: "Küche streichen", info: "Einsatz heute · Am Bach 7", aktion: "Route", icon: MapPin },
    { titel: "Treppenhaus streichen", info: "Neue Anfrage · per E-Mail", aktion: "Prüfen", icon: ArrowRight },
    { titel: "Gartenzaun lasieren", info: "Noch nicht angenommen", aktion: "Anrufen", icon: Phone },
  ];
  return (
    <>
      <div className="px-5 pt-5">
        <p className="text-[10px] font-semibold tracking-[0.12em] text-web-papier-leise uppercase">Montag · Beispiel</p>
        <p className="font-display text-[26px] leading-tight font-extrabold">Guten Tag</p>
        <div className="mt-3 grid grid-cols-3 border-y border-line py-2 text-center">
          {[
            ["3", "Zu tun"],
            ["1", "Einsatz"],
            ["481 €", "offen"],
          ].map(([z, l], i) => (
            <span key={l}>
              <span className="block font-display text-lg font-extrabold">{z}</span>
              <span className="block text-[9px] font-semibold text-web-papier-leise">{l}</span>
              <span className={cn("mx-auto mt-1 block h-0.5 w-5 rounded-full", i === 0 ? "bg-web-messing" : "bg-transparent")} />
            </span>
          ))}
        </div>
      </div>
      <div className="mx-4 mt-3 rounded-2xl border border-line bg-surface p-3">
        <p className="flex items-center gap-1 text-[9px] font-semibold text-status-action-fg">
          <MessageCircle className="size-3" /> Neue Anfrage · per WhatsApp
        </p>
        <p className="mt-0.5 text-[13px] font-bold">Lena Beispiel</p>
        <p className="text-[10px] text-web-papier-leise">Kinderzimmer tapezieren</p>
        <span className="mt-2 flex h-8 items-center justify-center gap-1 rounded-xl bg-primary text-[11px] font-bold text-on-primary">
          Anschauen <ArrowRight className="size-3" />
        </span>
      </div>
      <ul className="mt-2 px-5">
        {zeilen.map(({ titel, info, aktion, icon: Icon }) => (
          <li key={titel} className="flex items-center justify-between gap-2 border-b border-line py-2.5 last:border-0">
            <span>
              <span className="block text-[12px] font-bold">{titel}</span>
              <span className="block text-[10px] text-web-papier-leise">{info}</span>
            </span>
            <span className="flex items-center gap-1 rounded-full border border-line px-2 py-1 text-[9px] font-bold">
              <Icon className="size-3" />
              {aktion}
            </span>
          </li>
        ))}
      </ul>
      <Leiste aktiv="Heute" />
    </>
  );
}

/** „Geld“ am Handy: Rechnungen mit Status, „Bezahlt“ trägt nur der Betrieb ein */
export function GeldBildschirm() {
  const rechnungen = [
    { kunde: "Familie Musterfrau", was: "Küche streichen", betrag: "481,00 €", status: "Offen", offen: true },
    { kunde: "Familie Beispiel", was: "Fenster lackieren", betrag: "312,00 €", status: "Bezahlt", offen: false },
    { kunde: "Max Mustermann", was: "Flur streichen", betrag: "618,80 €", status: "Bezahlt", offen: false },
  ];
  return (
    <>
      <div className="px-5 pt-5">
        <p className="text-[10px] font-semibold tracking-[0.12em] text-web-papier-leise uppercase">Rechnungen · Beispiel</p>
        <p className="font-display text-[26px] leading-tight font-extrabold">Geld</p>
        <p className="mt-1 text-[10px] leading-snug text-web-papier-leise">Abschicken und „Bezahlt“ eintragen tust nur du – die App sendet nichts selbst.</p>
      </div>
      <div className="mx-4 mt-3 rounded-2xl bg-web-werkstatt p-3 text-web-werkstatt-text">
        <p className="text-[9px] font-semibold tracking-[0.12em] text-web-werkstatt-leise uppercase">Offen</p>
        <p className="font-display text-2xl font-extrabold">481,00 €</p>
      </div>
      <ul className="mt-2 px-4">
        {rechnungen.map((r) => (
          <li key={r.was} className="flex items-center justify-between gap-2 border-b border-line py-2.5 last:border-0">
            <span className="min-w-0">
              <span className="block truncate text-[12px] font-bold">{r.was}</span>
              <span className="block text-[10px] text-web-papier-leise">{r.kunde}</span>
            </span>
            <span className="text-right">
              <span className="block text-[12px] font-bold">{r.betrag}</span>
              <span
                className={cn(
                  "mt-0.5 inline-block rounded-full px-1.5 text-[8px] font-bold",
                  r.offen ? "bg-status-action-bg text-status-action-fg" : "bg-status-done-bg text-status-done-fg",
                )}
              >
                {r.status}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-auto px-4 pb-2">
        <span className="flex h-9 items-center justify-center rounded-xl bg-primary text-[11px] font-bold text-on-primary">„Bezahlt“ eintragen</span>
      </div>
      <Leiste aktiv="Geld" />
    </>
  );
}
