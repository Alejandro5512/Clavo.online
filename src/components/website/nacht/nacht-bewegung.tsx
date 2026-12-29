"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Design „Nacht“ (/info/…): kleiner Helfer ohne eigene Anzeige.
 * 1. Kopfzeile: setzt data-gescrollt, sobald die Seite gescrollt ist (dunkles Glas, siehe globals.css).
 * 2. Einblenden: Elemente mit data-rein blenden beim Hineinscrollen weich ein (die Bewegung selbst ist CSS).
 *    Optional data-rein="1", "2" … für gestaffeltes Einblenden.
 * 3. Listenpunkte mit data-rein-punkt blenden einzeln ein, sobald auch nur ein Stück von ihnen zu sehen ist –
 *    so steht nie ein leerer Platz am unteren Bildschirmrand. Kommen mehrere gleichzeitig ins Bild, erscheinen sie
 *    immer von oben nach unten nacheinander – jeder frühestens 180 ms nach dem vorigen derselben Karte (--verzoegerung).
 * Kein Zufall: Nach jedem Scrollen (höchstens einmal pro Bild) wird geprüft, was erreicht ist – auch bei sehr schnellem
 * Wischen oder wenn der Browser beim Neuladen nach unten springt, bleibt nichts unsichtbar.
 * Ohne Skript und bei „Bewegung reduzieren“ ist alles sofort sichtbar. Liest und schreibt keine Cookies/Speicher.
 */
export function NachtBewegung() {
  // Beim Wechsel über einen Link bleibt der Rahmen stehen – darum für jede Seite neu suchen, was einzublenden ist
  const pfad = usePathname();
  useEffect(() => {
    const wurzel = document.querySelector<HTMLElement>("[data-nacht]");
    const kopf = document.querySelector<HTMLElement>("[data-nacht-kopf]");
    if (!wurzel) return;

    // 1. Kopfzeile
    const kopfPruefen = () => kopf?.toggleAttribute("data-gescrollt", window.scrollY > 12);
    kopfPruefen();
    window.addEventListener("scroll", kopfPruefen, { passive: true });

    // 2. + 3. Einblenden – nur wenn Bewegung erlaubt ist
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => window.removeEventListener("scroll", kopfPruefen);
    }

    // in Reihenfolge der Seite – darum ist auch die Staffel immer von oben nach unten
    const offen = [...wurzel.querySelectorAll<HTMLElement>("[data-rein], [data-rein-punkt]")];
    for (const el of offen) {
      const folge = el.dataset.rein;
      if (folge) el.style.setProperty("--rein-folge", folge);
    }

    /**
     * Ist das Element erreicht? Abschnitte: oberer Rand über 92 % der Höhe.
     * Listenpunkte: erst wenn ihre Karte (nächstes data-rein darüber) eingeblendet wird – sonst wären sie fertig,
     * bevor man die Karte sieht – und sobald ein Stück vom Punkt zu sehen ist.
     */
    const erreicht = (el: HTMLElement) => {
      if (el.hasAttribute("data-rein-punkt")) {
        const karte = el.parentElement?.closest<HTMLElement>("[data-rein]");
        if (karte && !karte.hasAttribute("data-sichtbar")) return false;
        return el.getBoundingClientRect().top < window.innerHeight;
      }
      return el.getBoundingClientRect().top < window.innerHeight * 0.92;
    };

    // Abschnitte, die beim Laden schon im Bild sind, sofort sichtbar – so flackert nichts.
    // Listenpunkte NICHT: die blenden immer sichtbar nacheinander ein (erste Prüfung gleich unten).
    for (const el of offen) if (!el.hasAttribute("data-rein-punkt") && erreicht(el)) el.setAttribute("data-sichtbar", "");
    let rest = offen.filter((el) => !el.hasAttribute("data-sichtbar"));
    wurzel.setAttribute("data-bereit", "");

    // Warteschlange je Karte: Jeder Punkt startet frühestens ABSTAND nach dem vorigen derselben Karte –
    // egal ob alle Punkte im selben Moment ins Bild kommen oder einzeln beim Scrollen. Der erste wartet kurz auf die Karte.
    const ERSTER = 350;
    const ABSTAND = 180;
    const naechsterStart = new WeakMap<Element, number>();

    let geplant = false;
    const pruefen = () => {
      if (geplant) return;
      geplant = true;
      requestAnimationFrame(() => {
        geplant = false;
        const jetzt = performance.now();
        rest = rest.filter((el) => {
          if (!erreicht(el)) return true;
          if (el.hasAttribute("data-rein-punkt")) {
            const karte = el.parentElement?.closest("[data-rein]") ?? wurzel;
            const start = Math.max(jetzt + ERSTER, naechsterStart.get(karte) ?? 0);
            naechsterStart.set(karte, start + ABSTAND);
            el.style.setProperty("--verzoegerung", `${Math.round(start - jetzt)}ms`);
          }
          el.setAttribute("data-sichtbar", "");
          return false;
        });
        if (rest.length === 0) aufraeumen();
      });
    };
    const aufraeumen = () => {
      window.removeEventListener("scroll", pruefen);
      window.removeEventListener("resize", pruefen);
    };
    window.addEventListener("scroll", pruefen, { passive: true });
    window.addEventListener("resize", pruefen, { passive: true });
    pruefen();

    return () => {
      window.removeEventListener("scroll", kopfPruefen);
      aufraeumen();
    };
  }, [pfad]);

  return null;
}
