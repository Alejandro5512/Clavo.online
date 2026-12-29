import Link from "next/link";
import { anleitungMeta, TEXTLINK } from "@/components/website/nacht/anleitung";
import { ABSCHNITT, Badge, BREITE, Eyebrow, NachtKnoepfe } from "@/components/website/nacht/nacht";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * „Für wen?“ (29.12.2026): ganz verschiedene Beispiele, damit jeder merkt, dass er gemeint ist.
 * Alle Beispiele sind erfunden und so gekennzeichnet. Braucht eine Tätigkeit eine Erlaubnis oder einen Eintrag, kommt ein
 * `hinweis` mit offizieller Grundlage dazu (Friseur: Anlage A der Handwerksordnung). Im Zweifel ein anderes Beispiel nehmen.
 * Keine Fragen nach Gesundheit oder anderen besonders geschützten Daten.
 * Die Fragen sind Beispiele für die bis zu fünf eigenen Fragen, die man in der App selbst festlegt.
 */
export const metadata = anleitungMeta(
  "/info/fuer-wen",
  "Für wen ist Clavo? Beispiele von Rasenmähen bis Friseur",
  "Rasen mähen, Haare schneiden, Nachhilfe geben oder Logos gestalten: Clavo ist für alle, die mit einer Dienstleistung ihr eigenes Business starten.",
);

type Fall = { name: string; anfrage: string; fragen: string[]; hinweis?: string };

const GRUPPEN: { titel: string; text: string; faelle: Fall[] }[] = [
  {
    titel: "Du fährst zu deinen Kunden",
    text: "Du arbeitest im Garten, im Haus oder vor der Tür. Clavo zeigt dir, wann du wo sein musst.",
    faelle: [
      { name: "Rasen mähen", anfrage: "Kannst du alle zwei Wochen bei uns mähen?", fragen: ["Wie groß ist der Rasen?", "Wie oft?", "Soll der Schnitt weg?"] },
      { name: "Fenster putzen", anfrage: "Wir haben 20 Fenster und einen Wintergarten.", fragen: ["Wie viele Fenster?", "Innen und außen?", "Einmal oder regelmäßig?"] },
      { name: "Hilfe am Computer", anfrage: "Mein neuer Laptop muss eingerichtet werden.", fragen: ["Welches Gerät?", "Was geht nicht?", "Wann bist du zu Hause?"] },
    ],
  },
  {
    titel: "Deine Kunden kommen zu dir",
    text: "Du hast feste Termine, einen nach dem anderen. Du schlägst eine Zeit vor, dein Kunde sagt zu.",
    faelle: [
      { name: "Friseur", anfrage: "Ich hätte gern einen neuen Schnitt und Farbe.", fragen: ["Schneiden, färben oder beides?", "Wie lang sind deine Haare?", "Wann passt es dir?"], hinweis: "Dafür brauchst du einen Eintrag in die Handwerksrolle. Frag vor dem Start bei der Handwerkskammer nach." },
      { name: "Nachhilfe", anfrage: "Mein Sohn braucht Hilfe in Mathe, 8. Klasse.", fragen: ["Welches Fach?", "Welche Klasse?", "Welcher Tag passt?"] },
      { name: "Personal Training", anfrage: "Ich will wieder fit werden und brauche einen Plan.", fragen: ["Was ist dein Ziel?", "Wie oft pro Woche?", "Drinnen oder draußen?"] },
    ],
  },
  {
    titel: "Du gestaltest oder fertigst etwas",
    text: "Jeder Auftrag ist anders. Clavo hält fest, was dein Kunde will, und am Ende wird daraus die Rechnung.",
    faelle: [
      { name: "Fotos", anfrage: "Machst du auch Fotos bei uns im Garten?", fragen: ["Was ist der Anlass?", "Wie viele Personen?", "Wo soll es sein?"] },
      { name: "Logos und Design", anfrage: "Wir eröffnen im März ein Café und brauchen ein Logo.", fragen: ["Was brauchst du?", "Wofür ist es?", "Bis wann?"] },
      { name: "Keramik auf Bestellung", anfrage: "Ich hätte gern sechs blaue Tassen.", fragen: ["Was soll es sein?", "Wie viele Stück?", "Welche Farbe?"] },
    ],
  },
];

const PASST = ["Du bietest anderen etwas an und schreibst dafür Rechnungen", "Du fängst gerade an oder hast bisher nur die Idee", "Du arbeitest allein und willst alles an einem Ort haben", "Du machst es nebenbei oder willst davon leben"];
const PASST_NICHT = ["Du suchst einen Online-Shop mit Warenkorb und Bezahlung", "Du suchst noch nach einer Idee. Die findet Clavo nicht für dich", "Du brauchst eine Buchhaltung oder Steuerberatung"];

const MEHR = [
  ["Dienstleister", "software-fuer-dienstleister"],
  ["Handwerk", "handwerkersoftware"],
  ["Garten- und Landschaftsbau", "galabau-software"],
  ["Gebäudereinigung", "software-fuer-gebaeudereinigungsunternehmen"],
] as const;

