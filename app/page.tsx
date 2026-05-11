"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FileText, BookOpen, PenLine, Settings, Flame, Trophy, CheckCircle2, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { stats, vocab, exercises, stellungnahmen } from "@/lib/storage";
import type { UserStats } from "@/lib/storage";
import { createSeedCards } from "@/lib/vocab-seed";

const QUOTES = [
  `„Wer eine Sprache lernt, gewinnt eine neue Seele." – Tschechisches Sprichwort`,
  `„Sprache ist das Haus des Seins." – Martin Heidegger`,
  `„Jede Sprache ist eine Welt." – Walter Benjamin`,
  `„Eine andere Sprache zu lernen heißt, eine andere Weltsicht zu gewinnen." – Federico Fellini`,
  `„Die Grenzen meiner Sprache sind die Grenzen meiner Welt." – Ludwig Wittgenstein`,
  `„Bildung ist das, was übrig bleibt, wenn man alles Gelernte vergessen hat." – B. F. Skinner`,
  `„Der Weg ist das Ziel." – Konfuzius`,
  `„Übung macht den Meister." – Deutsches Sprichwort`,
  `„Ohne Fleiß kein Preis." – Deutsches Sprichwort`,
  `„Man lernt nie aus." – Deutsches Sprichwort`,
];

const modules = [
  {
    href: "/textanalyse",
    icon: FileText,
    title: "Textanalyse-Trainer",
    description: "Stellungnahme & Texterörterung schreiben und Feedback erhalten",
    color: "bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    href: "/vokabeln",
    icon: BookOpen,
    title: "Vokabeltrainer",
    description: "150 B2-Redemittel mit intelligentem Lernkarteisystem (SRS)",
    color: "bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-800",
    iconColor: "text-purple-600 dark:text-purple-400",
  },
  {
    href: "/uebungen",
    icon: PenLine,
    title: "Übungsaufgaben",
    description: "Grammatik B2 und Leseverstehen mit Lösungen",
    color: "bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800",
    iconColor: "text-green-600 dark:text-green-400",
  },
  {
    href: "/einstellungen",
    icon: Settings,
    title: "Einstellungen",
    description: "API-Schlüssel, Präferenzen und Datenverwaltung",
    color: "bg-orange-50 dark:bg-orange-950 border-orange-200 dark:border-orange-800",
    iconColor: "text-orange-600 dark:text-orange-400",
  },
];

export default function Dashboard() {
  const [userStats, setUserStats] = useState<UserStats | null>(null);
  const [dueCards, setDueCards] = useState(0);
  const [essayCount, setEssayCount] = useState(0);
  const [quote, setQuote] = useState("");
  const [exercisesDone, setExercisesDone] = useState(0);

  useEffect(() => {
    // Seed vocab cards on first visit
    const existing = vocab.getAll();
    if (existing.length === 0) {
      const seeds = createSeedCards();
      vocab.save(seeds);
    }

    stats.recordActivity();
    const s = stats.get();
    setUserStats(s);

    const due = vocab.getDueToday();
    setDueCards(due.length);

    const essays = stellungnahmen.getAll();
    setEssayCount(essays.length);

    const allProgress = exercises.getAll();
    setExercisesDone(allProgress.filter((p) => p.completed).length);

    setQuote(QUOTES[new Date().getDay() % QUOTES.length]);
  }, []);

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100">
          Hallo Ali! 👋
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Bereit für die heutige Lerneinheit? Dein B2-Ziel wartet!
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-4 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900">
                <Flame className="h-5 w-5 text-orange-600 dark:text-orange-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {userStats?.streak ?? 0}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Tage-Serie</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900">
                <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{essayCount}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Aufsätze</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900">
                <Trophy className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {userStats?.vocabMastered ?? 0}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Vokabeln</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900">
                <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{exercisesDone}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Übungen</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Today's tasks */}
      {dueCards > 0 && (
        <Card className="border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950">
          <CardContent className="pt-4 pb-4">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-gray-100">
                    Heute fällig: <span className="text-blue-600 dark:text-blue-400">{dueCards} Vokabelkarten</span>
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Halte deine Serie am Laufen!
                  </p>
                </div>
              </div>
              <Button asChild size="sm">
                <Link href="/vokabeln">Jetzt lernen</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Module cards */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Module</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {modules.map(({ href, icon: Icon, title, description, color, iconColor }) => (
            <Link key={href} href={href}>
              <Card className={`border ${color} hover:shadow-md transition-shadow cursor-pointer h-full`}>
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-white/60 dark:bg-black/20`}>
                      <Icon className={`h-6 w-6 ${iconColor}`} />
                    </div>
                    <CardTitle className="text-base">{title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Motivational quote */}
      <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 border-blue-200 dark:border-blue-800">
        <CardContent className="pt-6">
          <p className="text-sm italic text-gray-700 dark:text-gray-300 text-center leading-relaxed">
            {quote}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
