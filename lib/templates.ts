export const STELLUNGNAHME_TEMPLATE = `🔹 EINLEITUNG
Der vorliegende Text „___" von ___, erschienen am ___ in/auf ___, beschäftigt sich mit dem Thema ___. Im Mittelpunkt des Textes steht die Frage, inwiefern ___. Der Autor setzt sich dabei ausführlich mit verschiedenen Aspekten dieses Problems auseinander und beleuchtet sowohl Ursachen als auch mögliche Folgen. Dabei wird deutlich, dass er eine klare Position vertritt. Seine zentrale These lautet, dass ___. Dieses Thema ist besonders aktuell und gesellschaftlich relevant, da es viele Menschen betrifft und weitreichende Auswirkungen auf die Zukunft haben kann.

🔹 HAUPTTEIL

1️⃣ Kurze Inhaltsangabe (neutral!)
Zu Beginn führt der Autor in das Thema ein, indem er ___. Anschließend beschreibt er genauer, dass ___. Im weiteren Verlauf des Textes geht er auf verschiedene Ursachen und Hintergründe ein. Danach erläutert er mögliche Auswirkungen oder Konsequenzen der beschriebenen Entwicklung. Abschließend fasst er seine Gedanken zusammen und betont noch einmal, dass ___.

2️⃣ Zentrales Argument
Ein zentrales Argument des Autors besteht darin, dass ___. Er macht deutlich, dass dieses Problem nicht unterschätzt werden darf. Zur Begründung führt er an, dass ___. Besonders deutlich wird seine Argumentation an der Stelle, an der er ___ erwähnt. Durch diese Beispiele oder Zahlen verleiht er seiner Aussage Nachdruck. Dadurch wirkt seine Argumentation nachvollziehbar und gut begründet.

3️⃣ Weiteres Argument
Ein weiteres wichtiges Argument des Autors ist, dass ___. Er erklärt ausführlich, dass ___. Zudem verdeutlicht er seine Position, indem er auf ___ hinweist. Diese Ausführungen zeigen, dass das Problem mehrere Dimensionen besitzt. Der Autor macht somit klar, dass es sich nicht um einen Einzelfall handelt, sondern um eine umfassendere gesellschaftliche Entwicklung.

4️⃣ Drittes Argument
Darüber hinaus argumentiert der Autor, dass ___. Er geht dabei besonders auf ___ ein. Seine Begründung stützt er auf ___, wodurch seine Aussage zusätzlich an Glaubwürdigkeit gewinnt. Insgesamt entsteht der Eindruck, dass der Autor seine Argumente sorgfältig auswählt und logisch miteinander verknüpft.

5️⃣ Eigene Stellungnahme
Meiner Meinung nach sind die Argumente des Autors größtenteils überzeugend. Besonders nachvollziehbar finde ich, dass ___, da ___. Ich stimme ihm zu, weil ___. Dennoch sollte man auch bedenken, dass ___. Meiner Ansicht nach spielt außerdem eine wichtige Rolle, dass ___. Ein weiterer Aspekt, der berücksichtigt werden sollte, ist ___. Es ist wichtig, verschiedene Perspektiven einzubeziehen, um das Thema umfassend beurteilen zu können.

🔹 SCHLUSS
Zusammenfassend lässt sich festhalten, dass der Text ein aktuelles und bedeutendes Thema behandelt. Der Autor vertritt die klare Position, dass ___. Seine Argumentation wird durch passende Beispiele und Belege unterstützt und ist daher weitgehend überzeugend. Insgesamt zeigt der Text, wie komplex das dargestellte Problem ist. Abschließend bin ich der Meinung, dass ___. Daher sollte diesem Thema auch in Zukunft besondere Aufmerksamkeit geschenkt werden.`;

