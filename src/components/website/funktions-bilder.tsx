import { Calculator, Check, CheckCircle2, Link2, Mail, MapPin, MessageCircle, QrCode } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Zusätzliche Nachbauten der App für /info/handwerkersoftware (15.12.2026): Anfrage-Link mit QR-Code,
 * vorbereitete Nachricht an den Kunden, Auftrag „fertig melden“, „Meine Leistungen“ mit Preisrechner.
 * Reine Illustration (aria-hidden), erfundene Inhalte, immer als „Beispiel“ gekennzeichnet –
 * passend zu den Beispieldaten in app-fenster.tsx, handy.tsx und bereiche.tsx.
 * Der QR-Code ist nur ein Muster, er führt nirgendwohin.
 */

const KARTE = "rounded-2xl border border-line bg-surface p-5 text-ink shadow-[0_24px_50px_-28px_rgb(21_23_28/0.5)]";

function Ueber({ children }: { children: string }) {
  return <p className="text-xs font-semibold tracking-[0.12em] text-ink-muted uppercase">{children}</p>;
}

/** Festes Muster aus 21 × 21 Feldern mit den drei typischen Ecken – kein echter, lesbarer Code */
function QrMuster() {
  const n = 21;
  let s = 7;
  const zufall = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const inEcke = (x: number, y: number) => (x < 8 && y < 8) || (x >= n - 8 && y < 8) || (x < 8 && y >= n - 8);
  const felder: [number, number][] = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (!inEcke(x, y) && zufall() > 0.52) felder.push([x, y]);
    }
  }
  const ecken = [
    [0, 0],
    [n - 7, 0],
    [0, n - 7],
  ];
  return (
    <svg viewBox={`-1 -1 ${n + 2} ${n + 2}`} className="size-24 shrink-0 rounded-lg bg-surface sm:size-32" shapeRendering="crispEdges">
      {felder.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="var(--color-ink)" />
      ))}
      {ecken.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x + 0.5} y={y + 0.5} width="6" height="6" fill="none" stroke="var(--color-ink)" strokeWidth="1" />
          <rect x={x + 2} y={y + 2} width="3" height="3" fill="var(--color-ink)" />
        </g>
      ))}
    </svg>
  );
}

