import { useState } from "react";
import { Icon } from "../components/Icon";
import { ChecklistCard } from "../components/ChecklistCard";
import { CATEGORIES } from "../types";
import { useLanguage } from "../i18n/LanguageContext";
import { TAG_DEFINITIONS, getChecklistTags } from "../data/tags";
import { cn } from "../lib/utils";

export function BrowsePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeTag, setActiveTag] = useState<string>("all");
  const { lang, t, categoryLabel, allChecklists, checklistsByCategory } = useLanguage();

  const q = searchQuery.trim().toLowerCase();

  const filtered = allChecklists.filter((cl) => {
    const matchesCat = activeCategory === "all" || cl.category === activeCategory;
    const checklistTags = getChecklistTags(cl.category, cl.slug);
    const matchesTag = activeTag === "all" || checklistTags.some((tag) => tag.id === activeTag);
    const matchesQuery =
      !q ||
      cl.title.toLowerCase().includes(q) ||
      cl.summary.toLowerCase().includes(q) ||
      cl.items.some(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q),
      );
    return matchesCat && matchesTag && matchesQuery;
  });

  const categoryTabs = [
    { id: "all", name: t("all"), count: allChecklists.length },
    ...CATEGORIES.map((c) => ({
      id: c.id,
      name: categoryLabel(c.id).name,
      count: (checklistsByCategory[c.id] ?? []).length,
    })),
  ];

  const currentCategoryObj = CATEGORIES.find((c) => c.id === activeCategory);
  const currentTitle =
    activeCategory === "all"
      ? t("browseAll")
      : (currentCategoryObj ? categoryLabel(currentCategoryObj.id).name : t("browse"));

  return (
    <div className="min-h-[85vh]">
      <div className="page-header-gradient pb-4 pt-8 sm:pt-10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          {/* Category pill bar */}
          <div
            role="group"
            aria-label={t("categories")}
            className="flex flex-wrap items-center gap-2 border-b border-line pb-5"
          >
            {categoryTabs.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm sm:text-base font-semibold transition-colors",
                    isActive
                      ? "border-accent bg-accent text-accent-fg shadow-sm"
                      : "border-line-strong bg-surface/90 text-fg-soft hover:border-accent hover:text-accent-ink",
                  )}
                >
                  <span>{tab.name}</span>
                  <span
                    className={cn(
                      "audit-num text-xs sm:text-sm",
                      isActive ? "text-accent-fg/85" : "text-fg-muted",
                    )}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Framework tags filter bar */}
          <div
            role="group"
            aria-label={t("frameworks")}
            className="flex flex-wrap items-center gap-2 border-b border-line pb-6 pt-4"
          >
            <span className="mr-2 text-xs font-bold uppercase tracking-wider text-accent-ink">
              {t("frameworks")}
            </span>
            <button
              type="button"
              aria-pressed={activeTag === "all"}
              onClick={() => setActiveTag("all")}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors",
                activeTag === "all"
                  ? "border-accent bg-accent text-accent-fg shadow-sm"
                  : "border-line-strong bg-surface/90 text-fg-soft hover:border-accent hover:text-accent-ink",
              )}
            >
              {t("all")}
            </button>
            {TAG_DEFINITIONS.map((tag) => {
              const isActive = activeTag === tag.id;
              return (
                <button
                  key={tag.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveTag(isActive ? "all" : tag.id)}
                  className={cn(
                    "rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors",
                    isActive
                      ? "border-accent bg-accent text-accent-fg shadow-sm"
                      : "border-line-strong bg-surface/90 text-fg-soft hover:border-accent hover:text-accent-ink",
                  )}
                >
                  {tag.name[lang]}
                </button>
              );
            })}
          </div>

          {/* Title + enlarged search */}
          <div className="flex flex-col justify-between gap-5 py-8 sm:flex-row sm:items-end">
            <div key={`${activeCategory}:${activeTag}`} className="animate-page-enter">
              <h1 className="text-[clamp(2rem,4vw,3.25rem)] font-extrabold tracking-tight text-fg">
                {currentTitle}
              </h1>
              <p className="mt-1.5 text-base font-medium text-fg-soft" role="status" aria-live="polite">
                <span className="font-bold text-accent-ink">{t("resultsCount").replace("{count}", String(filtered.length))}</span> ·{" "}
                {t("checklistsAvailable")}
                {q && ` — "${searchQuery}"`}
              </p>
            </div>

            <div className="relative w-full sm:w-96">
              <label htmlFor="browse-search" className="sr-only">
                {t("searchChecklists")}
              </label>
              <Icon
                name="Search"
                size={18}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-accent-ink"
              />
              <input
                id="browse-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("searchChecklists")}
                className="h-12 w-full rounded-lg border border-line-strong bg-surface pl-11 pr-11 text-base text-fg placeholder:text-fg-muted shadow-sm transition-all focus:border-accent focus:ring-2 focus:ring-focus/30"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label={t("clearSearch")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-fg-muted hover:bg-surface-muted hover:text-fg"
                >
                  <Icon name="X" size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div key={`results-${activeCategory}:${activeTag}`} className="animate-page-enter mx-auto max-w-[1440px] px-4 pb-16 pt-6 sm:px-6 lg:px-10">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((cl, i) => (
              <ChecklistCard
                key={`${cl.category}-${cl.slug}`}
                checklist={cl}
                index={i}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-line-strong bg-card p-10 py-20 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-md border border-accent/30 bg-accent-soft text-accent-ink">
              <Icon name="Search" size={24} />
            </div>
            <h2 className="mt-4 text-xl font-bold text-fg">
              {t("noChecklistsFound")}
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-base text-fg-muted">
              {t("tryDifferent")}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("all");
                setActiveTag("all");
              }}
              className="mt-6 inline-flex items-center gap-2 rounded-lg border border-accent bg-accent px-6 py-3 text-base font-bold text-accent-fg shadow-sm hover:bg-accent-ink"
            >
              <Icon name="RotateCcw" size={16} />
              {t("resetFilters")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
