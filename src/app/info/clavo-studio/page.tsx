import type { Metadata } from "next";
import { ABSCHNITT, Badge, BREITE, Eyebrow } from "@/components/website/nacht/nacht";
import { AUSPROBIEREN_LINK, STUDIO_BEISPIELE_LINK, STUDIO_CHECK_LINK, STUDIO_KONTAKT_LINK, STUDIO_LINK } from "@/config/links";
import { ASSET_PREFIX, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * Unterseite „Clavo Studio“ (29.12.2026) – https://www.clavo.online/info/clavo-studio
 * Stellt Clavo Studio (studio.clavo.online, eigene Website) vor und leitet dorthin weiter.
 * Alle Angaben stammen von studio.clavo.online. Die Beispielbilder sind dort als fiktive Designkonzepte
 * gekennzeichnet und müssen es hier auch sein. Keine Preise, keine Kundenprojekte behaupten.
 */

const ADRESSE = `${siteConfig.websiteUrl}/info/clavo-studio`;
const TITEL = "Clavo Studio: Website erstellen lassen | Clavo";
const BESCHREIBUNG = "Du willst eine eigene Website, die zu dir passt? Clavo Studio gestaltet und baut sie für dich. Sieh dir Beispiele an und frag dein Projekt an.";

export const metadata: Metadata = {
  title: { absolute: TITEL },
  description: BESCHREIBUNG,
  alternates: { canonical: ADRESSE },
  robots: { index: true, follow: true },
  openGraph: { type: "website", locale: "de_DE", siteName: siteConfig.name, title: TITEL, description: BESCHREIBUNG, url: ADRESSE },
};

const WEGE = [
  {
    marke: "In der App",
    titel: `Einfache Website in ${siteConfig.name}`,
    text: "Gut für den Anfang, wenn du schnell gefunden werden willst.",
    punkte: ["Entsteht aus deinen Angaben in der App", "Kunden können dort direkt bei dir anfragen", "Du machst sie selbst"],
    knopf: `${siteConfig.name} ausprobieren`,
    ziel: AUSPROBIEREN_LINK,
    gold: false,
  },
  {
    marke: "Von Clavo Studio",
    titel: "Website, die für dich gestaltet wird",
    text: "Gut, wenn dein Auftritt ganz eigen aussehen soll.",
    punkte: ["Eigenes Design statt Vorlage", "Auch für Websites, die es schon gibt und die neu aussehen sollen", "Du sprichst direkt mit den Leuten, die sie bauen"],
    knopf: "Projekt anfragen",
    ziel: STUDIO_KONTAKT_LINK,
    gold: true,
  },
] as const;

const BEISPIELE = [
  { datei: "kosmetik", titel: "Kosmetikstudio", alt: "Entwurf einer Website für ein erfundenes Kosmetikstudio: heller Grund, große Schrift, Porträtfoto" },
  { datei: "restaurant", titel: "Restaurant", alt: "Entwurf einer Website für ein erfundenes Restaurant: dunkelgrünes Bild mit Kerze und Teller" },
  { datei: "reinigung", titel: "Reinigung", alt: "Entwurf einer Website für einen erfundenen Reinigungsdienst: weißer Grund, helles Wohnzimmer" },
] as const;

const SCHRITTE = [
  { titel: "Kennenlernen", text: "Du erzählst von deinem Business, deinen Zielen und Ideen." },
  { titel: "Konzept", text: "Clavo Studio macht einen Plan und einen Entwurf." },
  { titel: "Umsetzung", text: "Die Website wird gestaltet und gebaut. Ihr sprecht euch dabei regelmäßig ab." },
  { titel: "Start", text: "Die Website geht online. Clavo Studio bleibt ansprechbar." },
] as const;

export default function ClavoStudioSeite() {
  return (
    <>
      <section className="relative pt-36 pb-16 sm:pb-24 lg:pt-44">
        <div className={BREITE}>
          <Badge className="nacht-auftritt mb-[30px]">Clavo Studio</Badge>
          <h1 className="nacht-h1 nacht-auftritt max-w-[900px]" style={{ animationDelay: "100ms" }}>
            Deine Website. <span className="nacht-gold">Für dich gestaltet.</span>
          </h1>
          <p className="nacht-lede nacht-auftritt mt-[26px] max-w-[560px]" style={{ animationDelay: "220ms" }}>
            Mit {siteConfig.name} startest du dein Business. Clavo Studio baut dir auf Wunsch die passende Website dazu.
          </p>
          <div className="nacht-auftritt mt-[38px] flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap" style={{ animationDelay: "300ms" }}>
            <a href={STUDIO_LINK} className="nacht-knopf nacht-knopf-gold">
              Zu Clavo Studio <span aria-hidden className="nacht-pfeil">→</span>
            </a>
            <a href="#beispiele" className="nacht-knopf nacht-knopf-glas">
              Beispiele ansehen
            </a>
          </div>
        </div>
      </section>

      <section className={cn(ABSCHNITT, "border-t border-nacht-linie")} aria-labelledby="wege-titel">
        <div className={BREITE}>
          <div data-rein>
            <Eyebrow nummer="01">Was passt zu dir?</Eyebrow>
            <h2 id="wege-titel" className="nacht-h2">
              Zwei Wege <span className="nacht-gold">zur Website.</span>
            </h2>
          </div>
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {WEGE.map((w, i) => (
              <li key={w.titel} data-rein={String(i)} className="nacht-karte flex flex-col p-7 sm:p-10">
                <p className="nacht-mono">{w.marke}</p>
                <h3 className="mt-4 text-[24px] leading-tight font-normal tracking-[-0.03em] text-balance sm:text-[30px]">{w.titel}</h3>
                <p className="mt-3 font-light text-nacht-leise">{w.text}</p>
                <ul className="nacht-liste mt-7 mb-9 flex flex-col gap-3.5 text-[15px] text-nacht-text/90 sm:text-base">
                  {w.punkte.map((p) => (
                    <li key={p}>
                      <span className="min-w-0">{p}</span>
                    </li>
                  ))}
                </ul>
                <a href={w.ziel} className={cn("nacht-knopf mt-auto self-start", w.gold ? "nacht-knopf-gold" : "nacht-knopf-glas")}>
                  {w.knopf} <span aria-hidden className="nacht-pfeil">→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="beispiele" className={cn(ABSCHNITT, "scroll-mt-10 border-t border-nacht-linie")} aria-labelledby="beispiele-titel">
        <div className={BREITE}>
          <div data-rein>
            <Eyebrow nummer="02">Beispiele</Eyebrow>
            <h2 id="beispiele-titel" className="nacht-h2">
              So könnte <span className="nacht-gold">deine Website aussehen.</span>
            </h2>
            <p className="nacht-lede mt-[22px]">Das sind erfundene Entwürfe von Clavo Studio, keine Kundenprojekte.</p>
          </div>
          <ul className="mt-12 grid gap-8 md:grid-cols-3 md:gap-4">
            {BEISPIELE.map((b, i) => (
              <li key={b.datei} data-rein={String(i)}>
                {/* Datei liegt unter assetPrefix; next/image würde den Pfad der App-Zone nicht kennen */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${ASSET_PREFIX}/studio/${b.datei}.webp`}
                  alt={b.alt}
                  width={960}
                  height={595}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full rounded-[18px] border border-nacht-linie-stark"
                />
                <p className="mt-3 text-[15px] text-nacht-text">
                  {b.titel} <span className="text-nacht-still">· erfundener Entwurf</span>
                </p>
              </li>
            ))}
          </ul>
          <a href={STUDIO_BEISPIELE_LINK} className="nacht-knopf nacht-knopf-glas mt-10">
            Alle Entwürfe ansehen <span aria-hidden className="nacht-pfeil">→</span>
          </a>
        </div>
      </section>

      <section className={cn(ABSCHNITT, "border-t border-nacht-linie")} aria-labelledby="ablauf-titel">
        <div className={BREITE}>
          <div data-rein>
            <Eyebrow nummer="03">So läuft’s</Eyebrow>
            <h2 id="ablauf-titel" className="nacht-h2">
              In vier Schritten <span className="nacht-gold">zu deiner Website.</span>
            </h2>
          </div>
          <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SCHRITTE.map(({ titel, text }, i) => (
              <li key={titel} data-rein={String(i % 3)} className="nacht-karte p-6 sm:p-7">
                <p className="nacht-mono">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-[21px] leading-snug font-normal tracking-[-0.02em]">{titel}</h3>
                <p className="mt-2 font-light text-nacht-leise">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={cn(ABSCHNITT, "border-t border-nacht-linie")} aria-labelledby="abschluss-titel">
        <div className={BREITE} data-rein>
          <Eyebrow nummer="04">Loslegen</Eyebrow>
          <h2 id="abschluss-titel" className="nacht-h2">
            Erzähl von <span className="nacht-gold">deiner Idee.</span>
          </h2>
          <p className="nacht-lede mt-[22px] max-w-[560px]">
            Du hast schon eine Website? Dann schaut Clavo Studio sie sich kostenlos an und sagt dir, was besser geht.
          </p>
          <div className="mt-[38px] flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
            <a href={STUDIO_KONTAKT_LINK} className="nacht-knopf nacht-knopf-gold">
              Projekt anfragen <span aria-hidden className="nacht-pfeil">→</span>
            </a>
            <a href={STUDIO_CHECK_LINK} className="nacht-knopf nacht-knopf-glas">
              Kostenloser Website-Check
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
