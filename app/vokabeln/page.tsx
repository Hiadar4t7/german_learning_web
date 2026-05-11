"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, RotateCcw, BookOpen, Trophy, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { vocab, stats, nextReviewDate } from "@/lib/storage";
import type { VocabCard } from "@/lib/storage";

const CATEGORIES = ["Alle", "Einleitung", "Inhaltsangabe", "Argumentation", "Eigene Meinung", "Schluss", "Allgemeine B2-Wörter"];

type View = "overview" | "study" | "add" | "manage";
type Grade = "known" | "half" | "unknown";

function FlashCard({
  card,
  onGrade,
  showEnglish,
}: {
  card: VocabCard;
  onGrade: (g: Grade) => void;
  showEnglish: boolean;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="space-y-4">
      <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
        Stufe {card.level} von 5 · {card.category}
      </div>

      <div
        onClick={() => setFlipped(!flipped)}
        className="min-h-[200px] rounded-xl border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 flex items-center justify-center cursor-pointer p-6 text-center transition-all hover:shadow-md select-none"
      >
        {!flipped ? (
          <div>
            <p className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-3">{card.front}</p>
            <p className="text-xs text-gray-400 dark:text-gray-500">Anklicken zum Umdrehen</p>
          </div>
        ) : (
          <div>
            <p className="text-lg text-blue-700 dark:text-blue-300 font-medium">{card.back}</p>
            {showEnglish && card.back !== card.front && (
              <p className="text-xs text-gray-500 mt-2">Rückseite</p>
            )}
          </div>
        )}
      </div>

      {flipped && (
        <div className="grid grid-cols-3 gap-3">
          <Button
            variant="destructive"
            onClick={() => { setFlipped(false); onGrade("unknown"); }}
            className="flex-col h-auto py-3"
          >
            <span className="text-lg">✗</span>
            <span className="text-xs mt-1">Nicht gewusst</span>
          </Button>
          <Button
            variant="outline"
            onClick={() => { setFlipped(false); onGrade("half"); }}
            className="flex-col h-auto py-3 border-yellow-400 text-yellow-700 hover:bg-yellow-50 dark:border-yellow-600 dark:text-yellow-400"
          >
            <span className="text-lg">~</span>
            <span className="text-xs mt-1">Halb</span>
          </Button>
          <Button
            variant="success"
            onClick={() => { setFlipped(false); onGrade("known"); }}
            className="flex-col h-auto py-3"
          >
            <span className="text-lg">✓</span>
            <span className="text-xs mt-1">Wusste ich</span>
          </Button>
        </div>
      )}
    </div>
  );
}