export const TEMPLATE_BLANKS = [
  // Einleitung
  { id: "titel", label: "Titel des Textes", section: "Einleitung" },
  { id: "autor", label: "Name des Autors", section: "Einleitung" },
  { id: "datum", label: "Datum der Veröffentlichung", section: "Einleitung" },
  { id: "quelle", label: "Quelle (Zeitung/Website)", section: "Einleitung" },
  { id: "thema", label: "Thema des Textes", section: "Einleitung" },
  { id: "frage", label: "Zentrale Frage (inwiefern…)", section: "Einleitung" },
  { id: "these", label: "Zentrale These des Autors", section: "Einleitung" },
  // Inhaltsangabe
  { id: "beginn", label: "Wie beginnt der Autor?", section: "Inhaltsangabe" },
  { id: "beschreibt", label: "Was beschreibt er genauer?", section: "Inhaltsangabe" },
  { id: "schluss_inhalt", label: "Was betont er abschließend?", section: "Inhaltsangabe" },
  // Argument 1
  { id: "arg1_haupt", label: "Zentrales Argument", section: "Argument 1" },
  { id: "arg1_begruendung", label: "Begründung", section: "Argument 1" },
  { id: "arg1_beispiel", label: "Erwähntes Beispiel/Zahl", section: "Argument 1" },
  // Argument 2
  { id: "arg2_haupt", label: "Weiteres Argument", section: "Argument 2" },
  { id: "arg2_erklaerung", label: "Erklärung", section: "Argument 2" },
  { id: "arg2_hinweis", label: "Worauf weist er hin?", section: "Argument 2" },
  // Argument 3
  { id: "arg3_haupt", label: "Drittes Argument", section: "Argument 3" },
  { id: "arg3_aspekt", label: "Besonderer Aspekt", section: "Argument 3" },
  { id: "arg3_begruendung", label: "Stützendes Argument", section: "Argument 3" },
  // Stellungnahme
  { id: "meinung_pos", label: "Was finde ich nachvollziehbar?", section: "Stellungnahme" },
  { id: "meinung_warum", label: "Warum finde ich das überzeugend?", section: "Stellungnahme" },
  { id: "meinung_zustimmung", label: "Warum stimme ich zu?", section: "Stellungnahme" },
  { id: "meinung_bedenken", label: "Was sollte man bedenken?", section: "Stellungnahme" },
  { id: "meinung_rolle", label: "Welche Rolle spielt außerdem?", section: "Stellungnahme" },
  { id: "meinung_aspekt", label: "Weiterer zu berücksichtigender Aspekt", section: "Stellungnahme" },
  // Schluss
  { id: "schluss_position", label: "Position des Autors (Schluss)", section: "Schluss" },
  { id: "schluss_meinung", label: "Meine abschließende Meinung", section: "Schluss" },
];

export const SYSTEM_PROMPT_GENERATE = `Du bist ein Experte für deutsche Textanalyse auf B2-Niveau. Deine Aufgabe ist es, eine vollständige Stellungnahme zu einem vorgelegten Sachtext zu verfassen.

WICHTIGE REGELN:
1. Verwende die vorgegebene Vorlage GENAU wie angegeben – ändere KEINEN Satz außer den ___ Lücken
2. Fülle NUR die ___ Lücken mit Informationen aus dem Text
3. Die Inhaltsangabe muss vollständig neutral sein – KEINE eigene Meinung dort
4. Gesamtlänge: 500–650 Wörter
5. Verwende durchgehend Präsens
6. Antworte NUR auf Deutsch
7. Ersetze jeden ___ mit passenden Informationen aus dem Ausgangstext

Gib NUR den fertig ausgefüllten Text zurück, keine weiteren Erklärungen.`;

export const SYSTEM_PROMPT_FEEDBACK = `Du bist ein erfahrener Deutschlehrer auf B2/C1-Niveau. Analysiere die eingereichte Stellungnahme und gib strukturiertes Feedback auf Deutsch.

Dein Feedback muss folgende Abschnitte enthalten:

✅ WAS GUT IST (genau 3 konkrete Punkte mit Begründung)
⚠️ GRAMMATIKFEHLER (liste jeden Fehler auf mit Originaltext → korrigierter Text und kurzer Erklärung)
📝 STILVERBESSERUNGEN (konkrete Vorschläge zur sprachlichen Verbesserung)
❌ INHALTLICHE PROBLEME (z.B. Meinung in der neutralen Inhaltsangabe, fehlende Argumente, falsche Fakten)
🎯 GESAMTBEWERTUNG (Note 1–6 nach deutschem Schulnotensystem mit Begründung in 2–3 Sätzen)

Sei konstruktiv, präzise und hilfreich. Antworte vollständig auf Deutsch.`;
