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

  return (
    <div>
      {/* Header */}
      <section className="border-b border-ink-200 bg-gradient-to-b from-ink-50 to-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-12">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink-900">
            Browse all
          </h1>
          <p className="mt-1.5 text-base text-ink-500">
            {allChecklists.length} checklists across {CATEGORIES.length}{" "}
            categories
          </p>

          {/* Big search */}
          <div className="mt-6 relative max-w-xl">
            <Icon
              name="Search"
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearch(e.target.value)}
              autoFocus
              placeholder="Search by title, description, or item..."
              className="w-full rounded-xl border border-ink-200 bg-white py-3 pl-11 pr-10 text-sm text-ink-900 placeholder:text-ink-400 outline-none transition-all focus:border-ink-400 focus:ring-4 focus:ring-ink-900/5 shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => onSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-full text-ink-400 hover:text-ink-700 hover:bg-ink-100 transition-colors"
                aria-label="Clear search"
              >
                <Icon name="X" size={15} />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Tabs + grid */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-all ${
                activeCategory === tab.id
                  ? "bg-ink-900 text-white shadow-sm"
                  : "bg-ink-100 text-ink-600 hover:bg-ink-200 hover:text-ink-900"
              }`}
            >
              {tab.name}
              <span
                className={`text-[11px] tabular-nums ${
                  activeCategory === tab.id
                    ? "text-ink-400"
                    : "text-ink-400"
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Results */}
        {filtered.length > 0 ? (
          <>
            <p className="text-sm text-ink-500 mb-4">
              {filtered.length} result{filtered.length !== 1 ? "s" : ""}
              {q && ` for "${searchQuery}"`}
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((cl, i) => (
                <ChecklistCard
                  key={`${cl.category}-${cl.slug}`}
                  checklist={cl}
                  index={i}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-ink-100 text-ink-400">
              <Icon name="Search" size={28} />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-ink-900">
              No checklists found
            </h3>
            <p className="mt-1 text-sm text-ink-500 max-w-sm mx-auto">
              Try a different search term or browse a category.
            </p>
            <button
              onClick={() => {
                onSearch("");
                setActiveCategory("all");
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-lg border border-ink-300 bg-white px-4 py-2 text-sm font-medium text-ink-800 transition-all hover:border-ink-400 hover:bg-ink-50"
            >
              <Icon name="RotateCcw" size={15} />
              Reset
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
