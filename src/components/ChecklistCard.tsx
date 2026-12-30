import { Icon } from "./Icon";
import type { Checklist, Category } from "../types";
import { getChecklistTags } from "../data/tags";
import { useLanguage } from "../i18n/LanguageContext";
import { getChecklistProgress, useProgressVersion } from "../lib/progress";
import { cn } from "../lib/utils";

interface ChecklistCardProps {
  checklist: Checklist;
  category?: Category;
  index?: number;
}

export function ChecklistCard({ checklist, category, index = 0 }: ChecklistCardProps) {
  const { lang } = useLanguage();
  useProgressVersion();
  const href = `/${checklist.category}/${checklist.slug}`;
  const tags = getChecklistTags(checklist.category, checklist.slug);
  const progress = getChecklistProgress(checklist.category, checklist.slug, checklist.items.length);

  return (
    <a
      href={`#${href}`}
      style={{ animationDelay: `${Math.min(index * 25, 250)}ms` }}
      className="group animate-fade-in-up flex w-full items-center gap-4 sm:gap-5 rounded-lg border border-line bg-surface p-6 sm:p-7 shadow-[0_2px_10px_rgb(24_29_26_/_0.05)] transition-colors duration-150 hover:border-line-strong hover:bg-surface-muted/40"
    >
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border border-accent/30 bg-accent-soft text-accent-ink transition-colors group-hover:bg-accent group-hover:text-accent-fg group-hover:border-accent">
        <Icon name={checklist.icon} size={26} strokeWidth={1.9} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-lg sm:text-xl font-extrabold leading-snug text-accent decoration-accent decoration-2 underline-offset-4 group-hover:underline">
          {checklist.title}
        </span>
        <span className="mt-2.5 flex flex-wrap items-center gap-2.5">
          {category && (
            <span className="truncate text-sm sm:text-base font-medium text-fg-soft">{category.name}</span>
          )}
          {tags.slice(0, 1).map((tag) => (
            <span
              key={tag.id}
              className="rounded-md border border-accent/30 bg-surface px-2.5 py-0.5 text-sm font-semibold text-accent-ink"
            >
              {tag.name[lang]}
            </span>
          ))}
          {progress.done > 0 && (
            <span
              className={cn(
                "audit-num rounded-md border px-2.5 py-0.5 text-sm font-bold",
                progress.status === "completed"
                  ? "border-success-fg/35 bg-success-bg text-success-fg"
                  : "border-accent/40 bg-accent-soft text-accent-ink",
              )}
            >
              {progress.done}/{progress.total}
            </span>
          )}
        </span>
      </span>
      <Icon
        name="ArrowRight"
        size={20}
        className="shrink-0 text-accent-ink transition-transform group-hover:translate-x-1"
      />
    </a>
  );
}
