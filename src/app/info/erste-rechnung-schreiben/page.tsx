import { Anleitung, anleitungMeta, Beispiel, Punkte } from "@/components/website/nacht/anleitung";

const ZIEL = "/info/erste-rechnung-schreiben";
export const metadata = anleitungMeta(ZIEL, "Erste Rechnung schreiben: Das muss drauf", "Was auf deiner Rechnung stehen muss, was für Kleinunternehmer gilt und was eine E-Rechnung ist. Einfach erklärt, mit offiziellen Quellen.");

export default function Seite() {
  return (
    <Anleitung
      ziel={ZIEL}
      ueberschrift={
        <>
          Deine erste <span className="nacht-gold">Rechnung.</span>
        </>
      }
      einleitung="Eine Rechnung ist schnell geschrieben, wenn du weißt, was darauf gehört. Schreib sie am besten gleich, wenn die Arbeit fertig ist."
      schritte={[
        { titel: "Schreib diese Angaben darauf", text: <Punkte punkte={["dein vollständiger Name und deine Anschrift", "Name und Anschrift deines Kunden", "deine Steuernummer oder Umsatzsteuer-Identifikationsnummer", "das Datum der Rechnung", "eine Rechnungsnummer, die es nur einmal gibt", "was du gemacht oder geliefert hast und wie viel davon", "wann du es gemacht oder geliefert hast", "der Betrag ohne Steuer, der Steuersatz und der Steuerbetrag"]} /> },
        { titel: "Bis 250 € geht es kürzer", text: <p>Ist der Gesamtbetrag höchstens 250 €, reichen dein Name mit Anschrift, das Datum, was du gemacht hast, der Betrag mit Steuer und der Steuersatz.</p> },
        { titel: "Ohne Umsatzsteuer? Schreib es dazu", text: <><p>Nutzt du die Kleinunternehmerregelung, steht keine Umsatzsteuer auf der Rechnung. Dafür brauchst du einen Hinweis.</p><Beispiel>Steuerbefreiung für Kleinunternehmer nach § 19 UStG.</Beispiel></> },
        { titel: "Privat oder Firma?", text: <><p>Bei Privatkunden kannst du eine Rechnung auf Papier oder, wenn sie einverstanden sind, als PDF schicken.</p><p>Bei Firmen in Deutschland kommt die E-Rechnung. Das ist eine Datei, die ein Programm automatisch lesen kann. Eine normale PDF ist keine E-Rechnung. Bis Ende 2027 darfst du Firmen noch Papier oder mit deren Zustimmung PDF schicken, wenn dein Umsatz im Vorjahr höchstens 800.000 € war. Kleinunternehmer dürfen auch danach andere Rechnungen schreiben.</p></> },
        { titel: "Behalt den Überblick", text: <p>Schreib ein Zahlungsziel dazu, zum Beispiel 14 Tage. Notier dir, welche Rechnung bezahlt ist, und frag freundlich nach, wenn das Geld nicht kommt.</p> },
      ]}
      inClavo={{
        titel: "Die Rechnung entsteht aus dem Auftrag.",
        punkte: ["Kunde, Leistungen und Preise übernimmst du aus dem Auftrag", "Du bekommst die Rechnung als PDF und schickst sie selbst ab", "Ist das Geld da, tippst du auf „Bezahlt“"],
        hinweis: "Prüf jede Rechnung, bevor du sie abschickst. Für deine Rechnungen und Steuern bleibst du verantwortlich.",
      }}
      stand="Dezember 2026"
      quellen={[
        { name: "Angaben auf der Rechnung: § 14 Umsatzsteuergesetz", url: "https://www.gesetze-im-internet.de/ustg_1980/__14.html" },
        { name: "Rechnungen bis 250 €: § 33 Umsatzsteuer-Durchführungsverordnung", url: "https://www.gesetze-im-internet.de/ustdv_1980/__33.html" },
        { name: "Kleinunternehmer: § 34a Umsatzsteuer-Durchführungsverordnung", url: "https://www.gesetze-im-internet.de/ustdv_1980/__34a.html" },
        { name: "Übergangszeit E-Rechnung: § 27 Absatz 38 Umsatzsteuergesetz", url: "https://www.gesetze-im-internet.de/ustg_1980/__27.html" },
      ]}
    />
  );
}
