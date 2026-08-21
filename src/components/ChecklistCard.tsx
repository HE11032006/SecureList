import { Icon } from "./Icon";
import type { Checklist, Category } from "../types";
import { navigateTo } from "../router";
import { getChecklistTags } from "../data/tags";
import { useLanguage } from "../i18n/LanguageContext";

interface ChecklistCardProps {
  checklist: Checklist;
  category?: Category;
  index?: number;
}

export function ChecklistCard({ checklist, category, index = 0 }: ChecklistCardProps) {
  const { lang } = useLanguage();
  const href = `/${checklist.category}/${checklist.slug}`;
  const tags = getChecklistTags(checklist.category, checklist.slug);

  const handleClick = () => {
    navigateTo(href);
  };

  return (
    <button
      onClick={handleClick}
      style={{ animationDelay: `${Math.min(index * 30, 300)}ms` }}
      className="group relative flex items-center gap-4 w-full rounded-2xl bg-white p-4 sm:p-5 text-left border border-[#e8e2d8] shadow-[0_2px_8px_rgba(35,28,22,0.03)] transition-all duration-200 hover:shadow-[0_8px_20px_rgba(35,28,22,0.08)] hover:-translate-y-0.5 hover:border-[#c8beaf] animate-fade-in-up opacity-0"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f2ece2] text-[#382d25] transition-colors group-hover:bg-[#241d18] group-hover:text-[#fdfcf9]">
        <Icon name={checklist.icon} size={20} strokeWidth={1.75} />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="text-[15.5px] sm:text-[16px] font-semibold text-[#241d18] leading-snug tracking-tight truncate">
          {checklist.title}
        </h3>
        <div className="flex items-center gap-2 flex-wrap mt-1">
          {category && (
            <span className="text-[12.5px] text-[#8c7d71] truncate">
              {category.name}
            </span>
          )}
          {tags.slice(0, 1).map((tag) => (
            <span
              key={tag.id}
              className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-md border ${tag.color}`}
            >
              {tag.name[lang]}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}
