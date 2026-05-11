"use client";

import { useState } from "react";
import { Wand2, Copy, Download, AlertCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { callClaude } from "@/lib/claude";
import { settings, stellungnahmen, stats } from "@/lib/storage";
import { STELLUNGNAHME_TEMPLATE, SYSTEM_PROMPT_GENERATE } from "@/lib/templates";

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export default function VorlagePage() {
  const [sourceText, setSourceText] = useState("");
  const [titel, setTitel] = useState("");
  const [autor, setAutor] = useState("");
  const [datum, setDatum] = useState("");
  const [quelle, setQuelle] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const wordCount = countWords(result);

  const generate = async () => {
    const { apiKey } = settings.get();
    if (!apiKey) {
      setError("Kein API-Schlüssel gespeichert. Bitte zuerst in den Einstellungen eingeben.");
      return;
    }
    if (!sourceText.trim()) {
      setError("Bitte füge einen Sachtext ein.");
      return;
    }

    setError("");
    setLoading(true);
    setResult("");
    setSaved(false);

    try {
      const userInput = `Hier ist die Vorlage, die du genau verwenden sollst:\n\n${STELLUNGNAHME_TEMPLATE}\n\n---\n\nHier sind die Metadaten des Textes:\n- Titel: "${titel || "[unbekannt]"}"\n- Autor: "${autor || "[unbekannt]"}"\n- Datum: "${datum || "[unbekannt]"}"\n- Quelle: "${quelle || "[unbekannt]"}"\n\n---\n\nHier ist der Sachtext:\n\n${sourceText}`;

      const response = await callClaude(apiKey, SYSTEM_PROMPT_GENERATE, userInput);
      setResult(response);

      // Auto-save
      const essay = {
        id: Date.now().toString(),
        titel: titel || "Unbenannte Stellungnahme",
        datum: new Date().toLocaleDateString("de-DE"),
        inhalt: response,
        wordCount: countWords(response),
      };
      stellungnahmen.save(essay);
      stats.increment("essaysWritten");
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unbekannter Fehler");
    } finally {
      setLoading(false);
    }
  };

  const copy = async () => {
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const download = () => {
    const blob = new Blob([result], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Stellungnahme_${titel || "Text"}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/textanalyse"><ArrowLeft className="h-5 w-5" /></Link>
        </Button>
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">Vorlage ausfüllen (KI)</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Claude füllt die Stellungnahme-Vorlage mit deinem Text aus
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Input side */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Textinformationen</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">
                  Titel des Textes
                </label>
                <input
                  type="text"
                  value={titel}
                  onChange={(e) => setTitel(e.target.value)}
                  placeholder={'z. B. „Soziale Medien und Jugendliche“'}
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-100"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">Autor</label>
                  <input
                    type="text"
                    value={autor}
                    onChange={(e) => setAutor(e.target.value)}
                    placeholder="Max Mustermann"
                    className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-100"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">Datum</label>
                  <input
                    type="text"
                    value={datum}
                    onChange={(e) => setDatum(e.target.value)}
                    placeholder="01.01.2025"
                    className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-100"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">Quelle</label>
                <input
                  type="text"
                  value={quelle}
                  onChange={(e) => setQuelle(e.target.value)}
                  placeholder="z. B. Der Spiegel, Zeit Online"
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-100"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Sachtext einfügen</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                placeholder="Füge hier den deutschen Sachtext ein, über den du eine Stellungnahme schreiben möchtest..."
                className="min-h-[250px] font-mono text-sm"
              />
              <p className="text-xs text-gray-500 mt-2">{countWords(sourceText)} Wörter</p>
            </CardContent>
          </Card>

          {error && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800">
              <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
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

          <Button onClick={generate} disabled={loading} className="w-full" size="lg">
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                Stellungnahme wird generiert…
              </>
            ) : (
              <>
                <Wand2 className="h-4 w-4 mr-2" />
                Stellungnahme generieren
              </>
            )}
          </Button>
        </div>

        {/* Output side */}
        <div className="space-y-4">
          {result ? (
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <CardTitle className="text-base">Deine Stellungnahme</CardTitle>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      wordCount >= 500
                        ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                        : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"
                    }`}>
                      {wordCount} Wörter {wordCount >= 500 ? "✓" : "(min. 500)"}
                    </span>
                    {saved && (
                      <span className="text-xs text-green-600 dark:text-green-400">✓ Gespeichert</span>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="prose-reading whitespace-pre-wrap text-sm leading-relaxed max-h-[500px] overflow-y-auto p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
                  {result}
                </div>
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" size="sm" onClick={copy} className="flex-1">
                    <Copy className="h-4 w-4 mr-2" />
                    {copied ? "Kopiert!" : "Kopieren"}
                  </Button>
                  <Button variant="outline" size="sm" onClick={download} className="flex-1">
                    <Download className="h-4 w-4 mr-2" />
                    Als .txt speichern
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-dashed">
              <CardContent className="pt-12 pb-12 text-center">
                <Wand2 className="h-10 w-10 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  Fülle den Text und die Metadaten aus, dann klicke auf &bdquo;Stellungnahme generieren&ldquo;.
                </p>
              </CardContent>
            </Card>
          )}

          {/* Template preview */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base text-gray-600 dark:text-gray-400">Vorlage (Referenz)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xs text-gray-500 dark:text-gray-500 whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto font-mono p-2 bg-gray-50 dark:bg-gray-800 rounded">
                {STELLUNGNAHME_TEMPLATE.substring(0, 400)}…
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
