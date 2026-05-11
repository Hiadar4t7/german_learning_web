"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, CheckCircle2, XCircle, ChevronDown, ChevronUp, RotateCcw } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { exercises, stats } from "@/lib/storage";
import { READING_TEXTS, type ReadingText, type Question } from "@/lib/exercises-seed";

type QuestionState = {
  selected: string;
  submitted: boolean;
  correct: boolean;
};

function ReadingQuestionCard({
  question,
  qIndex,
  state,
  onChange,
  onSubmit,
}: {
  question: Question;
  qIndex: number;
  state?: QuestionState;
  onChange: (answer: string) => void;
  onSubmit: () => void;
}) {
  const [showExplanation, setShowExplanation] = useState(false);

  return (
    <Card className={`${state?.submitted
      ? state.correct ? "border-green-300 dark:border-green-700" : "border-red-300 dark:border-red-700"
      : ""}`}>
      <CardContent className="pt-4 pb-4 space-y-3">
        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
          <span className="text-gray-400 mr-2">{qIndex + 1}.</span>
          {question.question}
        </p>

        {question.type === "multiple-choice" && question.options && (
          <div className="space-y-2">
            {question.options.map((opt) => (
              <label
                key={opt}
                className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                  state?.submitted
                    ? opt === question.answer
                      ? "border-green-400 bg-green-50 dark:bg-green-950"
                      : opt === state.selected
                        ? "border-red-400 bg-red-50 dark:bg-red-950"
                        : "border-gray-200 dark:border-gray-700"
                    : state?.selected === opt
                      ? "border-blue-400 bg-blue-50 dark:bg-blue-950"
                      : "border-gray-200 dark:border-gray-700 hover:border-blue-300"
                }`}
              >
                <input
                  type="radio"
                  name={question.id}
                  value={opt}
                  checked={state?.selected === opt}
                  onChange={() => !state?.submitted && onChange(opt)}
                  disabled={state?.submitted}
                  className="mt-0.5 text-blue-600 flex-shrink-0"
                />
                <span className="text-sm text-gray-800 dark:text-gray-200 leading-relaxed">{opt}</span>
              </label>
            ))}
          </div>
        )}

        {question.type === "fill-blank" && (
          <div>
            <input
              type="text"
              value={state?.selected || ""}
              onChange={(e) => !state?.submitted && onChange(e.target.value)}
              disabled={state?.submitted}
              placeholder="Deine Antwort…"
              className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-gray-100 ${
                state?.submitted
                  ? state.correct ? "border-green-400 bg-green-50 dark:bg-green-950" : "border-red-400 bg-red-50 dark:bg-red-950"
                  : "border-gray-300 dark:border-gray-600"
              }`}
            />
            {state?.submitted && !state.correct && (
              <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                Richtige Antwort: <span className="font-medium">{question.answer}</span>
              </p>
            )}
          </div>
        )}

        <div className="flex items-center gap-2 flex-wrap">
          {!state?.submitted ? (
            <Button size="sm" onClick={onSubmit} disabled={!state?.selected}>
              Prüfen
            </Button>
          ) : (
            <span className={`text-sm font-medium flex items-center gap-1 ${
              state.correct ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
            }`}>
              {state.correct ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
              {state.correct ? "Richtig!" : "Leider falsch."}
            </span>
          )}
          {state?.submitted && (
            <button
              onClick={() => setShowExplanation(!showExplanation)}
              className="text-xs text-blue-600 dark:text-blue-400 flex items-center gap-1"
            >
              {showExplanation ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
              Textstelle anzeigen
            </button>
          )}
        </div>

        {showExplanation && state?.submitted && (
          <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800">
            <p className="text-xs text-blue-800 dark:text-blue-200">{question.explanation}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function LeseverstehenPage() {
  const [selectedText, setSelectedText] = useState<ReadingText | null>(null);
  const [questionStates, setQuestionStates] = useState<Record<string, QuestionState>>({});
  const [completedTexts, setCompletedTexts] = useState<Set<string>>(new Set());
  const [showFullText, setShowFullText] = useState(true);

  useEffect(() => {
    const all = exercises.getAll();
    const completed = new Set(all.filter((p) => p.completed).map((p) => p.exerciseId));
    setCompletedTexts(completed);
  }, []);

  const handleChange = (questionId: string, answer: string) => {
    setQuestionStates((prev) => ({
      ...prev,
      [questionId]: { ...prev[questionId], selected: answer, submitted: false, correct: false },
    }));
  };

  const handleSubmit = (question: Question) => {
    const state = questionStates[question.id];
    if (!state?.selected) return;

    const userAnswer = state.selected.trim().toLowerCase();
    const correctAnswer = question.answer.trim().toLowerCase();
    const correct = question.type === "multiple-choice"
      ? state.selected === question.answer
      : correctAnswer.split("/").some((a) => userAnswer.includes(a.trim().toLowerCase()));

    setQuestionStates((prev) => ({
      ...prev,
      [question.id]: { ...state, submitted: true, correct },
    }));
  };

  useEffect(() => {
    if (!selectedText) return;
    const allSubmitted = selectedText.questions.every((q) => questionStates[q.id]?.submitted);
    if (!allSubmitted) return;

    const correctCount = selectedText.questions.filter((q) => questionStates[q.id]?.correct).length;
    exercises.save({
      exerciseId: selectedText.id,
      completed: true,
      score: correctCount,
      total: selectedText.questions.length,
      lastAttempt: new Date().toISOString(),
    });
    stats.increment("exercisesCompleted");
    setCompletedTexts((prev) => new Set(Array.from(prev).concat(selectedText.id)));
  }, [questionStates, selectedText]);

  const submittedCount = selectedText
    ? selectedText.questions.filter((q) => questionStates[q.id]?.submitted).length
    : 0;
  const correctCount = selectedText
    ? selectedText.questions.filter((q) => questionStates[q.id]?.correct).length
    : 0;

  if (selectedText) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => setSelectedText(null)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">{selectedText.title}</h1>
              {completedTexts.has(selectedText.id) && <Badge variant="success">Abgeschlossen</Badge>}
            </div>
            <p className="text-sm text-gray-500">{selectedText.topic}</p>
          </div>
        </div>

        {/* Reading text */}
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Lesetext (~{selectedText.text.split(/\s+/).length} Wörter)</CardTitle>
              <button
                onClick={() => setShowFullText(!showFullText)}
                className="text-xs text-blue-600 dark:text-blue-400 flex items-center gap-1"
              >
                {showFullText ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                {showFullText ? "Einklappen" : "Ausklappen"}
              </button>
            </div>
          </CardHeader>
          {showFullText && (
            <CardContent>
              <div className="prose-reading text-sm leading-relaxed whitespace-pre-line bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4">
                {selectedText.text}
              </div>
            </CardContent>
          )}
        </Card>

        {/* Progress */}
        <div className="flex items-center gap-4">
          <Progress value={(submittedCount / selectedText.questions.length) * 100} className="flex-1" />
          <span className="text-sm text-gray-500 flex-shrink-0">{submittedCount} / {selectedText.questions.length}</span>
          {submittedCount === selectedText.questions.length && (
            <Badge variant={correctCount >= 3 ? "success" : "warning"}>
              {correctCount}/{selectedText.questions.length} richtig
            </Badge>
          )}
        </div>

        {/* Questions */}
        <div className="space-y-4">
          {selectedText.questions.map((q, i) => (
            <ReadingQuestionCard
              key={q.id}
              question={q}
              qIndex={i}
              state={questionStates[q.id]}
              onChange={(ans) => handleChange(q.id, ans)}
              onSubmit={() => handleSubmit(q)}
            />
          ))}
        </div>

        <Button variant="outline" onClick={() => setQuestionStates({})} className="w-full">
          <RotateCcw className="h-4 w-4 mr-2" />
          Nochmals versuchen
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/uebungen"><ArrowLeft className="h-5 w-5" /></Link>
        </Button>
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">Leseverstehen</h1>
          <p className="text-sm text-gray-500">
            {completedTexts.size} / {READING_TEXTS.length} Texte abgeschlossen
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {READING_TEXTS.map((rt) => (
          <Card
            key={rt.id}
            className="hover:shadow-sm transition-shadow cursor-pointer"
            onClick={() => { setSelectedText(rt); setQuestionStates({}); setShowFullText(true); }}
          >
            <CardContent className="pt-4 pb-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{rt.title}</p>
                    {completedTexts.has(rt.id) && (
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{rt.topic}</Badge>
                    <span className="text-xs text-gray-500">{rt.questions.length} Fragen</span>
                    <span className="text-xs text-gray-500">~{rt.text.split(/\s+/).length} Wörter</span>
                  </div>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-400 flex-shrink-0 -rotate-90" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
