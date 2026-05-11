"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, CheckCircle2, XCircle, ChevronDown, ChevronUp, RotateCcw } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { exercises, stats } from "@/lib/storage";
import { GRAMMAR_EXERCISES, type Exercise, type Question } from "@/lib/exercises-seed";

type QuestionState = {
  selected: string;
  submitted: boolean;
  correct: boolean;
};

function QuestionCard({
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
    <Card className={`transition-all ${state?.submitted
      ? state.correct
        ? "border-green-300 dark:border-green-700"
        : "border-red-300 dark:border-red-700"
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
                className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                  state?.submitted
                    ? opt === question.answer
                      ? "border-green-400 bg-green-50 dark:bg-green-950 dark:border-green-600"
                      : opt === state.selected
                        ? "border-red-400 bg-red-50 dark:bg-red-950 dark:border-red-600"
                        : "border-gray-200 dark:border-gray-700"
                    : state?.selected === opt
                      ? "border-blue-400 bg-blue-50 dark:bg-blue-950 dark:border-blue-600"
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
                  className="text-blue-600"
                />
                <span className="text-sm text-gray-800 dark:text-gray-200">{opt}</span>
                {state?.submitted && opt === question.answer && (
                  <CheckCircle2 className="h-4 w-4 text-green-500 ml-auto" />
                )}
                {state?.submitted && opt === state.selected && opt !== question.answer && (
                  <XCircle className="h-4 w-4 text-red-500 ml-auto" />
                )}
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
                  ? state.correct
                    ? "border-green-400 bg-green-50 dark:bg-green-950"
                    : "border-red-400 bg-red-50 dark:bg-red-950"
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
            <Button
              size="sm"
              onClick={onSubmit}
              disabled={!state?.selected}
            >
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
              Erklärung {showExplanation ? "verbergen" : "anzeigen"}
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

export default function GrammatikPage() {
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [questionStates, setQuestionStates] = useState<Record<string, QuestionState>>({});
  const [completedExercises, setCompletedExercises] = useState<Set<string>>(new Set());

  useEffect(() => {
    const all = exercises.getAll();
    const completed = new Set(all.filter((p) => p.completed).map((p) => p.exerciseId));
    setCompletedExercises(completed);
  }, []);

  const openExercise = (ex: Exercise) => {
    setSelectedExercise(ex);
    setQuestionStates({});
  };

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
      : userAnswer === correctAnswer || correctAnswer.includes(userAnswer);

    setQuestionStates((prev) => ({
      ...prev,
      [question.id]: { ...state, submitted: true, correct },
    }));
  };

  const checkCompletion = () => {
    if (!selectedExercise) return;
    const allSubmitted = selectedExercise.questions.every(
      (q) => questionStates[q.id]?.submitted
    );
    if (!allSubmitted) return;

    const correctCount = selectedExercise.questions.filter(
      (q) => questionStates[q.id]?.correct
    ).length;

    exercises.save({
      exerciseId: selectedExercise.id,
      completed: true,
      score: correctCount,
      total: selectedExercise.questions.length,
      lastAttempt: new Date().toISOString(),
    });
    stats.increment("exercisesCompleted");
    setCompletedExercises((prev) => new Set(Array.from(prev).concat(selectedExercise.id)));
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { checkCompletion(); }, [questionStates]);

  const submittedCount = selectedExercise
    ? selectedExercise.questions.filter((q) => questionStates[q.id]?.submitted).length
    : 0;
  const correctCount = selectedExercise
    ? selectedExercise.questions.filter((q) => questionStates[q.id]?.correct).length
    : 0;

  if (selectedExercise) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => setSelectedExercise(null)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">{selectedExercise.title}</h1>
              {completedExercises.has(selectedExercise.id) && (
                <Badge variant="success">Abgeschlossen</Badge>
              )}
            </div>
            <p className="text-sm text-gray-500">{selectedExercise.topic}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Progress value={(submittedCount / selectedExercise.questions.length) * 100} className="flex-1" />
          <span className="text-sm text-gray-500 flex-shrink-0">
            {submittedCount} / {selectedExercise.questions.length}
          </span>
          {submittedCount === selectedExercise.questions.length && (
            <Badge variant={correctCount >= selectedExercise.questions.length * 0.7 ? "success" : "warning"}>
              {correctCount}/{selectedExercise.questions.length} richtig
            </Badge>
          )}
        </div>

        <div className="space-y-4">
          {selectedExercise.questions.map((q, i) => (
            <QuestionCard
              key={q.id}
              question={q}
              qIndex={i}
              state={questionStates[q.id]}
              onChange={(ans) => handleChange(q.id, ans)}
              onSubmit={() => handleSubmit(q)}
            />
          ))}
        </div>

        <Button
          variant="outline"
          onClick={() => setQuestionStates({})}
          className="w-full"
        >
          <RotateCcw className="h-4 w-4 mr-2" />
          Übung wiederholen
        </Button>
      </div>
    );
  }

  const TOPICS = Array.from(new Set(GRAMMAR_EXERCISES.map((e) => e.topic)));

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/uebungen"><ArrowLeft className="h-5 w-5" /></Link>
        </Button>
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">Grammatik B2</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {completedExercises.size} / {GRAMMAR_EXERCISES.length} Einheiten abgeschlossen
          </p>
        </div>
      </div>

      {TOPICS.map((topic) => {
        const topicExercises = GRAMMAR_EXERCISES.filter((e) => e.topic === topic);
        return (
          <div key={topic}>
            <h2 className="text-base font-semibold text-gray-800 dark:text-gray-200 mb-3">{topic}</h2>
            <div className="space-y-2">
              {topicExercises.map((ex) => (
                <Card
                  key={ex.id}
                  className="hover:shadow-sm transition-shadow cursor-pointer"
                  onClick={() => openExercise(ex)}
                >
                  <CardContent className="pt-3 pb-3">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{ex.title}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{ex.questions.length} Aufgaben</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {completedExercises.has(ex.id) && (
                          <CheckCircle2 className="h-5 w-5 text-green-500" />
                        )}
                        <ChevronDown className="h-4 w-4 text-gray-400 -rotate-90" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
