import { Icon } from "./Icon";
import { ChecklistCard } from "./ChecklistCard";
import type { Category, Checklist } from "../types";
import { navigateTo } from "../router";

interface CategorySectionProps {
  category: Category;
  checklists: Checklist[];
}

export function CategorySection({ category, checklists }: CategorySectionProps) {
  const visible = checklists.slice(0, 8);

  const viewAll = () => navigateTo(`/${category.id}`);

  return (
    <section className="py-8 first:pt-4">
      <div className="flex items-end justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink-900 text-white">
            <Icon name={category.icon} size={20} />
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-ink-900">
              {category.name}
            </h2>
            <p className="text-sm text-ink-500">{category.tagline}</p>
          </div>
        </div>
        <button
          onClick={viewAll}
          className="flex items-center gap-1 text-sm font-medium text-ink-600 hover:text-ink-900 transition-colors group"
        >
          View all
          <span className="text-ink-400 group-hover:translate-x-0.5 transition-transform">
            ({checklists.length})
          </span>
          <Icon
            name="ArrowRight"
            size={15}
            className="group-hover:translate-x-0.5 transition-transform"
          />
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((cl, i) => (
          <ChecklistCard key={`${cl.category}-${cl.slug}`} checklist={cl} category={category} index={i} />
        ))}
      </div>
    </section>
  );
}
