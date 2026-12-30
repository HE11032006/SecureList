import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { CategoryId, Checklist, Lang } from "../types";
import { strings } from "./strings";
import { categoryLabels } from "./categoryLabels";
import { getAllChecklists, getChecklistsByCategory, getChecklist, getRelatedChecklists } from "../data";

const STORAGE_KEY = "securelist-lang";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
  categoryLabel: (id: CategoryId) => { name: string; tagline: string };
  allChecklists: Checklist[];
  checklistsByCategory: Record<string, Checklist[]>;
  getChecklist: (category: string, slug: string) => Checklist | undefined;
  getRelatedChecklists: (checklist: Checklist) => Checklist[];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLang(): Lang {
  if (typeof window === "undefined") return "en";
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === "fr" || saved === "en" ? saved : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === "fr"
        ? "SecureList : Ne laissez aucun détail juridique au hasard"
        : "SecureList: Leave no legal detail to chance";
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        "content",
        lang === "fr"
          ? "Checklists interactives de cybersécurité et conformité RGPD pour audits avant mise en production."
          : "Interactive cybersecurity and GDPR compliance checklists to audit before shipping to production.",
      );
    }
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, next);
    }
  };

  const value = useMemo<LanguageContextValue>(() => {
    const allChecklists = getAllChecklists(lang);
    const checklistsByCategory = getChecklistsByCategory(lang);
    return {
      lang,
      setLang,
      t: (key: string) => strings[lang][key] ?? strings.en[key] ?? key,
      categoryLabel: (id: CategoryId) => categoryLabels[lang][id] ?? categoryLabels.en[id],
      allChecklists,
      checklistsByCategory,
      getChecklist: (category: string, slug: string) => getChecklist(lang, category, slug),
      getRelatedChecklists: (checklist: Checklist) => getRelatedChecklists(lang, checklist),
    };
  }, [lang]);

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
