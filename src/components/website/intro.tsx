"use client";

import { ASSET_PREFIX } from "@/config/site";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/**
 * Startseiten-Intro (03.12.2026, überarbeitet: Schweißlinie zeichnet den Clavo-Ring, 1,3 s, ohne Ton).
 * 14.12.2026: Erst schwarzer Grund (globals.css, <html data-intro>), das Logo fliegt nach oben links
 * ins Menü, dann gleitet die Seite herein (<html data-intro-rein>).
 * 14.12.2026: Spielt das Handy das Video nicht ab (Stromsparmodus, Format, Autoplay gesperrt),
 * zeichnet sich stattdessen das Logo als SVG – gleicher Ablauf, nur ohne Video.
 *
 * Tippen, Klicken, Scrollen oder eine Taste beenden das Intro sofort (ein angetippter Link wirkt trotzdem).
 * Ob es läuft, entscheidet intro-script.ts vor dem ersten Zeichnen: einmal pro Besuch,
 * nie bei „Bewegung reduzieren“ – dann bleibt nur das fertige Logo im Seitenkopf.
 */

/** Logo im Video (Endbild vermessen 03.12.2026): Mitte = Videomitte, Ring-Außendurchmesser als Anteil */
const RING_HOCH = 0.708; // Hochformat 720 × 1280: Anteil der Videobreite (510 px)
const RING_QUER = 0.567; // Querformat 1280 × 720: Anteil der Videohöhe (408 px)
/** Kopf-Logo (NailMark, viewBox 32): Ring r = 12,5 mit Strich 4 → Außendurchmesser 29 von 32 */
const RING_LOGO = 29 / 32;
const ZIEL = "[data-navigation] svg[data-nagelkopf]";
const FLUG_MS = 700;
/** So lange bleibt <html data-intro-rein> stehen, bis Schwarz weg und Seite drin ist (siehe globals.css) */
const REIN_MS = 1100;
/** Video: spätestens so lange nach dem Start fliegt das Logo, auch wenn „ended“ ausbleibt */
const VIDEO_MS = 2000;
/** Läuft das Video bis dahin nicht, übernimmt das gezeichnete Logo */
const WARTEN_AUF_VIDEO_MS = 700;
/** Gezeichnetes Logo: so lange bis zum Flug (Ring 0,9 s + Punkt) */
const ERSATZ_MS = 1400;
const EASING = "cubic-bezier(0.2, 0.8, 0.2, 1)";
/** Alles, was „ich will die Seite benutzen“ heißt, beendet das Intro sofort */
const UEBERSPRINGEN = ["pointerdown", "keydown", "wheel", "touchmove"] as const;

function beobachten(melden: () => void) {
  const beobachter = new MutationObserver(melden);
  beobachter.observe(document.documentElement, { attributes: true, attributeFilter: ["data-intro"] });
  return () => beobachter.disconnect();
}
const laeuftImBrowser = () => document.documentElement.hasAttribute("data-intro");
const laeuftAufServer = () => false;

function beenden() {
  document.documentElement.removeAttribute("data-intro");
}

/** Schwarz ausblenden und die Seite hereingleiten lassen (Animation steht in globals.css) */
function seiteRein() {
  const html = document.documentElement;
  if (html.hasAttribute("data-intro-rein")) return;
  html.setAttribute("data-intro-rein", "");
  window.setTimeout(() => html.removeAttribute("data-intro-rein"), REIN_MS);
}

/** Wo das Kopf-Logo steht – nur wenn es gerade im Bild ist */
function zielRechteck() {
  const z = document.querySelector<SVGElement>(ZIEL)?.getBoundingClientRect();
  return z && z.width > 0 && z.bottom > 0 && z.top < window.innerHeight ? z : null;
}

