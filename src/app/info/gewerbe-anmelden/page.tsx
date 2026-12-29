import { Anleitung, anleitungMeta, Punkte, TEXTLINK } from "@/components/website/nacht/anleitung";

const ZIEL = "/info/gewerbe-anmelden";
export const metadata = anleitungMeta(ZIEL, "Gewerbe anmelden: was du vorher wissen musst", "Musst du ein Gewerbe anmelden, brauchst du eine Erlaubnis und was will das Finanzamt? Die Anmeldung in fünf Schritten, einfach erklärt.");

export default function Seite() {
  return (
    <Anleitung
      ziel={ZIEL}
      ueberschrift={
        <>
          Gewerbe anmelden, <span className="nacht-gold">Schritt für Schritt.</span>
        </>
      }
      einleitung="Wer dauerhaft auf eigene Rechnung arbeitet und damit Geld verdienen will, muss meistens ein Gewerbe anmelden. Das gilt auch, wenn du es nur nebenbei machst."
      schritte={[
        { titel: "Klär, ob du ein Gewerbe hast", text: <><p>Handel, Handwerk und die meisten Dienstleistungen sind ein Gewerbe. Anders ist es bei den „freien Berufen“, zum Beispiel:</p><Punkte punkte={["künstlerische Arbeit", "Schreiben und Journalismus", "Unterricht"]} /><p>Dafür meldest du dich nur beim Finanzamt. Ob du dazugehörst, entscheidest nicht du, sondern das Finanzamt oder das Gewerbeamt. Frag im Zweifel vorher nach.</p></> },
        { titel: "Prüf, ob du eine Erlaubnis brauchst", text: <p>Nicht jede Idee darf sofort starten. Für viele Handwerksberufe musst du in der Handwerksrolle eingetragen sein, zum Beispiel als Elektriker, Dachdecker oder Friseur. Auch andere Tätigkeiten brauchen eine Erlaubnis. Auskunft geben dein Gewerbeamt, die Handwerkskammer und die IHK.</p> },
        { titel: "Melde dich beim Gewerbeamt an", text: <><p>Zuständig ist die Stadt oder Gemeinde, in der dein Betrieb sitzt. Anmelden musst du dich, sobald du anfängst. An vielen Orten geht das online.</p><p>Die Anmeldung kostet je nach Ort etwa 20 bis 60 €. <a className={TEXTLINK} href="https://verwaltung.bund.de/leistungsverzeichnis/de/leistung/99050012104000">Hier findest du die Anmeldung für deinen Ort.</a></p></> },
        { titel: "Füll den Fragebogen vom Finanzamt aus", text: <><p>Das Finanzamt will wissen, was du machst und wie viel du ungefähr verdienen wirst. Eine ehrliche Schätzung reicht. Dafür hast du einen Monat Zeit, nachdem du angefangen hast.</p><p>Den Fragebogen schickst du über ELSTER ab, das ist die Website der Finanzämter. Leg dein Konto dort früh an, denn ein Teil der Zugangsdaten kann per Post kommen.</p></> },
        { titel: "Warte auf deine Steuernummer", text: <p>Die Steuernummer bekommst du vom Finanzamt. Du brauchst sie für deine Rechnungen.</p> },
        { titel: "Bist du unter 18?", text: <p>Dann reicht die Anmeldung allein nicht. Deine Eltern müssen zustimmen, und das Familiengericht muss es genehmigen, wenn du deinen Betrieb selbstständig führen willst. Sprecht vorher mit dem Gewerbeamt.</p> },
      ]}
      inClavo={{
        titel: "Die Angaben liegen schon bereit.",
        punkte: ["Clavo stellt zusammen, was das Gewerbeamt wissen will: Tätigkeit, Name und Beginn", "Du kopierst die Angaben und gehst mit einem Tipp zur Anmeldung für deine Stadt", "Auch Antworten für den Fragebogen vom Finanzamt sind vorbereitet"],
        hinweis: "Anmelden tust du dich selbst. Prüf die Angaben, bevor du sie abschickst.",
      }}
      stand="Dezember 2026"
      quellen={[
        { name: "Existenzgründungsportal des Bundes: Unternehmen anmelden", url: "https://www.existenzgruendungsportal.de/Navigation/DE/So-gehts/Unternehmensanmeldung/unternehmensanmeldung" },
        { name: "Anmeldepflicht: § 14 Gewerbeordnung", url: "https://www.gesetze-im-internet.de/gewo/__14.html" },
        { name: "Handwerk mit Eintragung: Anlage A der Handwerksordnung", url: "https://www.gesetze-im-internet.de/hwo/anlage_a.html" },
        { name: "Frist beim Finanzamt: § 138 Abgabenordnung", url: "https://www.gesetze-im-internet.de/ao_1977/__138.html" },
        { name: "Unter 18: § 112 Bürgerliches Gesetzbuch", url: "https://www.gesetze-im-internet.de/bgb/__112.html" },
      ]}
    />
  );
}
