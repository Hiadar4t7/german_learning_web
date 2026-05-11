export interface Stellungnahme {
  id: string;
  titel: string;
  datum: string;
  inhalt: string;
  wordCount: number;
}

export interface VocabCard {
  id: string;
  front: string;
  back: string;
  category: string;
  level: number; // Leitner box 1–5
  nextReview: string; // ISO date
  createdAt: string;
}

export interface ExerciseProgress {
  exerciseId: string;
  completed: boolean;
  score: number;
  total: number;
  lastAttempt: string;
}

export interface UserSettings {
  apiKey: string;
  showEnglishHints: boolean;
  darkMode: boolean;
}

export interface UserStats {
  streak: number;
  lastActivity: string;
  essaysWritten: number;
  vocabMastered: number;
  exercisesCompleted: number;
}

// Generic get/set helpers
function get<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const item = localStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : fallback;
  } catch {
    return fallback;
  }
}

function set<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

// Stellungnahmen
export const stellungnahmen = {
  getAll: () => get<Stellungnahme[]>("stellungnahmen", []),
  save: (s: Stellungnahme) => {
    const all = stellungnahmen.getAll();
    const idx = all.findIndex((x) => x.id === s.id);
    if (idx >= 0) all[idx] = s;
    else all.unshift(s);
    set("stellungnahmen", all);
  },
  delete: (id: string) => {
    set("stellungnahmen", stellungnahmen.getAll().filter((x) => x.id !== id));
  },
};

// Vocab cards
export const vocab = {
  getAll: () => get<VocabCard[]>("vocab_cards", []),
  save: (cards: VocabCard[]) => set("vocab_cards", cards),
  upsert: (card: VocabCard) => {
    const all = vocab.getAll();
    const idx = all.findIndex((x) => x.id === card.id);
    if (idx >= 0) all[idx] = card;
    else all.push(card);
    set("vocab_cards", all);
  },
  delete: (id: string) => {
    set("vocab_cards", vocab.getAll().filter((x) => x.id !== id));
  },
  getDueToday: () => {
    const today = new Date().toISOString().split("T")[0];
    return vocab.getAll().filter((c) => c.nextReview <= today);
  },
};

// Exercise progress
export const exercises = {
  getAll: () => get<ExerciseProgress[]>("exercise_progress", []),
  save: (progress: ExerciseProgress) => {
    const all = exercises.getAll();
    const idx = all.findIndex((x) => x.exerciseId === progress.exerciseId);
    if (idx >= 0) all[idx] = progress;
    else all.push(progress);
    set("exercise_progress", all);
  },
  getById: (id: string) =>
    exercises.getAll().find((x) => x.exerciseId === id),
};

// Settings
export const settings = {
  get: () =>
    get<UserSettings>("settings", {
      apiKey: "",
      showEnglishHints: false,
      darkMode: false,
    }),
  save: (s: UserSettings) => set("settings", s),
};

// Stats
export const stats = {
  get: () =>
    get<UserStats>("user_stats", {
      streak: 0,
      lastActivity: "",
      essaysWritten: 0,
      vocabMastered: 0,
      exercisesCompleted: 0,
    }),
  save: (s: UserStats) => set("user_stats", s),
  recordActivity: () => {
    const s = stats.get();
    const today = new Date().toISOString().split("T")[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
    if (s.lastActivity === today) return;
    s.streak = s.lastActivity === yesterday ? s.streak + 1 : 1;
    s.lastActivity = today;
    stats.save(s);
  },
  increment: (field: keyof Omit<UserStats, "streak" | "lastActivity">) => {
    const s = stats.get();
    s[field] = (s[field] as number) + 1;
    stats.save(s);
    stats.recordActivity();
  },
};

// Export all data as JSON
export function exportAllData(): string {
  if (typeof window === "undefined") return "{}";
  const data: Record<string, unknown> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key) {
      try {
        data[key] = JSON.parse(localStorage.getItem(key) || "null");
      } catch {
        data[key] = localStorage.getItem(key);
      }
    }
  }
  return JSON.stringify(data, null, 2);
}

// Import data from JSON
export function importAllData(json: string): void {
  if (typeof window === "undefined") return;
  const data = JSON.parse(json) as Record<string, unknown>;
  for (const [key, value] of Object.entries(data)) {
    localStorage.setItem(key, JSON.stringify(value));
  }
}

// Clear all data
export function clearAllData(): void {
  if (typeof window === "undefined") return;
  localStorage.clear();
}

// Next review date based on Leitner level
export function nextReviewDate(level: number): string {
  const days = [0, 1, 3, 7, 14, 30];
  const d = new Date();
  d.setDate(d.getDate() + (days[level] ?? 30));
  return d.toISOString().split("T")[0];
}
