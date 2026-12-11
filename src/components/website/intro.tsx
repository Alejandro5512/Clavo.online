"use client";

import { ASSET_PREFIX } from "@/config/site";
import { useEffect, useRef, useSyncExternalStore } from "react";

/**
 * Startseiten-Intro (03.12.2026, überarbeitet: Schweißlinie zeichnet den Clavo-Ring, 1,3 s, ohne Ton).
 * Das Video hat reines Schwarz als Grund und liegt mit mix-blend-mode: screen direkt über der Seite –
 * Schwarz verschwindet, nur das Messing bleibt. Der Seitenkopf hat selbst die dunkle Lochwand.
 *
 * Die Seite ist sofort bedienbar: keine eigene Fläche, keine Scroll-Sperre, Klicks gehen durch.
 * Tippen, Klicken, Scrollen oder eine Taste beenden das Intro sofort (ein angetippter Link wirkt trotzdem).
 * Am Video-Ende (spätestens 2 s nach Start) fliegt das Video per FLIP-Transform in 0,4 s auf das Kopf-Logo.
 *
 * Ob es läuft, entscheidet intro-script.ts vor dem ersten Zeichnen (<html data-intro>):
 * einmal pro Besuch, nie bei „Bewegung reduzieren“ – dann bleibt nur das fertige Logo im Seitenkopf.
 * Der Rahmen bildet bewusst keine eigene Stapel-Ebene, damit sich das Video mit der Seite mischt.
 */

/** Logo im Video (Endbild vermessen 03.12.2026): Mitte = Videomitte, Ring-Außendurchmesser als Anteil */
const RING_HOCH = 0.708; // Hochformat 720 × 1280: Anteil der Videobreite (510 px)
const RING_QUER = 0.567; // Querformat 1280 × 720: Anteil der Videohöhe (408 px)
/** Kopf-Logo (NailMark, viewBox 32): Ring r = 12,5 mit Strich 4 → Außendurchmesser 29 von 32 */
const RING_LOGO = 29 / 32;
const ZIEL = "[data-hero] svg[data-nagelkopf]";
const FLUG_MS = 400;
const SPAETESTENS_MS = 2000;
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

export function StartIntro() {
  const laeuft = useSyncExternalStore(beobachten, laeuftImBrowser, laeuftAufServer);
  const videoRef = useRef<HTMLVideoElement>(null);
  const fliegtRef = useRef(false);

  function fliegen() {
    const video = videoRef.current;
    if (!video || fliegtRef.current) return;
    fliegtRef.current = true;
    const optionen: KeyframeAnimationOptions = { duration: FLUG_MS, easing: EASING, fill: "forwards" };
    const v = video.getBoundingClientRect();
    const z = document.querySelector<SVGElement>(ZIEL)?.getBoundingClientRect();
    const bereit = video.videoWidth > 0 && video.videoHeight > 0;
    const zielSichtbar = !!z && z.width > 0 && z.bottom > 0 && z.top < window.innerHeight;
    let animation: Animation;
    if (bereit && zielSichtbar && z) {
      // object-fit: cover – so groß wird das Video tatsächlich gezeigt
      const s = Math.max(v.width / video.videoWidth, v.height / video.videoHeight);
      const hoch = video.videoHeight > video.videoWidth;
      const ringImBild = hoch ? RING_HOCH * video.videoWidth * s : RING_QUER * video.videoHeight * s;
      const k = (z.width * RING_LOGO) / ringImBild;
      const dx = z.left + z.width / 2 - (v.left + v.width / 2);
      const dy = z.top + z.height / 2 - (v.top + v.height / 2);
      animation = video.animate([{ transform: "none" }, { transform: `translate(${dx}px, ${dy}px) scale(${k})` }], optionen);
    } else {
      // Video nicht bereit oder Logo nicht im Bild (z. B. weiter unten gescrollt): nur ausblenden
      animation = video.animate([{ opacity: 1 }, { opacity: 0 }], optionen);
    }
    animation.finished.then(beenden, beenden);
  }

  useEffect(() => {
    if (!laeuft) return;
    const optionen = { capture: true, passive: true } as const;
    for (const art of UEBERSPRINGEN) window.addEventListener(art, beenden, optionen);

    // Spätestens 2 s nach Videostart fliegt das Logo, auch wenn „ended“ ausbleibt
    const video = videoRef.current;
    let laufzeit: number | undefined;
    const gestartet = () => {
      if (laufzeit === undefined) laufzeit = window.setTimeout(fliegen, SPAETESTENS_MS);
    };
    video?.addEventListener("playing", gestartet);
    // Startet das Video gar nicht (Stromsparmodus, Datei fehlt), endet das Intro nach 2 s trotzdem
    const notbremse = window.setTimeout(() => {
      if (laufzeit === undefined) beenden();
    }, SPAETESTENS_MS);
    return () => {
      for (const art of UEBERSPRINGEN) window.removeEventListener(art, beenden, optionen);
      video?.removeEventListener("playing", gestartet);
      window.clearTimeout(notbremse);
      window.clearTimeout(laufzeit);
    };
  }, [laeuft]);

  if (!laeuft) return null;

  return (
    <div className="intro-ebene" aria-hidden data-intro-ebene>
      <video
        ref={videoRef}
        className="intro-video"
        autoPlay
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        onEnded={fliegen}
      >
        {/* Ab Tablet Querformat, auf dem Handy Hochformat – jeweils WebM zuerst, MP4 als Ersatz */}
        <source src={`${ASSET_PREFIX}/brand/intro/clavo-intro-desktop.webm`} type="video/webm" media="(min-width: 768px)" />
        <source src={`${ASSET_PREFIX}/brand/intro/clavo-intro-desktop.mp4`} type="video/mp4" media="(min-width: 768px)" />
        <source src={`${ASSET_PREFIX}/brand/intro/clavo-intro-mobile.webm`} type="video/webm" />
        <source src={`${ASSET_PREFIX}/brand/intro/clavo-intro-mobile.mp4`} type="video/mp4" />
      </video>
    </div>
  );
}
