"use client";

import Link from "next/link";
import { Wand2, PenLine, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { stellungnahmen } from "@/lib/storage";
import { useEffect, useState } from "react";
import type { Stellungnahme } from "@/lib/storage";

export default function TextanalysePage() {
  const [saved, setSaved] = useState<Stellungnahme[]>([]);

  useEffect(() => {
    setSaved(stellungnahmen.getAll());
  }, []);

  const handleDelete = (id: string) => {
    stellungnahmen.delete(id);
    setSaved(stellungnahmen.getAll());
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Textanalyse-Trainer</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Schreibe Stellungnahmen und Texterörterungen auf B2-Niveau
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Card className="border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/50 hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900">
                <Wand2 className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <CardTitle className="text-base">Vorlage ausfüllen</CardTitle>
                <CardDescription>KI generiert die Stellungnahme für dich</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Füge einen Sachtext ein und lass Claude die Vorlage automatisch ausfüllen.
              Ideal zum Verstehen der Struktur.
            </p>
            <Button asChild className="w-full">
              <Link href="/textanalyse/vorlage">
                <Wand2 className="h-4 w-4 mr-2" />
                KI-Assistent öffnen
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="border-purple-200 dark:border-purple-800 bg-purple-50/50 dark:bg-purple-950/50 hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900">
                <PenLine className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <CardTitle className="text-base">Selbst schreiben + Feedback</CardTitle>
                <CardDescription>Schreibe selbst und erhalte KI-Feedback</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Fülle die Vorlage selbst aus und erhalte detailliertes Feedback zu Grammatik,
              Stil und Inhalt mit einer Schulnote.
            </p>
            <Button asChild variant="secondary" className="w-full">
              <Link href="/textanalyse/schreiben">
                <PenLine className="h-4 w-4 mr-2" />
                Selbst schreiben
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Saved essays */}
      {saved.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Gespeicherte Stellungnahmen ({saved.length})
          </h2>
          <div className="space-y-3">
            {saved.map((essay) => (
              <Card key={essay.id} className="hover:shadow-sm transition-shadow">
                <CardContent className="pt-4 pb-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 dark:text-gray-100 truncate">
                        {essay.titel}
                      </p>
                      <div className="flex items-center gap-3 mt-1">
                        <p className="text-xs text-gray-500 dark:text-gray-400">{essay.datum}</p>
                        <span className="text-xs text-gray-400">·</span>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {essay.wordCount} Wörter
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(essay.id)}
                      className="text-xs text-red-500 hover:text-red-700 flex-shrink-0"
                    >
                      Löschen
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