function Karte({ fall }: { fall: Fall }) {
  return (
    <li className="nacht-karte flex flex-col p-6 sm:p-7">
      <h3 className="text-[23px] leading-tight tracking-[-0.03em] sm:text-[26px]">{fall.name}</h3>
      <p className="mt-3 rounded-2xl rounded-tl-sm bg-white/[0.05] px-4 py-3 text-[15px] text-nacht-text/90">„{fall.anfrage}“</p>
      <p className="mt-5 text-sm text-nacht-still">Das könntest du vorher fragen:</p>
      <ul className="mt-1 text-[15px] text-nacht-leise">
        {fall.fragen.map((f) => (
          <li key={f} className="border-b border-nacht-linie py-2.5 last:border-b-0">
            {f}
          </li>
        ))}
      </ul>
      {fall.hinweis && <p className="mt-3 border-l-2 border-nacht-messing pl-3 text-sm text-nacht-text/90">{fall.hinweis}</p>}
    </li>
  );
}

export default function FuerWenSeite() {
  return (
    <>
      <section className={cn(BREITE, "pt-32 pb-14 lg:pt-44 lg:pb-20")}>
        <Badge className="nacht-auftritt mb-[30px]">Für wen?</Badge>
        <h1 className="nacht-h1 nacht-auftritt max-w-[1000px]">
          Rasen mähen oder Haare schneiden? <span className="nacht-gold">Beides passt.</span>
        </h1>
        <p className="nacht-lede nacht-auftritt mt-[26px]">
          {siteConfig.name} ist für alle, die mit einer Dienstleistung ihr eigenes Business starten. Egal, was du machst: Jemand fragt an, ihr macht einen Termin aus, du erledigst die Arbeit und schreibst die Rechnung.
        </p>
        <NachtKnoepfe className="nacht-auftritt mt-[38px]" />
      </section>

      <div className={BREITE}>
        {GRUPPEN.map((g, i) => (
          <section key={g.titel} className="border-t border-nacht-linie py-12 lg:py-20" aria-labelledby={`gruppe-${i}`}>
            <div data-rein>
              <Eyebrow nummer={String(i + 1).padStart(2, "0")}>Beispiele</Eyebrow>
              <h2 id={`gruppe-${i}`} className="max-w-[720px] text-[32px] leading-[1.05] font-medium tracking-[-0.04em] text-balance sm:text-[46px]">
                {g.titel}
              </h2>
              <p className="nacht-lede mt-4">{g.text}</p>
            </div>
            <ul data-rein="1" className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {g.faelle.map((f) => (
                <Karte key={f.name} fall={f} />
              ))}
            </ul>
          </section>
        ))}
        <p className="pb-12 text-sm text-nacht-still">Alle Beispiele und Anfragen sind erfunden.</p>
      </div>

      <section className={cn(ABSCHNITT, "border-t border-nacht-linie")} aria-labelledby="eigenes-titel">
        <div className={cn(BREITE, "grid gap-8 lg:grid-cols-2 lg:gap-20")} data-rein>
          <h2 id="eigenes-titel" className="nacht-h2">
            Deins ist <span className="nacht-gold">nicht dabei?</span>
          </h2>
          <div className="flex flex-col gap-4 text-[17px] font-light text-nacht-leise">
            <p>Kein Problem. In {siteConfig.name} legst du bis zu fünf eigene Fragen fest, die deine Kunden bei der Anfrage beantworten. So passt es auch zu Ideen, an die hier keiner gedacht hat.</p>
            <p>
              Für manche Berufe brauchst du eine Erlaubnis oder einen Eintrag. Was du vor dem Start klären solltest, steht in der{" "}
              <Link href="/info/gewerbe-anmelden" className={TEXTLINK}>
                Anleitung zur Gewerbeanmeldung
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className={cn(ABSCHNITT, "border-t border-nacht-linie")} aria-label="Passt Clavo zu dir?">
        <div className={cn(BREITE, "grid gap-4 lg:grid-cols-2")} data-rein>
          {[
            { titel: "Clavo passt zu dir, wenn …", punkte: PASST },
            { titel: "Clavo passt nicht, wenn …", punkte: PASST_NICHT },
          ].map((s) => (
            <div key={s.titel} className="nacht-karte p-7 sm:p-10">
              <h2 className="text-[26px] leading-tight tracking-[-0.03em] sm:text-[34px]">{s.titel}</h2>
              <ul className="nacht-liste mt-7 flex flex-col gap-3.5 font-light text-nacht-text/90">
                {s.punkte.map((p) => (
                  <li key={p}>
                    <span className="min-w-0">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={cn(BREITE, "mt-14")} data-rein>
          <h2 className="nacht-mono">Mehr für deinen Bereich</h2>
          <ul className="mt-4 grid gap-x-10 md:grid-cols-2">
            {MEHR.map(([name, ordner]) => (
              <li key={ordner} className="border-t border-nacht-linie">
                <Link href={`/info/${ordner}`} className="flex min-h-13 items-center justify-between gap-4 text-[17px] transition-colors hover:text-nacht-messing-hell">
                  {name} <span aria-hidden className="text-nacht-still">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
