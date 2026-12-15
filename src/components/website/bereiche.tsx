import { CalendarDays, Check, Inbox, LineChart, MessageCircle, Phone, ReceiptText } from "lucide-react";
import type { ReactNode } from "react";
import { appConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * Website-Redesign (14.12.2026) – Abschnitt 3 „Eine Plattform, alles geordnet“ (Sprungmarke #funktionen).
 * Vier Bereiche, jeder mit eigener Fläche und eigenem Bild – kein Raster aus gleichen Karten:
 *   01 breit auf Papier · 02 dunkel · 03 weiß · 04 breit auf der Wand.
 * Nur Funktionen, die es im Probe-Betrieb (clavo.online/ausprobieren, 14.12.2026) wirklich gibt.
 * Bilder sind Nachbauten der App (aria-hidden) mit erfundenen, als „Beispiel“ markierten Inhalten.
 */

function Kopf({ nummer, icon, titel, children, dunkel = false }: { nummer: string; icon: ReactNode; titel: string; children: ReactNode; dunkel?: boolean }) {
  return (
    <div>
      <p className={cn("flex items-center gap-2 text-sm font-semibold", dunkel ? "text-web-werkstatt-leise" : "text-web-papier-leise")}>
        <span aria-hidden className={cn("flex size-8 items-center justify-center rounded-lg", dunkel ? "bg-web-werkstatt-hoch text-web-werkstatt-text" : "bg-web-werkstatt text-web-werkstatt-text")}>
          {icon}
        </span>
        {nummer}
      </p>
      <h3 className="mt-4 font-display text-3xl leading-[1.02] font-extrabold tracking-[-0.025em] text-balance sm:text-4xl">{titel}</h3>
      <div className={cn("mt-4 space-y-3 text-base leading-relaxed", dunkel ? "text-web-werkstatt-leise" : "text-web-papier-leise")}>{children}</div>
    </div>
  );
}

function Punkt({ children, dunkel = false }: { children: ReactNode; dunkel?: boolean }) {
  return (
    <li className="flex gap-3">
      <Check aria-hidden className={cn("mt-1 size-4 shrink-0", dunkel ? "text-web-werkstatt-text" : "text-web-papier-text")} />
      <span>{children}</span>
    </li>
  );
}

/* ---------- Bilder ---------- */

export function AnfrageBild() {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-md">
      <div className="rounded-2xl border border-line bg-surface p-5 text-ink shadow-[0_24px_50px_-28px_rgb(21_23_28/0.55)]">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="rounded-full border border-status-action-border/40 bg-status-action-bg px-2.5 py-0.5 text-status-action-fg">Neue Anfrage</span>
          <span className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-0.5 text-ink-muted">
            <MessageCircle className="size-3" /> per WhatsApp
          </span>
        </div>
        <p className="mt-3 font-display text-2xl font-extrabold">Lena Beispiel</p>
        <div className="mt-4 rounded-xl bg-surface-muted p-3.5 text-sm">
          <p className="text-xs font-semibold text-ink-muted">Was</p>
          <p className="mt-0.5 font-semibold">Kinderzimmer tapezieren</p>
          <p className="mt-1 text-ink-muted">Hallo, wir möchten das Kinderzimmer (ca. 12 m²) neu tapezieren lassen.</p>
        </div>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-surface-muted p-3.5 text-sm">
          <span>
            <span className="block text-xs font-semibold text-ink-muted">Kontakt</span>
            0151 00000001
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs font-semibold">
            <Phone className="size-3" /> Anrufen
          </span>
        </div>
        <span className="mt-4 flex h-10 items-center justify-center gap-1.5 rounded-xl bg-primary text-sm font-semibold text-on-primary">
          <Check className="size-4" /> Annehmen & Termin vorschlagen
        </span>
        <div className="mt-2 grid grid-cols-2 gap-2 text-xs font-semibold">
          <span className="flex h-9 items-center justify-center rounded-xl border border-line">Nachfragen</span>
          <span className="flex h-9 items-center justify-center rounded-xl border border-line">Besichtigung vorschlagen</span>
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-web-papier-leise">Beispiel · so sieht eine neue Anfrage in der App aus</p>
    </div>
  );
}

export function KalenderBild() {
  // Dezember 2026 beginnt an einem Dienstag: Feld 0 = Mo 30.11., Felder 1–31 = Dezember, danach Januar
  const tage = Array.from({ length: 35 }, (_, i) => i);
  const einsatz: Record<number, string> = { 14: "Küche", 16: "Kinderz." };
  return (
    <div aria-hidden className="rounded-2xl border border-web-werkstatt-linie bg-web-werkstatt-hoch p-4 sm:p-5">
      <div className="flex items-center justify-between text-sm font-semibold text-web-werkstatt-text">
        <span>Dezember 2026</span>
        <span className="text-xs text-web-werkstatt-leise">Beispiel</span>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[10px] font-semibold text-web-werkstatt-leise">
        {["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1 text-[11px]">
        {tage.map((i) => {
          const imMonat = i >= 1 && i <= 31;
          const datum = i === 0 ? 30 : imMonat ? i : i - 31;
          const wochenende = i % 7 >= 5;
          const e = imMonat ? einsatz[datum] : undefined;
          return (
            <span
              key={i}
              className={cn(
                "flex h-11 flex-col items-start rounded-md p-1 sm:h-12",
                !imMonat && "opacity-30",
                datum === 14 && imMonat ? "ring-1 ring-web-messing" : "",
                wochenende ? "text-web-werkstatt-leise" : "bg-web-werkstatt text-web-werkstatt-text",
              )}
            >
              {datum}
              {e && (
                <span
                  className={cn(
                    "mt-auto block h-1.5 w-full truncate rounded px-1 text-[0px] font-semibold sm:h-auto sm:text-[9px]",
                    datum === 16 ? "border border-dashed border-task-einsatz-on-dark text-task-einsatz-on-dark" : "bg-task-einsatz-on-dark text-web-werkstatt",
                  )}
                >
                  {e}
                </span>
              )}
            </span>
          );
        })}
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-lg border border-dashed border-web-werkstatt-leise px-3 py-2 text-xs text-web-werkstatt-text">
        <CalendarDays className="size-4 shrink-0" />
        Vorgeschlagen: Mi 16.12., ganztägig – wartet auf Zusage
      </div>
    </div>
  );
}

export function RechnungBild() {
  return (
    <div aria-hidden className="rounded-2xl border border-line bg-surface p-5 text-ink shadow-[0_24px_50px_-28px_rgb(21_23_28/0.45)]">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold tracking-[0.12em] text-ink-muted uppercase">Rechnung · Beispiel</p>
        <span className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <span key={i} className={cn("h-1 w-6 rounded-full", i === 0 ? "bg-web-messing" : "bg-line")} />
          ))}
        </span>
      </div>
      <p className="mt-2 font-display text-xl font-extrabold">Küche streichen</p>
      <p className="text-sm text-ink-muted">Familie Musterfrau</p>
      <div className="mt-4 space-y-2 text-sm">
        <p className="flex justify-between gap-3 border-b border-dashed border-line pb-2">
          <span>Wand streichen · 38 m² × 12,00 €</span>
          <span className="font-semibold whitespace-nowrap">456,00 €</span>
        </p>
        <p className="flex justify-between gap-3 border-b border-dashed border-line pb-2">
          <span>Anfahrt · pauschal</span>
          <span className="font-semibold whitespace-nowrap">25,00 €</span>
        </p>
      </div>
      <div className="mt-4 rounded-xl bg-surface-muted p-4">
        <p className="text-xs text-ink-muted">Gesamt</p>
        <p className="font-display text-3xl font-extrabold">481,00 €</p>
        <p className="text-xs text-ink-muted">inkl. 19 % Umsatzsteuer</p>
      </div>
    </div>
  );
}

