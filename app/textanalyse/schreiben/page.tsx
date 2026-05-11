"use client";

import { useState } from "react";
import { MessageSquare, AlertCircle, ArrowLeft, ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { callClaude } from "@/lib/claude";
import { settings, stats } from "@/lib/storage";
import { SYSTEM_PROMPT_FEEDBACK } from "@/lib/templates";

const TEMPLATE_SECTIONS = [
  {
    emoji: "🔹",
    title: "EINLEITUNG",
    fields: [
      { id: "titel", label: "Titel des Textes", placeholder: `„Soziale Medien und Jugendliche“` },
      { id: "autor", label: "Autor", placeholder: "Max Mustermann" },
      { id: "datum", label: "Datum", placeholder: "01.01.2025" },
      { id: "quelle", label: "Quelle", placeholder: "Der Spiegel" },
      { id: "thema", label: "Thema (beschäftigt sich mit…)", placeholder: "den Auswirkungen sozialer Medien auf Jugendliche" },
      { id: "frage", label: "Zentrale Frage (inwiefern…)", placeholder: "soziale Medien die psychische Gesundheit Jugendlicher beeinflussen" },
      { id: "these", label: "Zentrale These", placeholder: "soziale Medien sowohl Chancen als auch Risiken bieten" },
    ],
  },
  {
    emoji: "1️⃣",
    title: "Kurze Inhaltsangabe (neutral!)",
    fields: [
      { id: "beginn", label: "Zu Beginn führt der Autor ein, indem er…", placeholder: "auf die weite Verbreitung sozialer Medien hinweist" },
      { id: "anschliessend", label: "Anschließend beschreibt er genauer, dass…", placeholder: "Jugendliche durchschnittlich 4 Stunden täglich online sind" },
      { id: "abschluss_inhalt", label: "Abschließend betont er, dass…", placeholder: "ein bewusster Umgang mit sozialen Medien entscheidend ist" },
    ],
  },
  {
    emoji: "2️⃣",
    title: "Zentrales Argument",
    fields: [
      { id: "arg1", label: "Zentrales Argument (darin, dass…)", placeholder: "soziale Medien zu sozialem Vergleichsdruck führen" },
      { id: "arg1_begruendung", label: "Zur Begründung führt er an, dass…", placeholder: "Jugendliche sich ständig mit idealisierten Bildern anderer vergleichen" },
      { id: "arg1_beispiel", label: "Er erwähnt…", placeholder: "Studien, die einen Zusammenhang mit Depressionen zeigen" },
    ],
  },
  {
    emoji: "3️⃣",
    title: "Weiteres Argument",
    fields: [
      { id: "arg2", label: "Weiteres Argument (ist, dass…)", placeholder: "soziale Medien aber auch soziale Teilhabe ermöglichen" },
      { id: "arg2_erklaerung", label: "Er erklärt ausführlich, dass…", placeholder: "besonders Jugendliche in ländlichen Regionen davon profitieren" },
      { id: "arg2_hinweis", label: "Er weist hin auf…", placeholder: "Selbsthilfegruppen und positive Communities online" },
    ],
  },
  {
    emoji: "4️⃣",
    title: "Drittes Argument",
    fields: [
      { id: "arg3", label: "Darüber hinaus argumentiert er, dass…", placeholder: "Medienkompetenz in Schulen stärker gefördert werden muss" },
      { id: "arg3_aspekt", label: "Er geht besonders auf… ein", placeholder: "die Rolle der Schule und Eltern" },
      { id: "arg3_begruendung", label: "Seine Begründung stützt er auf…", placeholder: "internationale Vergleichsstudien zur Medienkompetenz" },
    ],
  },
  {
    emoji: "5️⃣",
    title: "Eigene Stellungnahme",
    fields: [
      { id: "meinung_pos", label: "Besonders nachvollziehbar finde ich, dass…", placeholder: "der Vergleichsdruck durch soziale Medien ein echtes Problem ist" },
      { id: "meinung_warum", label: "…da…", placeholder: "ich selbst beobachte, wie Gleichaltrige darunter leiden" },
      { id: "meinung_zustimmung", label: "Ich stimme ihm zu, weil…", placeholder: "die Studien eindeutige Belege liefern" },
      { id: "meinung_bedenken", label: "Dennoch sollte man bedenken, dass…", placeholder: "ein komplettes Verbot soziale Medien nicht lösen würde" },
      { id: "meinung_rolle", label: "Eine wichtige Rolle spielt auch, dass…", placeholder: "die Verantwortung bei Eltern und Schulen liegt" },
      { id: "meinung_aspekt", label: "Ein weiterer Aspekt ist…", placeholder: "die technischen Lösungen wie Zeitlimits" },
    ],
  },
  {
    emoji: "🔹",
    title: "SCHLUSS",
    fields: [
      { id: "schluss_position", label: "Der Autor vertritt die Position, dass…", placeholder: "ein reflektierter Umgang mit sozialen Medien möglich ist" },
      { id: "schluss_meinung", label: "Abschließend bin ich der Meinung, dass…", placeholder: "Medienkompetenz zur Pflichtbildung gehören sollte" },
    ],
  },
];

type FeedbackSection = {
  icon: string;
  title: string;
  content: string;
};

function parseFeedback(text: string): FeedbackSection[] {
  const sections: FeedbackSection[] = [];
  const patterns = [
    { icon: "✅", title: "Was gut ist" },
    { icon: "⚠️", title: "Grammatikfehler" },
    { icon: "📝", title: "Stilverbesserungen" },
    { icon: "❌", title: "Inhaltliche Probleme" },
    { icon: "🎯", title: "Gesamtbewertung" },
  ];

  for (let i = 0; i < patterns.length; i++) {
    const { icon, title } = patterns[i];
    const nextIcon = patterns[i + 1]?.icon;
    const start = text.indexOf(icon);
    if (start === -1) continue;
    const end = nextIcon ? text.indexOf(nextIcon, start + 1) : text.length;
    const content = text.slice(start + icon.length, end === -1 ? text.length : end).trim();
    sections.push({ icon, title, content: content.replace(/^[A-Z\s]+\n/, "").trim() });
  }

  if (sections.length === 0) {
    sections.push({ icon: "📄", title: "Feedback", content: text });
  }

  return sections;
}

export default function SchreibenPage() {
  const [sourceText, setSourceText] = useState("");
  const [fields, setFields] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<FeedbackSection[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

  const setField = (id: string, value: string) => {
    setFields((prev) => ({ ...prev, [id]: value }));
  };

  const assembleEssay = () => {
    const f = fields;
    return `🔹 EINLEITUNG
Der vorliegende Text „${f.titel || "___"}" von ${f.autor || "___"}, erschienen am ${f.datum || "___"} in/auf ${f.quelle || "___"}, beschäftigt sich mit dem Thema ${f.thema || "___"}. Im Mittelpunkt des Textes steht die Frage, inwiefern ${f.frage || "___"}. Der Autor setzt sich dabei ausführlich mit verschiedenen Aspekten dieses Problems auseinander und beleuchtet sowohl Ursachen als auch mögliche Folgen. Dabei wird deutlich, dass er eine klare Position vertritt. Seine zentrale These lautet, dass ${f.these || "___"}. Dieses Thema ist besonders aktuell und gesellschaftlich relevant, da es viele Menschen betrifft und weitreichende Auswirkungen auf die Zukunft haben kann.

🔹 HAUPTTEIL

1️⃣ Kurze Inhaltsangabe (neutral!)
Zu Beginn führt der Autor in das Thema ein, indem er ${f.beginn || "___"}. Anschließend beschreibt er genauer, dass ${f.anschliessend || "___"}. Im weiteren Verlauf des Textes geht er auf verschiedene Ursachen und Hintergründe ein. Danach erläutert er mögliche Auswirkungen oder Konsequenzen der beschriebenen Entwicklung. Abschließend fasst er seine Gedanken zusammen und betont noch einmal, dass ${f.abschluss_inhalt || "___"}.

2️⃣ Zentrales Argument
Ein zentrales Argument des Autors besteht darin, dass ${f.arg1 || "___"}. Er macht deutlich, dass dieses Problem nicht unterschätzt werden darf. Zur Begründung führt er an, dass ${f.arg1_begruendung || "___"}. Besonders deutlich wird seine Argumentation an der Stelle, an der er ${f.arg1_beispiel || "___"} erwähnt. Durch diese Beispiele oder Zahlen verleiht er seiner Aussage Nachdruck. Dadurch wirkt seine Argumentation nachvollziehbar und gut begründet.

3️⃣ Weiteres Argument
Ein weiteres wichtiges Argument des Autors ist, dass ${f.arg2 || "___"}. Er erklärt ausführlich, dass ${f.arg2_erklaerung || "___"}. Zudem verdeutlicht er seine Position, indem er auf ${f.arg2_hinweis || "___"} hinweist. Diese Ausführungen zeigen, dass das Problem mehrere Dimensionen besitzt. Der Autor macht somit klar, dass es sich nicht um einen Einzelfall handelt, sondern um eine umfassendere gesellschaftliche Entwicklung.

4️⃣ Drittes Argument
Darüber hinaus argumentiert der Autor, dass ${f.arg3 || "___"}. Er geht dabei besonders auf ${f.arg3_aspekt || "___"} ein. Seine Begründung stützt er auf ${f.arg3_begruendung || "___"}, wodurch seine Aussage zusätzlich an Glaubwürdigkeit gewinnt. Insgesamt entsteht der Eindruck, dass der Autor seine Argumente sorgfältig auswählt und logisch miteinander verknüpft.

5️⃣ Eigene Stellungnahme
Meiner Meinung nach sind die Argumente des Autors größtenteils überzeugend. Besonders nachvollziehbar finde ich, dass ${f.meinung_pos || "___"}, da ${f.meinung_warum || "___"}. Ich stimme ihm zu, weil ${f.meinung_zustimmung || "___"}. Dennoch sollte man auch bedenken, dass ${f.meinung_bedenken || "___"}. Meiner Ansicht nach spielt außerdem eine wichtige Rolle, dass ${f.meinung_rolle || "___"}. Ein weiterer Aspekt, der berücksichtigt werden sollte, ist ${f.meinung_aspekt || "___"}. Es ist wichtig, verschiedene Perspektiven einzubeziehen, um das Thema umfassend beurteilen zu können.

🔹 SCHLUSS
Zusammenfassend lässt sich festhalten, dass der Text ein aktuelles und bedeutendes Thema behandelt. Der Autor vertritt die klare Position, dass ${f.schluss_position || "___"}. Seine Argumentation wird durch passende Beispiele und Belege unterstützt und ist daher weitgehend überzeugend. Insgesamt zeigt der Text, wie komplex das dargestellte Problem ist. Abschließend bin ich der Meinung, dass ${f.schluss_meinung || "___"}. Daher sollte diesem Thema auch in Zukunft besondere Aufmerksamkeit geschenkt werden.`;
  };

  const getFeedback = async () => {
    const { apiKey } = settings.get();
    if (!apiKey) {
      setError("Kein API-Schlüssel. Bitte zuerst in den Einstellungen eingeben.");
      return;
    }

    setError("");
    setLoading(true);
    setFeedback([]);

    try {
      const essay = assembleEssay();
      const userInput = `Bitte gib detailliertes Feedback zu dieser Stellungnahme eines B2-Lernenden.\n\nAUSGANGSTEXT:\n${sourceText || "(kein Ausgangstext angegeben)"}\n\n---\nSTELLUNGNAHME DES LERNENDEN:\n${essay}`;

      const response = await callClaude(apiKey, SYSTEM_PROMPT_FEEDBACK, userInput);
      setFeedback(parseFeedback(response));
      stats.recordActivity();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Fehler beim Abrufen des Feedbacks");
    } finally {
      setLoading(false);
    }
  };

  const toggleSection = (title: string) => {
    setOpenSections((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/textanalyse"><ArrowLeft className="h-5 w-5" /></Link>
        </Button>
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">Selbst schreiben + Feedback</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Fülle die Vorlage aus und erhalte KI-Feedback
          </p>
        </div>
      </div>

      {/* Source text */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Ausgangstext (optional, für besseres Feedback)</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            value={sourceText}
            onChange={(e) => setSourceText(e.target.value)}
            placeholder="Füge hier den Sachtext ein, über den du schreibst. Dies hilft Claude, dein Feedback genauer zu gestalten."
            className="min-h-[100px]"
          />
        </CardContent>
      </Card>

      {/* Template sections */}
      <div className="space-y-4">
        {TEMPLATE_SECTIONS.map((section) => (
          <Card key={section.title} className="overflow-hidden">
            <CardHeader className="pb-3 bg-gray-50 dark:bg-gray-800/50">
              <CardTitle className="text-base flex items-center gap-2">
                <span>{section.emoji}</span>
                <span>{section.title}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              {section.fields.map((field) => (
                <div key={field.id}>
                  <label className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1 block">
                    {field.label}
                  </label>
                  <Textarea
                    value={fields[field.id] || ""}
                    onChange={(e) => setField(field.id, e.target.value)}
                    placeholder={field.placeholder}
                    className="min-h-[60px] text-sm"
                  />
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      {error && (
        <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800">
          <AlertCircle className="h-4 w-4 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
            {error.includes("API-Schlüssel") && (
              <Link href="/einstellungen" className="text-xs text-blue-600 underline mt-1 block">
                → Zu den Einstellungen
              </Link>
            )}
          </div>
        </div>
      )}

      <Button onClick={getFeedback} disabled={loading} className="w-full" size="lg">
        {loading ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
            Feedback wird erstellt…
          </>
        ) : (
          <>
            <MessageSquare className="h-4 w-4 mr-2" />
            Feedback erhalten
          </>
        )}
      </Button>

      {/* Feedback display */}
      {feedback.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Dein Feedback</h2>
          {feedback.map((section) => (
            <Card key={section.title} className="overflow-hidden">
              <button
                className="w-full text-left"
                onClick={() => toggleSection(section.title)}
              >
                <CardHeader className="pb-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base flex items-center gap-2">
                      <span>{section.icon}</span>
                      <span>{section.title}</span>
                    </CardTitle>
                    {openSections[section.title] ? (
                      <ChevronUp className="h-4 w-4 text-gray-500" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-gray-500" />
                    )}
                  </div>
                </CardHeader>
              </button>
              {(openSections[section.title] ?? true) && (
                <CardContent>
                  <div className="prose-reading whitespace-pre-wrap text-sm leading-relaxed">
                    {section.content}
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
