import { Ablauf } from "@/components/website/ablauf";
import { Abschluss } from "@/components/website/abschluss";
import { AppSchau } from "@/components/website/app-schau";
import { Bereiche } from "@/components/website/bereiche";
import { EINLADUNG_WEITER_SCRIPT } from "@/components/website/einladung-weiter";
import { Faq } from "@/components/website/faq";
import { FuerWen } from "@/components/website/fuer-wen";
import { Fusszeile } from "@/components/website/fusszeile";
import { WebsiteHero } from "@/components/website/hero";
import { StartIntro } from "@/components/website/intro";
import { INTRO_SCRIPT } from "@/components/website/intro-script";
import { Navigation } from "@/components/website/navigation";
import { Problem } from "@/components/website/problem";
import { Vertrauen } from "@/components/website/vertrauen";

/**
 * Öffentliche Startseite (Redesign 14.12.2026, Bausteine in src/components/website/).
 * Reihenfolge: Hero · Problem · Funktionen · So funktioniert’s · App-Schau · Für wen · Vertrauen · FAQ · Abschluss.
 * Ansprache „du“ (Betriebe). Messing-Hauptknopf = Ausprobieren; Beta-Platz per E-Mail.
 */
export function LandingPage() {
  return (
    <div className="min-h-dvh bg-page text-ink" data-startseite data-website>
      {/* Alte Einladungs- und Passwort-Links (Anhang „#access_token=…“) gehören der App: sofort an /beta weitergeben */}
      <script dangerouslySetInnerHTML={{ __html: EINLADUNG_WEITER_SCRIPT }} />
      {/* Intro beim ersten Besuch – Skript entscheidet vor dem ersten Zeichnen, Ebene liegt über allem */}
      <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      <StartIntro />
      {/* Navigation (bleibt oben stehen) */}
      <Navigation />

      <main>
        <WebsiteHero />
        <Problem />
        <Bereiche />
        <Ablauf />
        <AppSchau />
        <FuerWen />
        <Vertrauen />
        <Faq />
        <Abschluss />
      </main>

      <Fusszeile />
    </div>
  );
}
