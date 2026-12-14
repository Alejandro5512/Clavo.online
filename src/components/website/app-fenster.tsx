import { CalendarDays, ChevronLeft, ChevronRight, Euro, ListChecks, MapPin, MoreHorizontal, Phone, Plus, Search } from "lucide-react";
import type { ReactNode } from "react";
import { NailMark } from "@/components/ui/nail-mark";
import { cn } from "@/lib/cn";

/**
 * Website-Redesign (14.12.2026) – App-Fenster: Nachbauten der App am Computer
 * (dunkle Seitenleiste mit Heute · Termine · Geld · Mehr, heller Inhalt). Aufbau und Wortlaut wie im
 * Probe-Betrieb unter clavo.online/ausprobieren vom 14.12.2026. Reine Illustration (aria-hidden),
 * Inhalte sind erfundene Beispieldaten und als „Beispiel“ gekennzeichnet.
 * Wird ersetzt, sobald echte Screenshots vorliegen.
 */
const MENUE = [
  { name: "Heute", icon: ListChecks },
  { name: "Termine", icon: CalendarDays },
  { name: "Geld", icon: Euro },
  { name: "Mehr", icon: MoreHorizontal },
] as const;

type Bereich = (typeof MENUE)[number]["name"];

export function Fenster({ aktiv, pfad, schmal = false, className, children }: { aktiv: Bereich; pfad: string; schmal?: boolean; className?: string; children: ReactNode }) {
  return (
    <div aria-hidden className={cn("overflow-hidden rounded-2xl bg-web-werkstatt-hoch shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] ring-1 ring-white/10", className)} data-app-fenster>
      <div className="flex items-center gap-2 border-b border-web-werkstatt-linie px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-web-werkstatt-linie" />
          <span className="size-2.5 rounded-full bg-web-werkstatt-linie" />
          <span className="size-2.5 rounded-full bg-web-werkstatt-linie" />
        </span>
        <span className="mx-auto rounded-md bg-web-werkstatt px-8 py-1 text-[11px] text-web-werkstatt-leise">clavo.online/{pfad}</span>
        <span className="w-10" />
      </div>
      <div className={cn("grid text-left", schmal ? "grid-cols-[3.25rem_1fr]" : "grid-cols-[11rem_1fr]")}>
        <div className="flex flex-col gap-1 bg-web-werkstatt p-2.5 text-web-werkstatt-text">
          <span className={cn("mb-3 flex items-center gap-2 pt-1 font-display text-sm font-bold", schmal ? "justify-center" : "px-2")}>
            <NailMark className="size-5" />
            {!schmal && "Clavo"}
          </span>
          {MENUE.map(({ name, icon: Icon }) => (
            <span
              key={name}
              className={cn(
                "flex items-center gap-2.5 rounded-lg py-2 text-[13px] font-semibold",
                schmal ? "justify-center" : "px-2.5",
                name === aktiv ? "bg-sidebar-active shadow-[inset_2px_0_0_var(--color-sidebar-accent)]" : "text-web-werkstatt-leise",
              )}
            >
              <Icon className="size-4" />
              {!schmal && name}
            </span>
          ))}
        </div>
        <div className="min-w-0 bg-page px-6 py-5 text-ink lg:px-8">{children}</div>
      </div>
    </div>
  );
}

function Seitenkopf({ ueber, titel }: { ueber: string; titel: string }) {
  return (
    <>
      <p className="text-[10px] font-semibold tracking-[0.14em] text-ink-muted uppercase">{ueber}</p>
      <p className="mt-1 font-display text-2xl font-extrabold tracking-[-0.02em]">{titel}</p>
    </>
  );
}

/* ---------- Heute ---------- */

const ZEILEN = [
  { titel: "Familie Musterfrau, Küche streichen", marke: "Einsatz heute", art: "einsatz", info: "Am Bach 7", aktion: "Loslegen" },
  { titel: "Lena Beispiel, Kinderzimmer tapezieren", marke: "Neue Anfrage", art: "anfrage", info: "per WhatsApp", aktion: "Anschauen" },
  { titel: "Hausverwaltung Beispiel GmbH, Treppenhaus streichen", marke: "Neue Anfrage", art: "anfrage", info: "per E-Mail", aktion: "Prüfen" },
  { titel: "Max Mustermann, Gartenzaun lasieren", marke: "Noch nicht angenommen", art: "wartet", info: "per Telefon", aktion: "Annehmen" },
] as const;

const MARKE = {
  einsatz: "border-task-einsatz/30 bg-task-einsatz-soft text-task-einsatz",
  anfrage: "border-status-action-border/40 bg-status-action-bg text-status-action-fg",
  wartet: "border-line bg-surface-muted text-ink-muted",
} as const;

export function HeuteInhalt() {
  return (
    <>
      <Seitenkopf ueber="Montag, 14. Dezember · Beispiel" titel="Guten Tag" />
      <div className="mt-4 grid grid-cols-3 rounded-xl border border-line bg-surface px-4 py-3 shadow-[0_8px_20px_-14px_rgb(21_23_28/0.4)]">
        {[
          ["3", "Zu tun"],
          ["1", "Einsatz heute"],
          ["481 €", "offen"],
        ].map(([zahl, text]) => (
          <span key={text}>
            <span className="block font-display text-xl font-extrabold">{zahl}</span>
            <span className="block text-[11px] text-ink-muted">{text}</span>
          </span>
        ))}
      </div>
      <ul className="mt-4 divide-y divide-line-soft rounded-xl border border-line bg-surface">
        {ZEILEN.map((z) => (
          <li key={z.titel} className="flex items-center justify-between gap-3 px-4 py-3">
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-semibold">{z.titel}</span>
              <span className="mt-1 flex items-center gap-2 text-[11px] text-ink-muted">
                <span className={cn("rounded-full border px-2 py-px font-semibold", MARKE[z.art])}>{z.marke}</span>
                {z.info}
              </span>
            </span>
            <span className="shrink-0 rounded-lg border border-line px-2.5 py-1 text-[11px] font-semibold">{z.aktion}</span>
          </li>
        ))}
      </ul>
      <span className="mt-4 flex h-9 w-fit items-center gap-1.5 rounded-lg bg-primary px-4 text-[12px] font-semibold text-on-primary">
        <Plus className="size-4" />
        Neue Anfrage erfassen
      </span>
    </>
  );
}

