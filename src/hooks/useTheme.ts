import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

export type Theme = "light" | "dark";

const STORAGE_KEY = "securelist:theme";

type DocumentWithTransition = Document & {
  startViewTransition?: (callback: () => void) => {
    finished: Promise<void>;
  };
};

export function useTheme() {
  const timerRef = useRef<number | null>(null);
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Theme | null;
      if (saved === "light" || saved === "dark") return saved;
    } catch {
      /* ignore */
    }
    return "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    const root = document.documentElement;
    const reduceMotion =
      root.getAttribute("data-motion") === "reduce" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const doc = document as DocumentWithTransition;
    if (!reduceMotion && typeof doc.startViewTransition === "function") {
      doc.startViewTransition(() => {
        root.setAttribute("data-theme", next);
        flushSync(() => {
          setTheme(next);
        });
      });
      return;
    }

    root.classList.add("theme-transition");
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      root.classList.remove("theme-transition");
    }, 400);
    setTheme(next);
  };

  return { theme, setTheme, toggleTheme };
}
