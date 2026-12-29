import { Anleitung, anleitungMeta, Beispiel, Punkte } from "@/components/website/nacht/anleitung";

const ZIEL = "/info/stundenpreis-berechnen";
export const metadata = anleitungMeta(ZIEL, "Stundenpreis berechnen: Was soll ich verlangen?", "So rechnest du deinen Preis pro Stunde aus: was du brauchst, was du ausgibst und wie viele Stunden wirklich bezahlt werden. Mit Rechenbeispiel.");

export default function Seite() {
  return (
    <Anleitung
      ziel={ZIEL}
      ueberschrift={
        <>
          Was soll <span className="nacht-gold">ich verlangen?</span>
        </>
      }
      einleitung="Viele nehmen am Anfang zu wenig, weil sie nur an die Arbeitszeit beim Kunden denken. Mit dieser Rechnung findest du einen Preis, von dem du ausgehen kannst."
      schritte={[
        { titel: "Was brauchst du im Monat?", text: <><p>Nimm den Betrag, den du mit deinem Business verdienen willst. Denk daran: Davon zahlst du noch Steuern und Versicherungen, zum Beispiel die Krankenversicherung.</p><Beispiel>2.000 € im Monat</Beispiel></> },
        { titel: "Was gibst du für dein Business aus?", text: <><Punkte punkte={["Werkzeug, Material und Programme", "Fahrten", "Versicherungen für dein Business", "Werbung"]} /><Beispiel>400 € im Monat</Beispiel></> },
        { titel: "Wie viele Stunden werden bezahlt?", text: <><p>Anfahrt, Büro und Kundensuche bezahlt dir meist niemand. Zähl deshalb nur die Stunden, die du wirklich abrechnen kannst.</p><Beispiel>80 bezahlte Stunden im Monat, obwohl du viel länger arbeitest</Beispiel></> },
        { titel: "Jetzt teilen", text: <><p>Verdienst und Ausgaben zusammenzählen, dann durch die bezahlten Stunden teilen.</p><Beispiel>(2.000 € + 400 €) ÷ 80 Stunden = 30 € pro Stunde</Beispiel></> },
        { titel: "Kommt Umsatzsteuer dazu?", text: <><p>Umsatzsteuer verlangst du vom Kunden und gibst sie ans Finanzamt weiter. Sie kommt auf deinen Preis obendrauf.</p><p>Mit der Kleinunternehmerregelung entfällt sie. Die gilt, wenn dein Umsatz im Vorjahr höchstens 25.000 € war und im laufenden Jahr höchstens 100.000 € beträgt. Umsatz heißt: alles, was du einnimmst, bevor du Kosten abziehst. Was im ersten Jahr gilt, fragst du am besten beim Finanzamt nach.</p></> },
        { titel: "Passt der Preis zu deinen Kunden?", text: <p>Schau, was andere in deiner Nähe verlangen. Ist dein Preis viel höher, erklär den Unterschied oder prüf deine Ausgaben. Ist er viel niedriger, rechne noch einmal nach.</p> },
      ]}
      inClavo={{
        titel: "Zweimal tippen, dann hast du einen Richtwert.",
        punkte: ["Du sagst, was du im Monat verdienen willst und wie viel du arbeitest", "Clavo zeigt dir einen Richtwert pro Stunde und wie er gerechnet ist", "Den Preis übernimmst du für deine Leistungen und Rechnungen"],
        hinweis: "Der Richtwert ist eine Hilfe zum Rechnen. Clavo rechnet mit einem eigenen Puffer für Kosten, darum kann dort etwas anderes herauskommen als im Beispiel oben.",
      }}
      stand="Dezember 2026"
      quellen={[{ name: "Kleinunternehmerregelung: § 19 Umsatzsteuergesetz", url: "https://www.gesetze-im-internet.de/ustg_1980/__19.html" }]}
    />
  );
}
