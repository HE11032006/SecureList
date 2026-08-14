import { useState } from "react";
import { Icon } from "../components/Icon";
import { ChecklistCard } from "../components/ChecklistCard";
import type { Category, Checklist } from "../types";
import { CATEGORIES } from "../types";
import { checklistsByCategory } from "../data";
import { navigateTo } from "../router";

interface CategoryPageProps {
  category: Category;
  checklists: Checklist[];
}

export function CategoryPage({ category, checklists }: CategoryPageProps) {
  const [search, setSearch] = useState("");

  const q = search.trim().toLowerCase();
  const filtered = checklists.filter(
    (cl) =>
      !q ||
      cl.title.toLowerCase().includes(q) ||
      cl.summary.toLowerCase().includes(q) ||
      cl.items.some(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q),
      ),
  );

  return (
    <div className="min-h-[85vh] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Pills Bar */}
        <div className="flex flex-wrap items-center gap-2.5 pb-8 sm:pb-12">
          <button
            onClick={() => navigateTo("/browse")}
            className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium bg-[#eae6dc] text-neutral-800 hover:bg-[#ded8cc] transition-colors"
          >
            All
          </button>
          {CATEGORIES.map((cat) => {
            const isActive = category.id === cat.id;
            const count = (checklistsByCategory[cat.id] ?? []).length;
            return (
              <button
                key={cat.id}
                onClick={() => navigateTo(`/${cat.id}`)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-[#232323] text-white shadow-sm"
                    : "bg-[#eae6dc] text-neutral-800 hover:bg-[#ded8cc]"
                }`}
              >
                <span>{cat.name}</span>
                <span
                  className={`text-xs tabular-nums ${
                    isActive ? "text-neutral-300" : "text-neutral-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Title + Search Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900">
              {category.name}
            </h1>
            <p className="mt-1 text-sm text-neutral-500">
              {category.tagline} · {filtered.length} checklist{filtered.length !== 1 ? "s" : ""}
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
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${category.name.toLowerCase()}...`}
              className="w-full rounded-2xl border border-neutral-200/80 bg-[#eae6dc]/60 hover:bg-[#eae6dc]/90 focus:bg-white py-2.5 pl-11 pr-10 text-sm text-neutral-900 placeholder:text-neutral-500 outline-none transition-all focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/5 shadow-sm"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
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
                category={category}
                index={i}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white/60 rounded-3xl border border-neutral-200/60 p-8">
            <h3 className="text-lg font-semibold text-neutral-900">
              No results found
            </h3>
            <p className="mt-1 text-sm text-neutral-500">
              No checklist matches "{search}".
            </p>
            <button
              onClick={() => setSearch("")}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#232323] px-5 py-2 text-sm font-medium text-white"
            >
              Clear search
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
