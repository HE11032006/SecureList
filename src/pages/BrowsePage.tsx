import { useState } from "react";
import { Icon } from "../components/Icon";
import { ChecklistCard } from "../components/ChecklistCard";
import { CATEGORIES } from "../types";
import { allChecklists, checklistsByCategory } from "../data";

interface BrowsePageProps {
  searchQuery: string;
  onSearch: (q: string) => void;
}

export function BrowsePage({ searchQuery, onSearch }: BrowsePageProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const q = searchQuery.trim().toLowerCase();

  const filtered = allChecklists.filter((cl) => {
    const matchesCat =
      activeCategory === "all" || cl.category === activeCategory;
    const matchesQuery =
      !q ||
      cl.title.toLowerCase().includes(q) ||
      cl.summary.toLowerCase().includes(q) ||
      cl.items.some(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q),
      );
    return matchesCat && matchesQuery;
  });

  const tabs = [
    { id: "all", name: "All", count: allChecklists.length },
    ...CATEGORIES.map((c) => ({
      id: c.id,
      name: c.name,
      count: (checklistsByCategory[c.id] ?? []).length,
    })),
  ];

  const currentCategoryObj = CATEGORIES.find((c) => c.id === activeCategory);
  const currentTitle =
    activeCategory === "all" ? "All Checklists" : currentCategoryObj?.name ?? "Browse";

  return (
    <div className="min-h-[85vh] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Pills Bar */}
        <div className="flex flex-wrap items-center gap-2.5 pb-8 sm:pb-12">
          {tabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-[#232323] text-white shadow-sm"
                    : "bg-[#eae6dc] text-neutral-800 hover:bg-[#ded8cc]"
                }`}
              >
                <span>{tab.name}</span>
                <span
                  className={`text-xs tabular-nums ${
                    isActive ? "text-neutral-300" : "text-neutral-500"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Title + Search Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900">
              {currentTitle}
            </h1>
            <p className="mt-1 text-sm text-neutral-500">
              {filtered.length} checklist{filtered.length !== 1 ? "s" : ""} available
              {q && ` for "${searchQuery}"`}
            </p>
          </div>

          {/* Search bar pill */}
          <div className="relative w-full sm:w-80">
            <Icon
              name="Search"
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search checklists..."
              className="w-full rounded-2xl border border-neutral-200/80 bg-[#eae6dc]/60 hover:bg-[#eae6dc]/90 focus:bg-white py-2.5 pl-11 pr-10 text-sm text-neutral-900 placeholder:text-neutral-500 outline-none transition-all focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/5 shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => onSearch("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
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
          <div className="text-center py-20 bg-white/60 rounded-3xl border border-neutral-200/60 p-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eae6dc] text-neutral-600">
              <Icon name="Search" size={24} />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-neutral-900">
              No checklists found
            </h3>
            <p className="mt-1 text-sm text-neutral-500 max-w-sm mx-auto">
              Try a different keyword or browse another category.
            </p>
            <button
              onClick={() => {
                onSearch("");
                setActiveCategory("all");
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#232323] px-5 py-2 text-sm font-medium text-white transition-all hover:bg-neutral-800"
            >
              <Icon name="RotateCcw" size={14} />
              Reset filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
