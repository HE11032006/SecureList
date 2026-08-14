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
      style={{ animationDelay: `${Math.min(index * 30, 300)}ms` }}
      className="group relative flex items-center gap-4 w-full rounded-2xl bg-white p-4 sm:p-5 text-left border border-neutral-200/60 shadow-[0_2px_8px_rgba(0,0,0,0.03)] transition-all duration-200 hover:shadow-[0_8px_20px_rgba(0,0,0,0.07)] hover:-translate-y-0.5 hover:border-neutral-300 animate-fade-in-up opacity-0"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100/80 text-neutral-700 transition-colors group-hover:bg-neutral-900 group-hover:text-white">
        <Icon name={checklist.icon} size={20} strokeWidth={1.75} />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="text-[15px] font-semibold text-neutral-900 leading-snug tracking-tight truncate">
          {checklist.title}
        </h3>
        {category && (
          <p className="text-[12px] text-neutral-400 mt-0.5 truncate">
            {category.name}
          </p>
        )}
      </div>
    </button>
  );
}
