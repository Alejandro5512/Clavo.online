import { cn } from "@/lib/cn";

/**
 * Markenzeichen "Nagelkopf": Ring und Punkt in Messing (19.11.2026: Punkt nicht mehr
 * in Tinte – auf hellem wie dunklem Grund gleich). Reiner Schmuck – steht immer beim Namen
 * und trägt nie allein eine Information (Messing auf Weiß < 3:1).
 * `animate`: Ring zeichnet sich (Ladebildschirm); bei "weniger Bewegung" still.
 */
export function NailMark({ className, animate = false }: { className?: string; animate?: boolean }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("shrink-0", className)} data-nagelkopf>
      <circle cx="16" cy="16" r="12.5" fill="none" stroke="var(--color-primary)" strokeWidth="4" strokeLinecap="round" pathLength={100} strokeDasharray="100" className={animate ? "nail-ring-draw" : undefined} />
      <circle cx="16" cy="16" r="6" fill="var(--color-primary)" />
    </svg>
  );
}