export function UebersichtBild() {
  const herkunft = [
    ["Anfrage-Link", 9, 6],
    ["Telefon", 6, 3],
    ["WhatsApp", 5, 3],
    ["Empfehlung", 3, 2],
  ] as const;
  const max = 9;
  return (
    <div aria-hidden className="grid gap-4 sm:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-2xl bg-surface p-5 text-ink shadow-[0_24px_50px_-30px_rgb(21_23_28/0.45)]">
        <p className="text-xs font-semibold tracking-[0.12em] text-ink-muted uppercase">Heute · Beispiel</p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            ["3", "Zu tun"],
            ["1", "Einsatz heute"],
            ["481 €", "offen"],
          ].map(([z, t]) => (
            <span key={t} className="rounded-xl bg-surface-muted px-2.5 py-3">
              <span className="block font-display text-lg font-extrabold whitespace-nowrap">{z}</span>
              <span className="block text-[11px] leading-tight text-ink-muted">{t}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="rounded-2xl bg-surface p-5 text-ink shadow-[0_24px_50px_-30px_rgb(21_23_28/0.45)]">
        <p className="text-xs font-semibold tracking-[0.12em] text-ink-muted uppercase">Woher kommen meine Anfragen? · Beispiel</p>
        <ul className="mt-4 space-y-3 text-sm">
          {herkunft.map(([name, anfragen, auftraege]) => (
            <li key={name}>
              <span className="flex justify-between text-xs">
                <span className="font-semibold">{name}</span>
                <span className="text-ink-muted">
                  {anfragen} Anfragen · {auftraege} Aufträge
                </span>
              </span>
              <span className="mt-1 block h-2 rounded-full bg-surface-muted">
                <span className="relative block h-2 rounded-full bg-task-anfrage-soft" style={{ width: `${(anfragen / max) * 100}%` }}>
                  <span className="absolute inset-y-0 left-0 rounded-full bg-task-anfrage" style={{ width: `${(auftraege / anfragen) * 100}%` }} />
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- Abschnitt ---------- */

export function Bereiche() {
  return (
    <section id="funktionen" className="bg-page" aria-labelledby="bereiche-titel" data-bereiche>
      <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:pb-28">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-[0.14em] text-web-papier-leise uppercase">Funktionen</p>
          <h2 id="bereiche-titel" className="mt-3 font-display text-4xl leading-[0.98] font-extrabold tracking-[-0.03em] text-balance text-web-papier-text sm:text-5xl lg:text-6xl">
            Eine App. Alles geordnet.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-pretty text-web-papier-leise">
            Vier Bereiche, die ineinandergreifen – von der ersten Anfrage bis zum Geld auf dem Konto.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-2">
          {/* 01 – breit */}
          <article className="web-rein grid gap-10 rounded-[1.75rem] bg-web-papier p-6 text-web-papier-text sm:p-10 lg:col-span-2 lg:grid-cols-2 lg:items-center lg:p-12">
            <Kopf nummer="01" icon={<Inbox className="size-4" />} titel="Kunden & Anfragen">
              <p>Anfragen kommen über deinen Anfrage-Link oder den QR-Code auf deinem Flyer. Anrufe, WhatsApp und E-Mails trägst du mit einem Tipp nach.</p>
              <ul className="space-y-2">
                <Punkt>Anfrageformular passend zu deiner Branche – dazu bis zu fünf eigene Fragen</Punkt>
                <Punkt>Fehlt etwas? Nachfragen – die Antwort landet direkt in der Anfrage</Punkt>
                <Punkt>Alle Kunden mit Kontaktdaten und Anschrift an einem Ort</Punkt>
              </ul>
            </Kopf>
            <AnfrageBild />
          </article>

          {/* 02 – dunkel */}
          <article className="web-rein web-werkstatt flex flex-col gap-8 rounded-[1.75rem] p-6 sm:p-10">
            <Kopf dunkel nummer="02" icon={<CalendarDays className="size-4" />} titel="Termine & Planung">
              <p>Du schlägst einen Termin vor – fest ist er, wenn dein Kunde zustimmt. Liegt er im Wunschtermin, sagst du direkt zu.</p>
              <ul className="space-y-2">
                <Punkt dunkel>Nur Tage, an denen du arbeitest – Feiertage deines Bundeslands eingerechnet</Punkt>
                <Punkt dunkel>Erst ansehen? Besichtigung vorschlagen</Punkt>
              </ul>
            </Kopf>
            <div className="mt-auto">
              <KalenderBild />
            </div>
          </article>

          {/* 03 – weiß */}
          <article className="web-rein flex flex-col gap-8 rounded-[1.75rem] border border-line bg-surface p-6 text-web-papier-text sm:p-10">
            <Kopf nummer="03" icon={<ReceiptText className="size-4" />} titel="Rechnungen & Aufträge">
              <p>Jede angenommene Anfrage wird zum Auftrag. Ist die Arbeit fertig gemeldet, schreibst du die Rechnung direkt daraus – mit deinen Leistungen und Preisen.</p>
              <ul className="space-y-2">
                <Punkt>Rechnung als PDF, Umsatzsteuer 0, 7 oder 19 % wird herausgerechnet</Punkt>
                <Punkt>Überweisung da? Mit einem Tipp „Bezahlt“ eintragen</Punkt>
              </ul>
            </Kopf>
            <div className="mt-auto">
              <RechnungBild />
            </div>
          </article>

          {/* 04 – breit auf der Wand */}
          <article className="web-rein grid gap-10 rounded-[1.75rem] bg-web-wand p-6 text-web-papier-text sm:p-10 lg:col-span-2 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:p-12">
            <Kopf nummer="04" icon={<LineChart className="size-4" />} titel="Dein Betrieb im Überblick">
              <p>Jeden Morgen auf einen Blick: was zu tun ist, welcher Einsatz ansteht und was noch offen ist.</p>
              <ul className="space-y-2">
                <Punkt>Woher kommen deine Anfragen – und wie viele werden zum Auftrag?</Punkt>
                <Punkt>Alle Aufträge, offen und erledigt, in einer Liste</Punkt>
              </ul>
            </Kopf>
            <UebersichtBild />
          </article>
        </div>
        <p className="mt-6 text-sm text-web-papier-leise">
          Die Bilder sind Nachbauten von {appConfig.name} mit erfundenen Beispieldaten.
        </p>
      </div>
    </section>
  );
}
