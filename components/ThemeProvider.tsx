"use client";

import { createContext, useCallback, useContext, useSyncExternalStore } from "react";
import type { ReactNode } from "react";

type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const STORAGE_KEY = "printive-theme";
const listeners = new Set<() => void>();
let clientTheme: Theme = "light";

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getSnapshot(): Theme {
  return clientTheme;
}

function getServerSnapshot(): Theme {
  return "light";
}

function applyTheme(theme: Theme) {
  clientTheme = theme;
  if (typeof document !== "undefined") document.documentElement.dataset.theme = theme;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  // The inline script sets data-theme before paint. Adopt it only after hydration
  // so server and first client render agree, then refresh the subscribers.
  if (typeof document !== "undefined") {
    const initial: Theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    if (initial !== clientTheme) applyTheme(initial);
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    applyTheme(event.newValue === "dark" ? "dark" : "light");
  };

  if (typeof window !== "undefined") window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") window.removeEventListener("storage", handleStorage);
  };
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleTheme = useCallback(() => {
    const next: Theme = clientTheme === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be disabled; the theme still applies for this visit.
    }
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <script
        dangerouslySetInnerHTML={{
          __html: `try{var t=localStorage.getItem(${JSON.stringify(STORAGE_KEY)});document.documentElement.dataset.theme=t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)?"dark":"light"}catch(e){}`,
        }}
      />
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside ThemeProvider");
  return context;
}
