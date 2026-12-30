import { useState } from "react";
import { Icon } from "../components/Icon";
import { ChecklistCard } from "../components/ChecklistCard";
import type { Category, Checklist } from "../types";
import { CATEGORIES } from "../types";
import { useLanguage } from "../i18n/LanguageContext";
import { cn } from "../lib/utils";

interface CategoryPageProps {
  category: Category;
  checklists: Checklist[];
}

export function CategoryPage({ category, checklists }: CategoryPageProps) {
  const [search, setSearch] = useState("");
  const { t, categoryLabel } = useLanguage();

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
    <div className="min-h-[85vh]">
      <div className="page-header-gradient pb-4 pt-8 sm:pt-10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          {/* Category pill bar */}
          <nav
            aria-label={t("categories")}
            className="flex flex-wrap items-center gap-2 border-b border-line pb-5"
          >
            <a
              href="#/browse"
              className="rounded-full border border-line-strong bg-surface/90 px-4 py-2 text-sm sm:text-base font-semibold text-fg-soft transition-colors hover:border-accent hover:text-accent-ink"
            >
              {t("all")}
            </a>
            {CATEGORIES.map((cat) => {
              const isActive = category.id === cat.id;
              const label = categoryLabel(cat.id);
              return (
                <a
                  key={cat.id}
                  href={`#/${cat.id}`}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm sm:text-base font-semibold transition-colors",
                    isActive
                      ? "border-accent bg-accent text-accent-fg shadow-sm"
                      : "border-line-strong bg-surface/90 text-fg-soft hover:border-accent hover:text-accent-ink",
                  )}
                >
                  {label.name}
                </a>
              );
            })}
          </nav>

          <div key={category.id} className="animate-page-enter flex flex-col gap-6 py-10 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-accent/35 bg-accent text-accent-fg shadow-sm">
                <Icon name={category.icon} size={26} />
              </span>
              <div>
                <h1 className="text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-tight tracking-tight text-accent">
                  {category.name}
                </h1>
                <p className="mt-2 max-w-[65ch] text-base leading-relaxed text-fg-soft sm:text-lg" role="status" aria-live="polite">
                  {category.tagline}
                </p>
              </div>
            </div>

            <div className="relative w-full sm:w-80">
              <label htmlFor="category-search" className="sr-only">
                {t("searchChecklists")}
              </label>
              <Icon
                name="Search"
                size={18}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-accent-ink"
              />
              <input
                id="category-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={`${t("search")} ${category.name.toLowerCase()}...`}
                className="h-12 w-full rounded-lg border border-line-strong bg-surface pl-11 pr-11 text-base text-fg placeholder:text-fg-muted shadow-sm transition-all focus:border-accent focus:ring-2 focus:ring-focus/30"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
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

      <div key={`grid-${category.id}`} className="animate-page-enter mx-auto max-w-[1440px] px-4 pb-16 pt-8 sm:px-6 lg:px-10">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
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
          <div className="rounded-lg border border-line-strong bg-card p-10 py-20 text-center">
            <h2 className="text-xl font-bold text-fg">{t("noResultsFound")}</h2>
            <p className="mt-2 text-base text-fg-muted">{t("noResultsDesc")}</p>
            <button
              type="button"
              onClick={() => setSearch("")}
              className="mt-6 inline-flex items-center gap-2 rounded-lg border border-accent bg-accent px-6 py-3 text-base font-bold text-accent-fg shadow-sm hover:bg-accent-ink"
            >
              {t("clearSearch")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