export default function VokabelnPage() {
  const [view, setView] = useState<View>("overview");
  const [allCards, setAllCards] = useState<VocabCard[]>([]);
  const [dueCards, setDueCards] = useState<VocabCard[]>([]);
  const [studyCards, setStudyCards] = useState<VocabCard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionDone, setSessionDone] = useState(0);
  const [filterCategory, setFilterCategory] = useState("Alle");
  const [showEnglish] = useState(true);
  // Add card form
  const [newFront, setNewFront] = useState("");
  const [newBack, setNewBack] = useState("");
  const [newCategory, setNewCategory] = useState("Allgemeine B2-Wörter");

  const loadCards = useCallback(() => {
    const all = vocab.getAll();
    setAllCards(all);
    const due = vocab.getDueToday();
    setDueCards(due);
  }, []);

  useEffect(() => {
    loadCards();
  }, [loadCards]);

  const startStudy = (cards: VocabCard[]) => {
    setStudyCards([...cards].sort(() => Math.random() - 0.5));
    setCurrentIndex(0);
    setSessionDone(0);
    setView("study");
  };

  const handleGrade = (grade: Grade) => {
    const card = studyCards[currentIndex];
    let newLevel = card.level;

    if (grade === "known") {
      newLevel = Math.min(5, card.level + 1);
      if (newLevel === 5) stats.increment("vocabMastered");
    } else if (grade === "half") {
      newLevel = Math.max(1, card.level);
    } else {
      newLevel = 1;
    }

    const updated: VocabCard = {
      ...card,
      level: newLevel,
      nextReview: nextReviewDate(newLevel),
    };
    vocab.upsert(updated);
    stats.recordActivity();

    setSessionDone((p) => p + 1);

    if (currentIndex + 1 >= studyCards.length) {
      loadCards();
      setView("overview");
    } else {
      setCurrentIndex((p) => p + 1);
    }
  };

  const addCard = () => {
    if (!newFront.trim() || !newBack.trim()) return;
    const card: VocabCard = {
      id: `custom-${Date.now()}`,
      front: newFront.trim(),
      back: newBack.trim(),
      category: newCategory,
      level: 1,
      nextReview: new Date().toISOString().split("T")[0],
      createdAt: new Date().toISOString().split("T")[0],
    };
    vocab.upsert(card);
    setNewFront("");
    setNewBack("");
    loadCards();
  };

  const filtered = filterCategory === "Alle"
    ? allCards
    : allCards.filter((c) => c.category === filterCategory);

  const masteredCount = allCards.filter((c) => c.level === 5).length;

  if (view === "study") {
    const current = studyCards[currentIndex];
    return (
      <div className="max-w-lg mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" onClick={() => setView("overview")}>
            <X className="h-4 w-4 mr-2" /> Abbrechen
          </Button>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {currentIndex + 1} / {studyCards.length}
          </div>
        </div>

        <Progress value={((currentIndex) / studyCards.length) * 100} />

        {current && (
          <FlashCard card={current} onGrade={handleGrade} showEnglish={showEnglish} />
        )}

        <p className="text-xs text-center text-gray-500">
          Heute gelernt: {sessionDone} Karten
        </p>
      </div>
    );
  }

  if (view === "add") {
    return (
      <div className="max-w-lg mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => setView("overview")}>
            <X className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">Karte hinzufügen</h1>
        </div>

        <Card>
          <CardContent className="pt-6 space-y-4">
            <div>
              <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">
                Vorderseite (Deutsch)
              </label>
              <textarea
                value={newFront}
                onChange={(e) => setNewFront(e.target.value)}
                placeholder="z. B. Ein zentrales Argument ist…"
                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-100 min-h-[80px]"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">
                Rückseite (Übersetzung / Erklärung)
              </label>
              <textarea
                value={newBack}
                onChange={(e) => setNewBack(e.target.value)}
                placeholder="A central argument is..."
                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-100 min-h-[80px]"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">
                Kategorie
              </label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-100"
              >
                {CATEGORIES.filter((c) => c !== "Alle").map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <Button onClick={addCard} className="w-full" disabled={!newFront.trim() || !newBack.trim()}>
              <Plus className="h-4 w-4 mr-2" />
              Karte hinzufügen
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Overview
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Vokabeltrainer</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            B2-Redemittel mit intelligentem Wiederholungssystem
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setView("add")}>
          <Plus className="h-4 w-4 mr-2" /> Karte hinzufügen
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-4 pb-4 text-center">
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{allCards.length}</p>
            <p className="text-xs text-gray-500 mt-1">Karten gesamt</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 pb-4 text-center">
            <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{dueCards.length}</p>
            <p className="text-xs text-gray-500 mt-1">Heute fällig</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 pb-4 text-center">
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">{masteredCount}</p>
            <p className="text-xs text-gray-500 mt-1">Gelernt (Stufe 5)</p>
          </CardContent>
        </Card>
      </div>

      {/* Study buttons */}
      <div className="grid sm:grid-cols-2 gap-4">
        {dueCards.length > 0 && (
          <Card className="border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-950">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <p className="font-medium text-gray-900 dark:text-gray-100">
                    Heute fällig: {dueCards.length} Karten
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">Halte deine Lernkette am Laufen!</p>
                </div>
                <Button onClick={() => startStudy(dueCards)} size="sm">
                  Jetzt lernen
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
        <Card>
          <CardContent className="pt-4 pb-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <p className="font-medium text-gray-900 dark:text-gray-100">Alle Karten üben</p>
                <p className="text-xs text-gray-500 mt-0.5">Alle {allCards.length} Karten durchgehen</p>
              </div>
              <Button variant="outline" onClick={() => startStudy(allCards)} size="sm">
                <RotateCcw className="h-4 w-4 mr-2" />
                Starten
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category filter */}
      <div>
        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Kategorien</p>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const count = cat === "Alle" ? allCards.length : allCards.filter((c) => c.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  filterCategory === cat
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Card list for filtered category */}
      {filterCategory !== "Alle" && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">{filterCategory}</h2>
            <Button size="sm" variant="outline" onClick={() => startStudy(filtered)}>
              <BookOpen className="h-4 w-4 mr-2" />
              Kategorie üben
            </Button>
          </div>
          <div className="space-y-2">
            {filtered.map((card) => (
              <Card key={card.id} className="hover:shadow-sm transition-shadow">
                <CardContent className="pt-3 pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{card.front}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{card.back}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Badge variant={card.level >= 4 ? "success" : card.level >= 2 ? "warning" : "secondary"}>
                        Stufe {card.level}
                      </Badge>
                      {card.id.startsWith("custom-") && (
                        <button
                          onClick={() => { vocab.delete(card.id); loadCards(); }}
                          className="text-xs text-red-500 hover:text-red-700"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Leitner explanation */}
      <Card className="bg-gray-50 dark:bg-gray-800/50">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <Trophy className="h-4 w-4 text-yellow-500" />
            Lernkarteisystem (Leitner)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-1 text-xs text-gray-600 dark:text-gray-400">
            <p><span className="font-medium">Stufe 1:</span> täglich wiederholen</p>
            <p><span className="font-medium">Stufe 2:</span> alle 3 Tage</p>
            <p><span className="font-medium">Stufe 3:</span> wöchentlich</p>
            <p><span className="font-medium">Stufe 4:</span> alle 2 Wochen</p>
            <p><span className="font-medium">Stufe 5:</span> monatlich (gelernt!)</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
