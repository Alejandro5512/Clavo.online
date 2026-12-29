import { Anleitung, anleitungMeta, Beispiel } from "@/components/website/nacht/anleitung";

const ZIEL = "/info/businessplan-schreiben";
export const metadata = anleitungMeta(ZIEL, "Businessplan schreiben: einfach erklärt", "Von der Idee zum ersten Plan: sechs Fragen, die dein Businessplan beantworten sollte. Mit Beispiel und in einfacher Sprache.");

export default function Seite() {
  return (
    <Anleitung
      ziel={ZIEL}
      ueberschrift={
        <>
          Von der Idee <span className="nacht-gold">zum ersten Plan.</span>
        </>
      }
      einleitung="Ein Businessplan ist dein Vorhaben, aufgeschrieben. Vorgeschrieben ist er nicht. Er hilft dir aber, früh zu merken, was noch fehlt. Beantworte dafür diese sechs Fragen, jeweils in zwei, drei Sätzen."
      schritte={[
        { titel: "Was willst du erreichen?", text: <><p>Schreib ein Ziel auf, das du überprüfen kannst. „Erfolgreich sein“ hilft dir nicht weiter.</p><Beispiel>Bis zum Sommer will ich jeden Monat vier Fotoaufträge haben.</Beispiel></> },
        { titel: "Was ist deine Idee?", text: <><p>Erklär sie so, dass es jemand versteht, der dich nicht kennt.</p><Beispiel>Ich fotografiere Familien und Haustiere, draußen oder bei ihnen zu Hause.</Beispiel></> },
        { titel: "Für wen ist es?", text: <p>„Für alle“ ist meistens zu ungenau. Überleg, wer dich wirklich braucht und wo diese Leute wohnen. Frag am besten ein paar von ihnen, ob sie dafür Geld ausgeben würden.</p> },
        { titel: "Was genau bietest du an?", text: <><p>Mach eine kurze Liste. Drei klare Angebote sind besser als zwanzig unklare.</p><Beispiel>Familienfotos, Tierfotos, Bewerbungsfotos.</Beispiel></> },
        { titel: "Wie finden dich deine Kunden?", text: <p>Such dir zwei oder drei Wege aus und fang damit an: Bekannte fragen, Flyer verteilen, eine Website, Empfehlungen von anderen Betrieben.</p> },
        { titel: "Reicht das Geld?", text: <p>Schreib zwei Listen: was du ausgeben musst und was du einnehmen willst. Rechne auch mit Monaten, in denen wenig kommt. Wie du deinen Preis findest, steht in der nächsten Anleitung.</p> },
      ]}
      inClavo={{
        titel: "Der erste Entwurf ist schon da.",
        punkte: ["Clavo macht aus deinen Angaben einen Entwurf mit genau diesen Themen", "Du tippst auf einen Absatz und änderst ihn", "Fertig? Dann speicherst du den Plan als PDF"],
        hinweis: "Willst du Geld von einer Bank oder eine Förderung, brauchst du meist mehr Zahlen. Dabei hilft dir zum Beispiel deine IHK.",
      }}
      stand="Dezember 2026"
      quellen={[{ name: "Existenzgründungsportal des Bundes: Businessplan", url: "https://www.existenzgruendungsportal.de/Navigation/DE/So-gehts/Businessplan/businessplan" }]}
    />
  );
}
