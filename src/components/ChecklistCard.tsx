import { Icon } from "./Icon";
import type { Checklist, Category } from "../types";
import { navigateTo } from "../router";

interface ChecklistCardProps {
  checklist: Checklist;
  category?: Category;
  index?: number;
}

export function ChecklistCard({ checklist, category, index = 0 }: ChecklistCardProps) {
  const href = `/${checklist.category}/${checklist.slug}`;

  const handleClick = () => {
    navigateTo(href);
  };

  return (
    <button
      onClick={handleClick}
      style={{ animationDelay: `${Math.min(index * 40, 400)}ms` }}
      className="group relative flex items-center gap-3.5 rounded-xl border border-ink-200 bg-white p-4 text-left transition-all duration-200 hover:border-ink-300 hover:shadow-md hover:-translate-y-0.5 animate-fade-in-up opacity-0"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-ink-100 text-ink-700 transition-colors group-hover:bg-ink-900 group-hover:text-white">
        <Icon name={checklist.icon} size={20} />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="text-[14px] font-semibold text-ink-900 leading-snug truncate">
          {checklist.title}
        </h3>
        <p className="text-[12px] text-ink-500 mt-0.5 truncate">
          {checklist.items.length} item{checklist.items.length !== 1 ? "s" : ""}
          {category ? ` · ${category.name}` : ""}
        </p>
      </div>
      <Icon
        name="ArrowRight"
        size={16}
        className="text-ink-300 transition-all group-hover:text-ink-700 group-hover:translate-x-0.5 shrink-0"
      />
    </button>
  );
}
