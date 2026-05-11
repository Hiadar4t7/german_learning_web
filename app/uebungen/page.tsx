"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BookOpen, PenLine, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { exercises } from "@/lib/storage";
import { GRAMMAR_EXERCISES, READING_TEXTS } from "@/lib/exercises-seed";

export default function UebungenPage() {
  const [progress, setProgress] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const all = exercises.getAll();
    const map: Record<string, boolean> = {};
    all.forEach((p) => { map[p.exerciseId] = p.completed; });
    setProgress(map);
  }, []);

  const grammarDone = GRAMMAR_EXERCISES.filter((e) => progress[e.id]).length;
  const readingDone = READING_TEXTS.filter((t) => progress[t.id]).length;
  const totalDone = grammarDone + readingDone;
  const totalAll = GRAMMAR_EXERCISES.length + READING_TEXTS.length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Übungsaufgaben</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Grammatik B2 und Leseverstehen mit Lösungen
        </p>
      </div>

      {/* Overall progress */}
      <Card>
        <CardContent className="pt-4 pb-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Gesamtfortschritt</p>
            <p className="text-sm text-gray-500">{totalDone} / {totalAll} abgeschlossen</p>
          </div>
          <Progress value={(totalDone / totalAll) * 100} />
        </CardContent>
      </Card>

      <div className="grid sm:grid-cols-2 gap-4">
        <Link href="/uebungen/grammatik">
          <Card className="border-green-200 dark:border-green-800 bg-green-50/50 dark:bg-green-950/50 hover:shadow-md transition-shadow cursor-pointer h-full">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900">
                  <PenLine className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <CardTitle className="text-base">Grammatik B2</CardTitle>
                  <CardDescription>{grammarDone} / {GRAMMAR_EXERCISES.length} abgeschlossen</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Progress value={(grammarDone / GRAMMAR_EXERCISES.length) * 100} className="mb-3" />
              <div className="space-y-1">
                {GRAMMAR_EXERCISES.map((ex) => (
                  <div key={ex.id} className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                    {progress[ex.id] ? (
                      <CheckCircle2 className="h-3 w-3 text-green-500 flex-shrink-0" />
                    ) : (
                      <div className="h-3 w-3 rounded-full border border-gray-300 flex-shrink-0" />
                    )}
                    {ex.title}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/uebungen/leseverstehen">
          <Card className="border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/50 hover:shadow-md transition-shadow cursor-pointer h-full">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900">
                  <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <CardTitle className="text-base">Leseverstehen</CardTitle>
                  <CardDescription>{readingDone} / {READING_TEXTS.length} abgeschlossen</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Progress value={(readingDone / READING_TEXTS.length) * 100} className="mb-3" />
              <div className="space-y-1">
                {READING_TEXTS.map((rt) => (
                  <div key={rt.id} className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                    {progress[rt.id] ? (
                      <CheckCircle2 className="h-3 w-3 text-blue-500 flex-shrink-0" />
                    ) : (
                      <div className="h-3 w-3 rounded-full border border-gray-300 flex-shrink-0" />
                    )}
                    {rt.title}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
