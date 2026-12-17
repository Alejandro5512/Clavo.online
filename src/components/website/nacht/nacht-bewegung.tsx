"use client";

import { useEffect } from "react";

/**
 * Design „Nacht“ (/info/…): kleiner Helfer ohne eigene Anzeige.
 * 1. Kopfzeile: setzt data-gescrollt, sobald die Seite gescrollt ist (dunkles Glas, siehe globals.css).
 * 2. Einblenden: Elemente mit data-rein blenden beim Hineinscrollen weich ein (die Bewegung selbst ist CSS).
 *    Optional data-rein="1", "2" … für gestaffeltes Einblenden.
 * Ohne Skript und bei „Bewegung reduzieren“ ist alles sofort sichtbar. Liest und schreibt keine Cookies/Speicher.
 */
export function NachtBewegung() {
  useEffect(() => {
    const wurzel = document.querySelector<HTMLElement>("[data-nacht]");
    const kopf = document.querySelector<HTMLElement>("[data-nacht-kopf]");
    if (!wurzel) return;

    // 1. Kopfzeile
    const kopfPruefen = () => kopf?.toggleAttribute("data-gescrollt", window.scrollY > 12);
    kopfPruefen();
    window.addEventListener("scroll", kopfPruefen, { passive: true });

    // 2. Einblenden – nur wenn Bewegung erlaubt ist
    let beobachter: IntersectionObserver | undefined;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
      const elemente = [...wurzel.querySelectorAll<HTMLElement>("[data-rein]")];
      // Was schon im Bild ist, sofort als sichtbar markieren – so flackert beim Laden nichts
      for (const el of elemente) {
        const folge = el.dataset.rein;
        if (folge) el.style.setProperty("--rein-folge", folge);
        if (el.getBoundingClientRect().top < window.innerHeight) el.setAttribute("data-sichtbar", "");
      }
      beobachter = new IntersectionObserver(
        (eintraege) => {
          for (const e of eintraege) {
            if (e.isIntersecting) {
              e.target.setAttribute("data-sichtbar", "");
              beobachter?.unobserve(e.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      for (const el of elemente) if (!el.hasAttribute("data-sichtbar")) beobachter.observe(el);
      wurzel.setAttribute("data-bereit", "");
    }

    return () => {
      window.removeEventListener("scroll", kopfPruefen);
      beobachter?.disconnect();
    };
  }, []);

  return null;
}
