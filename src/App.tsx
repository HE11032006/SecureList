import { useState } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { BrowsePage } from "./pages/BrowsePage";
import { CategoryPage } from "./pages/CategoryPage";
import { ChecklistDetail } from "./pages/checklistDetail";
import { NotFoundPage } from "./pages/NotFoundPage";
import { useRouter } from "./router";
import { CATEGORIES } from "./types";
import { allChecklists, checklistsByCategory } from "./data";

export default function App() {
  const { route } = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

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

    // Route: /:category
    if (segments.length === 1) {
      const categoryId = segments[0];
      const category = CATEGORIES.find((cat) => cat.id === categoryId);
      if (category) {
        return (
          <CategoryPage
            category={category}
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
    <div className="min-h-screen flex flex-col bg-[#fbfaf6] text-neutral-900 selection:bg-neutral-900 selection:text-white">
      <Header searchQuery={searchQuery} onSearch={setSearchQuery} />
      <main className="flex-grow">{renderContent()}</main>
      <Footer />
    </div>
  );
}
