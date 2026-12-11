import { useId } from "react";
import { cn } from "@/lib/cn";

/**
 * Website „Die Pinnwand“ (30.11.2026): Messing-Nagelkopf mit Glanzlicht.
 * Reiner Schmuck (aria-hidden) – trägt nie allein eine Information.
 */
export function MessingNagel({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("size-5 shrink-0", className)} data-nagel>
      <defs>
        <radialGradient id={`${id}-kopf`} cx="38%" cy="32%" r="70%">
          <stop offset="0%" style={{ stopColor: "var(--color-web-messing-hell)" }} />
          <stop offset="55%" style={{ stopColor: "var(--color-web-messing)" }} />
          <stop offset="100%" style={{ stopColor: "var(--color-web-messing-tief)" }} />
        </radialGradient>
      </defs>
      <circle cx="12" cy="12" r="10" fill={`url(#${id}-kopf)`} />
      <circle cx="12" cy="12" r="10" fill="none" style={{ stroke: "var(--color-web-messing-tief)" }} strokeOpacity="0.5" strokeWidth="1" />
      <ellipse cx="9" cy="8" rx="3" ry="1.8" fill="#ffffff" fillOpacity="0.35" />
    </svg>
  );
}
