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
    <section className="py-10 first:pt-6">
      <div className="flex items-end justify-between mb-6">
        <div className="flex items-center gap-3.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#241d18] text-[#fdfcf9] shadow-xs">
            <Icon name={category.icon} size={20} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#241d18]">
              {category.name}
            </h2>
            <p className="text-sm text-[#63564d]">{category.tagline}</p>
          </div>
        </div>
        <button
          onClick={viewAll}
          className="flex items-center gap-1 text-sm font-semibold text-[#4a3c32] hover:text-[#241d18] transition-colors group"
        >
          View all
          <span className="text-[#948578] group-hover:translate-x-0.5 transition-transform">
            ({checklists.length})
          </span>
          <Icon
            name="ArrowRight"
            size={15}
            className="group-hover:translate-x-0.5 transition-transform"
          />
        </button>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((cl, i) => (
          <ChecklistCard key={`${cl.category}-${cl.slug}`} checklist={cl} category={category} index={i} />
        ))}
      </div>
    </section>
  );
}
