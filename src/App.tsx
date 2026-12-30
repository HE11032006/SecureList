import { useCallback, useEffect, useRef, useState } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { SkipLink } from "./components/SkipLink";
import { CommandPalette } from "./components/CommandPalette";
import { useCommandPaletteShortcut } from "./hooks/useCommandPaletteShortcut";
import { HomePage } from "./pages/HomePage";
import { BrowsePage } from "./pages/BrowsePage";
import { CategoryPage } from "./pages/CategoryPage";
import { ChecklistDetail } from "./pages/checklistDetail";
import { PrivacyPage } from "./pages/PrivacyPage";
import { TermsPage } from "./pages/TermsPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { useRouter } from "./router";
import { CATEGORIES } from "./types";
import { LanguageProvider, useLanguage } from "./i18n/LanguageContext";
import { PreferencesProvider } from "./hooks/usePreferences";

function AppContent() {
  const { route } = useRouter();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { lang, allChecklists, checklistsByCategory, categoryLabel } = useLanguage();
  const [langAnimating, setLangAnimating] = useState(false);
  const prevLang = useRef(lang);

  useEffect(() => {
    if (prevLang.current !== lang) {
      prevLang.current = lang;
      setLangAnimating(false);
      const id = requestAnimationFrame(() => setLangAnimating(true));
      const timer = window.setTimeout(() => setLangAnimating(false), 260);
      return () => {
        cancelAnimationFrame(id);
        window.clearTimeout(timer);
      };
    }
  }, [lang]);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  useCommandPaletteShortcut(openPalette);

  const { segments } = route;
  const isCatalogRoute =
    segments[0] === "browse" ||
    (segments.length === 1 && CATEGORIES.some((cat) => cat.id === segments[0]));
  const pageKey = isCatalogRoute ? "catalog" : route.path;

  const renderContent = () => {
    const { segments } = route;

    if (segments.length === 0) {
      return <HomePage />;
    }

    if (segments[0] === "browse") {
      return <BrowsePage />;
    }

    if (segments[0] === "privacy" || segments[0] === "privacy-policy") {
      return <PrivacyPage />;
    }

    if (segments[0] === "terms" || segments[0] === "terms-of-service") {
      return <TermsPage />;
    }

    if (segments.length === 1) {
      const categoryId = segments[0];
      const category = CATEGORIES.find((cat) => cat.id === categoryId);
      if (category) {
        const label = categoryLabel(category.id);
        return (
          <CategoryPage
            category={{ ...category, name: label.name, tagline: label.tagline }}
            checklists={checklistsByCategory[categoryId] ?? []}
          />
        );
      }
      return <NotFoundPage />;
    }

    if (segments.length === 2) {
      const [category, slug] = segments;
      const checklist = allChecklists.find(
        (cl) => cl.category === category && cl.slug === slug,
      );
      if (checklist) {
        return (
          <ChecklistDetail
            key={`${checklist.category}:${checklist.slug}`}
            checklist={checklist}
          />
        );
      }
      return <NotFoundPage />;
    }

    return <NotFoundPage />;
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-fg">
      <SkipLink />
      <Header onOpenSearch={openPalette} />
      <main id="main-content" tabIndex={-1} className="flex-grow outline-none">
        <div key={pageKey} className="animate-page-enter">
          <div className={langAnimating ? "animate-lang-switch" : undefined}>
            {renderContent()}
          </div>
        </div>
      </main>
      <Footer />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PreferencesProvider>
        <AppContent />
      </PreferencesProvider>
    </LanguageProvider>
  );
}
