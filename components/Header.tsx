"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export function Header() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("settings");
    if (stored) {
      try {
        const s = JSON.parse(stored);
        if (s.darkMode) {
          setDark(true);
          document.documentElement.classList.add("dark");
        }
      } catch {}
    }
  }, []);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    // Persist
    try {
      const stored = localStorage.getItem("settings");
      const s = stored ? JSON.parse(stored) : {};
      s.darkMode = next;
      localStorage.setItem("settings", JSON.stringify(s));
    } catch {}
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center justify-between md:justify-end">
      <span className="md:hidden text-base font-bold text-blue-700 dark:text-blue-400">🇩🇪 DeutschB2</span>
      <Button variant="ghost" size="icon" onClick={toggleDark} aria-label="Dark mode umschalten">
        {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </Button>
    </header>
  );
}
