"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { bewegungErlaubt } from "./geraet";

type Punkt = { x: number; y: number };

/** Lage eines Elements relativ zur Bühne – ohne Transformationen (Drehung, Animation) mitzumessen. */
function lageIn(el: HTMLElement, buehne: HTMLElement): Punkt {
  let x = 0;
  let y = 0;
  let n: HTMLElement | null = el;
  while (n && n !== buehne) {
    x += n.offsetLeft;
    y += n.offsetTop;
    n = n.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

/** Faden von oben durch alle Nägel, zwischen zwei Nägeln leicht durchhängend, am Ende nach unten. */
function fadenPfad(punkte: Punkt[], hoehe: number): string {
  if (punkte.length === 0) return "";
  const [erster] = punkte;
  let d = `M ${erster.x} 0 L ${erster.x} ${erster.y}`;
  for (let i = 1; i < punkte.length; i++) {
    const a = punkte[i - 1];
    const b = punkte[i];
    // nebeneinander (Computer): flach gespannt über den oberen Kartenrand; untereinander (Handy): stärker durchhängend
    const nebeneinander = Math.abs(b.x - a.x) > Math.abs(b.y - a.y);
    const durchhang = nebeneinander ? 16 : Math.min(70, Math.hypot(b.x - a.x, b.y - a.y) * 0.22);
    d += ` C ${a.x + (b.x - a.x) * 0.25} ${a.y + durchhang}, ${b.x - (b.x - a.x) * 0.25} ${b.y + durchhang}, ${b.x} ${b.y}`;
  }
  const letzter = punkte[punkte.length - 1];
  const vorletzter = punkte[punkte.length - 2];
  // Nur wenn die Karten untereinander stehen (Handy), läuft der Faden hinter der letzten Karte weiter nach unten
  if (!vorletzter || Math.abs(letzter.x - vorletzter.x) <= Math.abs(letzter.y - vorletzter.y)) d += ` L ${letzter.x} ${hoehe}`;
  return d;
}

/**
 * Website „Die Pinnwand“ – Schritt 2 (30.11.2026): Bühne für den Messing-Faden.
 * Misst die Nägel der Karten ([data-station] > [data-nagel]) und spannt den Faden dazwischen.
 * GSAP + ScrollTrigger werden erst geladen, wenn der Abschnitt in die Nähe kommt – und gar nicht,
 * wenn „Bewegung reduzieren“ eingeschaltet ist (dann ist der Faden einfach fertig gespannt).
 * Computer: Abschnitt bleibt kurz stehen, der Faden zeichnet sich mit dem Scrollen.
 * Handy: kein Festhalten, der Faden zeichnet sich beim Durchscrollen, Karten werden angepinnt.
 */
export function FadenBuehne({ children, className }: { children: ReactNode; className?: string }) {
  const buehneRef = useRef<HTMLDivElement>(null);
  const pfadRef = useRef<SVGPathElement>(null);
  const [rahmen, setRahmen] = useState({ b: 0, h: 0, d: "" });

  // Faden an die Nägel anpassen (auch nach Größenänderung)
  useEffect(() => {
    const buehne = buehneRef.current;
    if (!buehne) return;
    const messen = () => {
      // Der Nagel sitzt oben mittig auf der Karte (siehe .web-pinnkarte > [data-nagel])
      const punkte = [...buehne.querySelectorAll<HTMLElement>("[data-station]")].map((karte) => {
        const lage = lageIn(karte, buehne);
        return { x: lage.x + karte.offsetWidth / 2, y: lage.y + 1 };
      });
      const b = buehne.offsetWidth;
      const h = buehne.offsetHeight;
      setRahmen({ b, h, d: fadenPfad(punkte, h) });
    };
    messen();
    const ro = new ResizeObserver(messen);
    ro.observe(buehne);
    return () => ro.disconnect();
  }, []);

  const bereit = rahmen.d !== "";

  // Bewegung: erst bei Bedarf laden
  useEffect(() => {
    const buehne = buehneRef.current;
    const pfad = pfadRef.current;
    if (!bereit || !buehne || !pfad || !bewegungErlaubt()) return;
    let aufraeumen: (() => void) | undefined;
    let abgebrochen = false;
    const io = new IntersectionObserver(
      async (eintraege) => {
        if (!eintraege.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
        if (abgebrochen) return;
        gsap.registerPlugin(ScrollTrigger);
        const abschnitt = buehne.closest<HTMLElement>("[data-faden-abschnitt]") ?? buehne;
        const karten = gsap.utils.toArray<HTMLElement>(buehne.querySelectorAll("[data-station]"));
        const mm = gsap.matchMedia();
        mm.add("(min-width: 1024px)", () => {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: abschnitt, start: "top top", end: "+=110%", pin: true, scrub: 0.6 },
          });
          tl.fromTo(pfad, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", duration: 1 }, 0);
          karten.forEach((karte, i) => {
            const neigung = Number(karte.dataset.neigung ?? 0);
            tl.fromTo(
              karte,
              { opacity: 0, y: -50, rotate: neigung + (i % 2 ? 8 : -8) },
              { opacity: 1, y: 0, rotate: neigung, duration: 0.18, ease: "back.out(2)" },
              0.06 + i * 0.24,
            );
          });
        });
        mm.add("(max-width: 1023.98px)", () => {
          gsap.fromTo(
            pfad,
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: buehne, start: "top 70%", end: "bottom 70%", scrub: 0.5 } },
          );
          karten.forEach((karte, i) => {
            const neigung = Number(karte.dataset.neigung ?? 0);
            gsap.fromTo(
              karte,
              { opacity: 0, y: -36, rotate: neigung + (i % 2 ? 6 : -6) },
              {
                opacity: 1,
                y: 0,
                rotate: neigung,
                duration: 0.7,
                ease: "back.out(1.8)",
                scrollTrigger: { trigger: karte, start: "top 85%", once: true },
              },
            );
          });
        });
        aufraeumen = () => mm.revert();
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(buehne);
    return () => {
      abgebrochen = true;
      io.disconnect();
      aufraeumen?.();
    };
  }, [bereit]);

  return (
    <div ref={buehneRef} className={`relative ${className ?? ""}`} data-faden-buehne>
      <svg
        aria-hidden
        className="web-faden pointer-events-none absolute inset-0 z-0 overflow-visible lg:z-20"
        width={rahmen.b || undefined}
        height={rahmen.h || undefined}
        viewBox={rahmen.b ? `0 0 ${rahmen.b} ${rahmen.h}` : undefined}
        data-faden
      >
        <path ref={pfadRef} d={rahmen.d || undefined} pathLength={1} strokeDasharray={bereit ? 1 : undefined} />
      </svg>
      {children}
    </div>
  );
}