/** Anfrage-Link, QR-Code für den Flyer und das Formular passend zur Branche */
export function AnfrageLinkBild() {
  return (
    <div aria-hidden className={cn(KARTE, "mx-auto w-full max-w-md")}>
      <Ueber>Dein Anfrage-Link · Beispiel</Ueber>
      <p className="mt-3 flex items-center gap-2 rounded-xl bg-surface-muted px-3 py-2.5 text-sm font-semibold">
        <Link2 className="size-4 shrink-0 text-ink-muted" />
        <span className="truncate">clavo.online/anfrage/malerei-beispiel</span>
      </p>
      <div className="mt-4 flex items-center gap-4">
        <span className="rounded-xl border border-line p-2">
          <QrMuster />
        </span>
        <span className="min-w-0 text-sm">
          <span className="flex items-center gap-1.5 font-semibold">
            <QrCode className="size-4 shrink-0" /> QR-Code für deinen Flyer
          </span>
          <span className="mt-1 block text-ink-muted">Wer ihn mit dem Handy scannt, landet direkt in deinem Anfrageformular.</span>
        </span>
      </div>
      <div className="mt-4 rounded-xl bg-surface-muted p-3.5">
        <p className="text-xs font-semibold text-ink-muted">Formular für: Maler</p>
        <ul className="mt-2 space-y-1.5 text-sm">
          {["Was soll gemacht werden?", "Welche Räume oder Flächen?", "Wunschtermin"].map((f) => (
            <li key={f} className="rounded-lg border border-line bg-surface px-3 py-2 text-ink-muted">
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Vorbereiteter Text an den Kunden – senden tut der Betrieb selbst */
export function NachrichtBild() {
  return (
    <div aria-hidden className={cn(KARTE, "mx-auto w-full max-w-md")}>
      <Ueber>Kunde informieren · Beispiel</Ueber>
      <p className="mt-3 font-display text-xl font-extrabold">Lena Beispiel</p>
      <p className="text-sm text-ink-muted">Kinderzimmer tapezieren</p>
      <div className="mt-4 rounded-2xl rounded-tl-sm bg-surface-muted p-4 text-sm leading-relaxed">
        Hallo Frau Beispiel, danke für Ihre Anfrage. Ich würde das Kinderzimmer gern am Mittwoch, 16.12., tapezieren. Passt Ihnen der Termin? Viele Grüße, Malerei Beispiel
      </div>
      <p className="mt-4 text-xs font-semibold text-ink-muted">Text ist vorbereitet – senden tust du selbst, zum Beispiel über:</p>
      <div className="mt-2 grid grid-cols-2 gap-2 text-xs font-semibold">
        <span className="flex h-9 items-center justify-center gap-1.5 rounded-xl border border-line">
          <MessageCircle className="size-4" /> WhatsApp
        </span>
        <span className="flex h-9 items-center justify-center gap-1.5 rounded-xl border border-line">
          <Mail className="size-4" /> E-Mail-Programm
        </span>
      </div>
    </div>
  );
}

/** Auftrag mit heutigem Einsatz – „Fertig melden“ */
export function AuftragBild() {
  return (
    <div aria-hidden className={cn(KARTE, "mx-auto w-full max-w-md")}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Ueber>Auftrag · Beispiel</Ueber>
        <span className="rounded-full border border-task-einsatz/30 bg-task-einsatz-soft px-2.5 py-0.5 text-xs font-semibold text-task-einsatz">Einsatz heute</span>
      </div>
      <p className="mt-3 font-display text-xl font-extrabold">Küche streichen</p>
      <p className="flex items-center gap-1 text-sm text-ink-muted">
        <MapPin className="size-3.5 shrink-0" /> Familie Musterfrau · Am Bach 7
      </p>
      <ol className="mt-4 space-y-2 text-sm">
        {[
          ["Anfrage angenommen", true],
          ["Termin zugesagt", true],
          ["Einsatz erledigt", false],
          ["Rechnung", false],
        ].map(([text, fertig]) => (
          <li key={String(text)} className="flex items-center gap-2.5">
            <span className={cn("flex size-5 items-center justify-center rounded-full", fertig ? "bg-status-done-bg text-status-done-fg" : "border border-line")}>
              {fertig ? <Check className="size-3" /> : null}
            </span>
            <span className={fertig ? "" : "text-ink-muted"}>{text}</span>
          </li>
        ))}
      </ol>
      <span className="mt-5 flex h-10 items-center justify-center gap-1.5 rounded-xl bg-primary text-sm font-semibold text-on-primary">
        <CheckCircle2 className="size-4" /> Fertig melden
      </span>
    </div>
  );
}

/** „Meine Leistungen“ mit Preisrechner – Werte wie in der Beispiel-Rechnung (bereiche.tsx) */
export function LeistungenBild() {
  const leistungen = [
    ["Wand streichen", "12,00 € pro m²"],
    ["Tapezieren", "15,00 € pro m²"],
    ["Anfahrt", "25,00 € pauschal"],
  ] as const;
  return (
    <div aria-hidden className={cn(KARTE, "mx-auto w-full max-w-md")}>
      <Ueber>Meine Leistungen · Beispiel</Ueber>
      <ul className="mt-3 divide-y divide-line-soft rounded-xl border border-line">
        {leistungen.map(([name, preis]) => (
          <li key={name} className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm">
            <span className="font-semibold">{name}</span>
            <span className="text-ink-muted">{preis}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 rounded-xl bg-surface-muted p-4">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
          <Calculator className="size-4" /> Preisrechner
        </p>
        <p className="mt-2 text-sm">Wand streichen · 38 m² × 12,00 €</p>
        <p className="mt-1 font-display text-2xl font-extrabold">456,00 €</p>
      </div>
    </div>
  );
}
