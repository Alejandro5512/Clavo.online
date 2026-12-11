import { WebsiteHero } from "@/components/website/hero";
import { Stationen } from "@/components/website/stationen";
import { Funktionen } from "@/components/website/funktionen";
import { FuerWen } from "@/components/website/fuer-wen";
import { Abschluss } from "@/components/website/abschluss";
import { HandyAbschnitt } from "@/components/website/handy-abschnitt";
import { Fusszeile } from "@/components/website/fusszeile";
import { EINLADUNG_WEITER_SCRIPT } from "@/components/website/einladung-weiter";
import { StartIntro } from "@/components/website/intro";
import { INTRO_SCRIPT } from "@/components/website/intro-script";

/**
 * Öffentliche Startseite im Design „Die Pinnwand“ (Bausteine in src/components/website/).
 * Ansprache „du“ (Betriebe). Messing-Hauptknopf = „Jetzt ausprobieren“; Beta-Platz per E-Mail.
 */
export function LandingPage() {
  return (
    <div className="min-h-dvh bg-page text-ink" data-startseite data-website>
      {/* Alte Einladungs- und Passwort-Links (Anhang „#access_token=…“) gehören der App: sofort an /beta weitergeben */}
      <script dangerouslySetInnerHTML={{ __html: EINLADUNG_WEITER_SCRIPT }} />
      {/* Intro beim ersten Besuch – Skript entscheidet vor dem ersten Zeichnen, Ebene liegt über allem */}
      <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      <StartIntro />
      {/* Kopf und Hero */}
      <WebsiteHero />

      <main>
        {/* Messing-Faden über die vier Stationen */}
        <Stationen />

        {/* Für wen – Branchen als Etiketten */}
        <FuerWen />

        {/* Funktionen als Kacheln */}
        <Funktionen />

        {/* Gebaut fürs Handy: zwei Handys (hell und dunkel) und die Bedienprinzipien */}
        <HandyAbschnitt />

        {/* So geht's los + Abschluss */}
        <Abschluss />
      </main>

      <Fusszeile />
    </div>
  );
}