export function StartIntro() {
  const laeuft = useSyncExternalStore(beobachten, laeuftImBrowser, laeuftAufServer);
  const videoRef = useRef<HTMLVideoElement>(null);
  const ersatzRef = useRef<SVGSVGElement>(null);
  const fliegtRef = useRef(false);
  const [ersatz, setErsatz] = useState(false);

  /** Logo (Video oder gezeichnet) per FLIP-Transform auf das Kopf-Logo fliegen lassen */
  function fliegen(mitErsatz: boolean) {
    if (fliegtRef.current) return;
    const el = mitErsatz ? ersatzRef.current : videoRef.current;
    if (!el) return beenden();
    fliegtRef.current = true;
    seiteRein();
    const optionen: KeyframeAnimationOptions = { duration: FLUG_MS, easing: EASING, fill: "forwards" };
    const q = el.getBoundingClientRect();
    const z = zielRechteck();
    // k: so stark muss das Logo schrumpfen, damit sein Ring genau auf dem Kopf-Logo liegt
    let k: number | null = null;
    if (z && mitErsatz) {
      k = z.width / q.width;
    } else if (z && el instanceof HTMLVideoElement && el.videoWidth > 0 && el.videoHeight > 0) {
      // object-fit: cover – so groß wird das Video tatsächlich gezeigt
      const s = Math.max(q.width / el.videoWidth, q.height / el.videoHeight);
      const hoch = el.videoHeight > el.videoWidth;
      const ringImBild = hoch ? RING_HOCH * el.videoWidth * s : RING_QUER * el.videoHeight * s;
      k = (z.width * RING_LOGO) / ringImBild;
    }
    let animation: Animation;
    if (z && k) {
      const dx = z.left + z.width / 2 - (q.left + q.width / 2);
      const dy = z.top + z.height / 2 - (q.top + q.height / 2);
      animation = el.animate([{ transform: "none" }, { transform: `translate(${dx}px, ${dy}px) scale(${k})` }], optionen);
    } else {
      // Logo nicht im Bild (z. B. weiter unten gescrollt) oder Video nicht bereit: nur ausblenden
      animation = el.animate([{ opacity: 1 }, { opacity: 0 }], optionen);
    }
    animation.finished.then(beenden, beenden);
  }

  useEffect(() => {
    if (!laeuft) return;
    const optionen = { capture: true, passive: true } as const;
    for (const art of UEBERSPRINGEN) window.addEventListener(art, beenden, optionen);

    const video = videoRef.current;
    let laufzeit: number | undefined;
    let aufErsatz = false;
    const ersatzStarten = () => {
      if (laufzeit !== undefined || aufErsatz) return;
      aufErsatz = true;
      video?.pause();
      setErsatz(true);
      laufzeit = window.setTimeout(() => fliegen(true), ERSATZ_MS);
    };
    const gestartet = () => {
      if (laufzeit === undefined && !aufErsatz) laufzeit = window.setTimeout(() => fliegen(false), VIDEO_MS);
    };
    const amEnde = () => {
      if (!aufErsatz) fliegen(false);
    };

    if (video) {
      // Manche Handys starten stumme Videos nur, wenn „muted“ wirklich gesetzt ist – und play() ausdrücklich kommt
      video.muted = true;
      video.addEventListener("playing", gestartet);
      video.addEventListener("ended", amEnde);
      video.play()?.catch(ersatzStarten);
    }
    const warten = window.setTimeout(ersatzStarten, WARTEN_AUF_VIDEO_MS);

    return () => {
      for (const art of UEBERSPRINGEN) window.removeEventListener(art, beenden, optionen);
      video?.removeEventListener("playing", gestartet);
      video?.removeEventListener("ended", amEnde);
      window.clearTimeout(warten);
      window.clearTimeout(laufzeit);
    };
  }, [laeuft]);

  if (!laeuft) return null;

  return (
    <div className="intro-ebene" aria-hidden data-intro-ebene>
      <video
        ref={videoRef}
        className="intro-video"
        hidden={ersatz}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
      >
        {/* Ab Tablet Querformat, auf dem Handy Hochformat – MP4 zuerst (läuft überall), WebM als Ersatz */}
        <source src={`${ASSET_PREFIX}/brand/intro/clavo-intro-desktop.mp4`} type="video/mp4" media="(min-width: 768px)" />
        <source src={`${ASSET_PREFIX}/brand/intro/clavo-intro-desktop.webm`} type="video/webm" media="(min-width: 768px)" />
        <source src={`${ASSET_PREFIX}/brand/intro/clavo-intro-mobile.mp4`} type="video/mp4" />
        <source src={`${ASSET_PREFIX}/brand/intro/clavo-intro-mobile.webm`} type="video/webm" />
      </video>
      {ersatz && (
        <svg ref={ersatzRef} viewBox="0 0 32 32" className="intro-ersatz">
          <circle className="intro-ersatz-ring" cx="16" cy="16" r="12.5" fill="none" stroke="var(--color-primary)" strokeWidth="4" strokeLinecap="round" pathLength={100} strokeDasharray="100" />
          <circle className="intro-ersatz-punkt" cx="16" cy="16" r="6" fill="var(--color-primary)" />
        </svg>
      )}
    </div>
  );
}