/** Rückwärts kompatibel: das komplette Heute-Fenster */
export function AppFenster({ className }: { className?: string }) {
  return (
    <Fenster aktiv="Heute" pfad="heute" className={className}>
      <HeuteInhalt />
    </Fenster>
  );
}

/* ---------- Termine (Monat) ---------- */

export function TermineInhalt() {
  // Dezember 2026 beginnt an einem Dienstag: Feld 0 = Mo 30.11., Felder 1–31 = Dezember, danach Januar
  const einsaetze: Record<number, { text: string; fest: boolean }[]> = {
    9: [{ text: "Fenster lackieren", fest: true }],
    11: [{ text: "Besichtigung Bad", fest: true }],
    14: [{ text: "Küche streichen", fest: false }],
    16: [{ text: "Kinderzimmer tapezieren", fest: false }],
    18: [{ text: "Flur streichen", fest: true }],
  };
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <div>
          <Seitenkopf ueber="Beispiel" titel="Termine" />
        </div>
        <span className="flex items-center gap-3 text-[13px] font-semibold whitespace-nowrap">
          <ChevronLeft className="size-4" /> Dezember 2026 <ChevronRight className="size-4" />
        </span>
      </div>
      <p className="mt-1 text-[11px] text-ink-muted">Bestätigt ist ein Termin erst, wenn der Kunde zugesagt hat.</p>
      <div className="mt-4 rounded-xl border border-line bg-surface p-3">
        <div className="grid grid-cols-7 text-center text-[10px] font-semibold text-ink-muted">
          {["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="mt-1 grid grid-cols-7 gap-px overflow-hidden rounded-lg bg-line-soft">
          {Array.from({ length: 35 }, (_, i) => {
            const imMonat = i >= 1 && i <= 31;
            const datum = i === 0 ? 30 : imMonat ? i : i - 31;
            const liste = imMonat ? (einsaetze[datum] ?? []) : [];
            return (
              <span key={i} className={cn("flex h-[4.2rem] flex-col gap-0.5 bg-surface p-1 text-[11px]", !imMonat && "text-ink-muted/50", i % 7 >= 5 && "bg-surface-muted")}>
                <span className={cn("w-fit rounded px-1", datum === 14 && imMonat && "bg-web-werkstatt font-bold text-web-werkstatt-text")}>{datum}</span>
                {liste.map((e) => (
                  <span
                    key={e.text}
                    className={cn(
                      "truncate rounded px-1 py-px text-[9px] font-semibold",
                      e.fest ? "bg-task-einsatz-soft text-task-einsatz" : "border border-dashed border-task-einsatz text-task-einsatz",
                    )}
                  >
                    {e.text}
                  </span>
                ))}
              </span>
            );
          })}
        </div>
        <p className="mt-2 flex items-center gap-3 text-[10px] text-ink-muted">
          <span className="inline-flex items-center gap-1">
            <span className="size-2 rounded-sm bg-task-einsatz-soft ring-1 ring-task-einsatz/40" /> zugesagt
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="size-2 rounded-sm border border-dashed border-task-einsatz" /> wartet auf Zusage
          </span>
        </p>
      </div>
    </>
  );
}

/* ---------- Kunden ---------- */

const KUNDEN = [
  { name: "Familie Musterfrau", ort: "Am Bach 7, 12345 Musterstadt", tel: "0151 00000003", auftraege: 1 },
  { name: "Hausverwaltung Beispiel GmbH", ort: "Adresse fehlt noch", tel: "kontakt@example.com", auftraege: 0 },
  { name: "Lena Beispiel", ort: "Adresse fehlt noch", tel: "0151 00000001", auftraege: 1 },
  { name: "Max Mustermann", ort: "Gartenstraße 12, 12345 Musterstadt", tel: "0151 00000002", auftraege: 1 },
] as const;

export function KundenInhalt() {
  return (
    <>
      <Seitenkopf ueber="Mehr · Beispiel" titel="Kunden" />
      <span className="mt-3 flex h-9 items-center gap-2 rounded-lg border border-line bg-surface px-3 text-[12px] text-ink-muted">
        <Search className="size-4" /> Kunde suchen
      </span>
      <ul className="mt-3 divide-y divide-line-soft rounded-xl border border-line bg-surface">
        {KUNDEN.map((k) => (
          <li key={k.name} className="flex items-center gap-3 px-4 py-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-task-kunde-soft text-[11px] font-bold text-task-kunde">
              {k.name
                .split(" ")
                .slice(0, 2)
                .map((w) => w[0])
                .join("")}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-semibold">{k.name}</span>
              <span className="flex items-center gap-1 truncate text-[11px] text-ink-muted">
                <MapPin className="size-3 shrink-0" /> {k.ort}
              </span>
            </span>
            <span className="hidden shrink-0 items-center gap-1 rounded-lg border border-line px-2 py-1 text-[11px] font-semibold sm:inline-flex">
              <Phone className="size-3" /> Anrufen
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
