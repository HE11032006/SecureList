import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

export type TextSize = "normal" | "large" | "xlarge";
export type Contrast = "normal" | "high";
export type Motion = "system" | "reduce";

export interface Preferences {
  textSize: TextSize;
  contrast: Contrast;
  motion: Motion;
  setTextSize: (value: TextSize) => void;
  setContrast: (value: Contrast) => void;
  setMotion: (value: Motion) => void;
  reset: () => void;
}

const STORAGE_KEY = "securelist-preferences";
const DEFAULTS = { textSize: "normal" as TextSize, contrast: "normal" as Contrast, motion: "system" as Motion };

interface StoredPreferences {
  textSize: TextSize;
  contrast: Contrast;
  motion: Motion;
}

function loadPreferences(): StoredPreferences {
  if (typeof window === "undefined") return DEFAULTS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULTS;
    const parsed = JSON.parse(raw) as Partial<StoredPreferences>;
    return {
      textSize: ["normal", "large", "xlarge"].includes(parsed.textSize ?? "")
        ? (parsed.textSize as TextSize)
        : DEFAULTS.textSize,
      contrast: ["normal", "high"].includes(parsed.contrast ?? "")
        ? (parsed.contrast as Contrast)
        : DEFAULTS.contrast,
      motion: ["system", "reduce"].includes(parsed.motion ?? "")
        ? (parsed.motion as Motion)
        : DEFAULTS.motion,
    };
  } catch {
    return DEFAULTS;
  }
}

const PreferencesContext = createContext<Preferences | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<StoredPreferences>(loadPreferences);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.textSize = prefs.textSize;
    root.dataset.contrast = prefs.contrast;
    root.dataset.motion = prefs.motion;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      /* ignore storage errors */
    }
  }, [prefs]);

  const value = useMemo<Preferences>(
    () => ({
      ...prefs,
      setTextSize: (textSize) => setPrefs((p) => ({ ...p, textSize })),
      setContrast: (contrast) => setPrefs((p) => ({ ...p, contrast })),
      setMotion: (motion) => setPrefs((p) => ({ ...p, motion })),
      reset: () => setPrefs(DEFAULTS),
    }),
    [prefs],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences(): Preferences {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error("usePreferences must be used within a PreferencesProvider");
  return ctx;
}
