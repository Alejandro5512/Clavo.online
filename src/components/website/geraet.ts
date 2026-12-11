/**
 * Website „Die Pinnwand“ (30.11.2026): Regeln, wann Bewegung und schwere Effekte laufen dürfen.
 * Nur im Browser aufrufen (z. B. in useEffect).
 */

/** Darf sich etwas bewegen? Nein, wenn „Bewegung reduzieren“ eingeschaltet ist. */
export function bewegungErlaubt(): boolean {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Computer mit Maus und breitem Bildschirm – nur dort laufen schwere Effekte (z. B. Lichteffekt im Hero, Lenis). */
export function istComputer(): boolean {
  return window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches;
}
