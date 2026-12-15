import Link from "next/link";
import { Fusszeile, Logo } from "@/components/website/fusszeile";
import { AUSPROBIEREN_LINK } from "@/config/links";

/**
 * Rahmen für alle Seiten unter /info/… : dunkler Kopf mit Logo, heller Inhalt, Fußzeile.
 * Neue Seite: Ordner src/app/info/_vorlage kopieren, umbenennen (z. B. info/fuer-friseure) – fertig.
 * Breite und Abstände legt jede Seite selbst fest: Textseiten nehmen die schmale Spalte aus der Vorlage,
 * Landingpages (z. B. /info/handwerkersoftware) Abschnitte über die volle Breite.
 */
export default function InfoLayout({ children }: LayoutProps<"/info">) {
  return (
    <div className="flex min-h-dvh flex-col bg-page text-ink" data-website>
      <header className="web-werkstatt">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          {/* Die Startseite gehört zur Website (gleiche Zone) – darum hier <Link>; Links in die App immer <a> */}
          <Link href="/" className="inline-flex min-h-11 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-accent" aria-label="Zur Startseite">
            <Logo />
          </Link>
          <a
            href={AUSPROBIEREN_LINK}
            className="web-knopf inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-on-primary hover:bg-primary-hover active:bg-primary-pressed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-accent"
          >
            Ausprobieren
          </a>
        </div>
      </header>
      <main className="w-full flex-1">{children}</main>
      <Fusszeile />
    </div>
  );
}
