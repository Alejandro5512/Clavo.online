import { ArrowUpRight, BadgeEuro, Cookie, FileSignature, KeyRound, Send, Server } from "lucide-react";
import { AVV_LINK, DATENSCHUTZ_LINK } from "@/config/links";
import { appConfig } from "@/config/site";

/**
 * Website-Redesign (14.12.2026) – Abschnitt 7 „Vertrauen & Sicherheit“.
 * NUR Angaben aus den Datenschutzhinweisen und Nutzungsbedingungen der App (Stand 27.11.2026).
 * Keine Zertifikate, keine Siegel, keine Garantien (CLAUDE.md: nie „rechtssicher“, nie „DSGVO-konform“).
 * Der Hinweis auf Vercel (USA) gehört der Ehrlichkeit halber dazu.
 */
const PUNKTE = [
  { icon: Server, titel: "Daten in der EU", text: "Konten und alle Daten der App liegen beim Datenbank-Anbieter Supabase auf Servern in Frankfurt am Main." },
  { icon: Cookie, titel: "Keine Werbe-Cookies", text: "Nur technisch notwendige Cookies für die Anmeldung – keine Werbe- oder Analyse-Cookies." },
  { icon: BadgeEuro, titel: "Kein Verkauf von Daten", text: "Wir verkaufen keine Daten und nutzen sie nicht für Werbung Dritter." },
  { icon: KeyRound, titel: "Passwörter verschlüsselt", text: "Dein Passwort wird nur verschlüsselt gespeichert – wir können es nicht lesen." },
  { icon: FileSignature, titel: "Auftragsverarbeitung geregelt", text: "Für die Daten deiner Kunden gibt es einen Auftragsverarbeitungsvertrag (AVV) nach Art. 28 DSGVO." },
  { icon: Send, titel: "Nichts geht von allein raus", text: `${appConfig.name} verschickt keine Nachrichten oder E-Mails von selbst. Senden tust du – zum Beispiel über WhatsApp oder dein E-Mail-Programm.` },
] as const;

const LINK =
  "inline-flex min-h-11 items-center gap-1 font-semibold text-web-werkstatt-text underline decoration-web-werkstatt-linie underline-offset-4 hover:decoration-web-werkstatt-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-accent";

export function Vertrauen() {
  return (
    <section className="web-werkstatt" aria-labelledby="vertrauen-titel" data-vertrauen>
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold tracking-[0.14em] text-web-werkstatt-leise uppercase">Vertrauen & Datenschutz</p>
            <h2 id="vertrauen-titel" className="mt-3 font-display text-4xl leading-[0.98] font-extrabold tracking-[-0.03em] text-balance text-web-werkstatt-text sm:text-5xl lg:text-6xl">
              Deine Daten bleiben deine Daten.
            </h2>
          </div>
          <p className="max-w-xl text-lg text-pretty text-web-werkstatt-leise lg:justify-self-end">
            Was mit deinen Daten und denen deiner Kunden passiert, steht offen in den Datenschutzhinweisen – hier das Wichtigste in Kürze.
          </p>
        </div>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-[1.75rem] bg-web-werkstatt-linie ring-1 ring-web-werkstatt-linie sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {PUNKTE.map(({ icon: Icon, titel, text }) => (
            <li key={titel} className="bg-web-werkstatt p-6 sm:p-8">
              <Icon aria-hidden className="size-6 text-web-werkstatt-text" />
              <h3 className="mt-5 font-display text-xl leading-tight font-bold text-web-werkstatt-text">{titel}</h3>
              <p className="mt-2 text-base leading-relaxed text-web-werkstatt-leise">{text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-4 text-sm text-web-werkstatt-leise lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-2xl">
            Ausgeliefert werden Website und App über Vercel Inc. (USA). Dabei entstehen technische Zugriffsprotokolle, die auch in die USA übermittelt werden können.
          </p>
          <div className="flex flex-wrap gap-x-6">
            <a href={DATENSCHUTZ_LINK} className={LINK}>
              Datenschutzhinweise <ArrowUpRight aria-hidden className="size-4" />
            </a>
            <a href={AVV_LINK} className={LINK}>
              AVV lesen <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
