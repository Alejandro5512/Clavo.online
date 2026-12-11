/**
 * Startseiten-Intro (03.12.2026): Dieses kleine Skript läuft beim Laden der Startseite,
 * bevor etwas gezeichnet wird. Einmal pro Besuch (Merker im sessionStorage – gilt, bis der Tab
 * geschlossen wird; Seitenwechsel und Zurückkommen zeigen es nicht erneut) und nur ohne
 * „Bewegung reduzieren“ setzt es <html data-intro> – erst dann wird das Video überhaupt geladen.
 * Ohne Speicher (gesperrt) kein Intro, weil es sich sonst bei jedem Seitenaufruf wiederholen würde.
 * Erneut auslösen: Startseite mit „?intro“ aufrufen (z. B. http://localhost:3100/?intro).
 */
export const INTRO_KEY = "clavo-intro-gesehen";

export const INTRO_SCRIPT = `(function(){try{if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;var k=${JSON.stringify(INTRO_KEY)};if(!/[?&]intro(=|&|$)/.test(location.search)&&sessionStorage.getItem(k))return;sessionStorage.setItem(k,"1");document.documentElement.setAttribute("data-intro","")}catch(e){}})();`;
