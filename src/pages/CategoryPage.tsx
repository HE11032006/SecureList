import { Icon } from "../components/Icon";
import { ChecklistCard } from "../components/ChecklistCard";
import type { Category } from "../types";
import type { Checklist } from "../types";
import { navigateTo } from "../router";

interface CategoryPageProps {
  category: Category;
  checklists: Checklist[];
}

export function CategoryPage({ category, checklists }: CategoryPageProps) {
  return (
    <div>
      {/* Header */}
      <section className="border-b border-ink-200 bg-gradient-to-b from-ink-50 to-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
          <button
            onClick={() => navigateTo("/")}
            className="inline-flex items-center gap-1.5 text-sm text-ink-500 hover:text-ink-900 transition-colors mb-6"
          >
            <Icon name="ArrowLeft" size={15} />
            Back home
          </button>

          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink-900 text-white shadow-sm">
              <Icon name={category.icon} size={28} />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink-900">
                {category.name}
              </h1>
              <p className="mt-1.5 text-base text-ink-500">
                {category.tagline} · {checklists.length} checklists
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {checklists.map((cl, i) => (
            <ChecklistCard
              key={`${cl.category}-${cl.slug}`}
              checklist={cl}
              category={category}
              index={i}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
