import { useState } from "react";
import { Icon } from "../components/Icon";
import { ChecklistCard } from "../components/ChecklistCard";
import { CATEGORIES } from "../types";
import { useLanguage } from "../i18n/LanguageContext";
import { TAG_DEFINITIONS, getChecklistTags } from "../data/tags";

interface BrowsePageProps {
  searchQuery: string;
  onSearch: (q: string) => void;
}

export function BrowsePage({ searchQuery, onSearch }: BrowsePageProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeTag, setActiveTag] = useState<string>("all");
  const { lang, t, categoryLabel, allChecklists, checklistsByCategory } = useLanguage();

  const q = searchQuery.trim().toLowerCase();

  const filtered = allChecklists.filter((cl) => {
    const matchesCat =
      activeCategory === "all" || cl.category === activeCategory;
    const checklistTags = getChecklistTags(cl.category, cl.slug);
    const matchesTag =
      activeTag === "all" || checklistTags.some((tag) => tag.id === activeTag);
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
    <div className="min-h-[85vh] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Pills Bar */}
        <div className="flex flex-wrap items-center gap-2 pb-4">
          {categoryTabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-[#241d18] text-[#fdfcf9] shadow-sm"
                    : "bg-[#eae3d8] text-[#382d25] hover:bg-[#ded6c8]"
                }`}
              >
                <span>{tab.name}</span>
                <span
                  className={`text-xs tabular-nums ${
                    isActive ? "text-[#d8cfc4]" : "text-[#7a6b5f]"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Framework Tags Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 pb-8 sm:pb-12 pt-2 border-b border-[#e8e2d8] mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#8c7d71] mr-1">
            Tags:
          </span>
          <button
            onClick={() => setActiveTag("all")}
            className={`text-xs font-semibold px-3 py-1 rounded-full border transition-all ${
              activeTag === "all"
                ? "bg-[#241d18] text-white border-[#241d18]"
                : "bg-white text-[#5e5147] border-[#d8cfc2] hover:bg-[#faf7f2]"
            }`}
          >
            {t("all")}
          </button>
          {TAG_DEFINITIONS.map((tag) => {
            const isActive = activeTag === tag.id;
            return (
              <button
                key={tag.id}
                onClick={() => setActiveTag(isActive ? "all" : tag.id)}
                className={`text-xs font-semibold px-3 py-1 rounded-full border transition-all ${
                  isActive
                    ? "bg-[#241d18] text-white border-[#241d18] shadow-xs"
                    : `${tag.color} hover:opacity-90`
                }`}
              >
                {tag.name[lang]}
              </button>
            );
          })}
        </div>

        {/* Title + Search Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#241d18]">
              {currentTitle}
            </h1>
            <p className="mt-1 text-sm text-[#63564d]">
              {filtered.length} {t("checklistsAvailable")}
              {q && ` ${t("of")} "${searchQuery}"`}
            </p>
          </div>

          {/* Search bar pill */}
          <div className="relative w-full sm:w-80">
            <Icon
              name="Search"
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8a7b6f] pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearch(e.target.value)}
              placeholder={t("searchChecklists")}
              className="w-full rounded-2xl border border-[#d8cfc2] bg-[#eae3d8]/60 hover:bg-[#eae3d8]/90 focus:bg-white py-2.5 pl-11 pr-10 text-sm text-[#241d18] placeholder:text-[#8a7b6f] outline-none transition-all focus:border-[#241d18] focus:ring-2 focus:ring-[#241d18]/5 shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => onSearch("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8a7b6f] hover:text-[#241d18]"
              >
                <Icon name="X" size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Results Grid - 4 columns */}
        {filtered.length > 0 ? (
          <div className="grid gap-3.5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((cl, i) => (
              <ChecklistCard
                key={`${cl.category}-${cl.slug}`}
                checklist={cl}
                index={i}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white/70 rounded-3xl border border-[#e8e2d8] p-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eae3d8] text-[#382d25]">
              <Icon name="Search" size={24} />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-[#241d18]">
              {t("noChecklistsFound")}
            </h3>
            <p className="mt-1 text-sm text-[#63564d] max-w-sm mx-auto">
              {t("tryDifferent")}
            </p>
            <button
              onClick={() => {
                onSearch("");
                setActiveCategory("all");
                setActiveTag("all");
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#241d18] px-5 py-2 text-sm font-medium text-[#fdfcf9] transition-all hover:bg-[#1a1410]"
            >
              <Icon name="RotateCcw" size={14} />
              {t("resetFilters")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
