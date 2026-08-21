import { useState } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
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

function AppContent() {
  const { route } = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const { allChecklists, checklistsByCategory, categoryLabel } = useLanguage();

  const renderContent = () => {
    const { segments } = route;

    // Route: / (Home)
    if (segments.length === 0) {
      return <HomePage />;
    }

    // Route: /browse
    if (segments[0] === "browse") {
      return (
        <BrowsePage
          searchQuery={searchQuery}
          onSearch={setSearchQuery}
        />
      );
    }

    // Route: /privacy or /privacy-policy
    if (segments[0] === "privacy" || segments[0] === "privacy-policy") {
      return <PrivacyPage />;
    }

    // Route: /terms or /terms-of-service
    if (segments[0] === "terms" || segments[0] === "terms-of-service") {
      return <TermsPage />;
    }

    // Route: /:category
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

    // Route: /:category/:slug
    if (segments.length === 2) {
      const [category, slug] = segments;
      const checklist = allChecklists.find(
        (cl) => cl.category === category && cl.slug === slug
      );
      if (checklist) {
        return <ChecklistDetail checklist={checklist} />;
      }
      return <NotFoundPage />;
    }

    // Default fallback
    return <NotFoundPage />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f4] text-[#241d18] selection:bg-[#241d18] selection:text-[#fdfcf9]">
      <Header searchQuery={searchQuery} onSearch={setSearchQuery} />
      <main className="flex-grow">{renderContent()}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
