import { useState, useMemo, useEffect } from "react";
import { Icon } from "../components/Icon";
import { ChecklistCard } from "../components/ChecklistCard";
import type { Checklist, Category, ChecklistItem } from "../types";
import { CATEGORIES } from "../types";
import { getRelatedChecklists } from "../data";
import { navigateTo } from "../router";

interface IndexedItem extends ChecklistItem {
  idx: number;
}

interface ChecklistDetailProps {
  checklist: Checklist;
}

function getCategory(id: string): Category | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

function storageKey(cl: Checklist): string {
  return `checklist-progress:${cl.category}:${cl.slug}`;
}

export function ChecklistDetail({ checklist }: ChecklistDetailProps) {
  const category = getCategory(checklist.category);
  const related = useMemo(() => getRelatedChecklists(checklist), [checklist]);

  const [checked, setChecked] = useState<Set<number>>(() => {
    try {
      const saved = localStorage.getItem(storageKey(checklist));
      if (saved) return new Set(JSON.parse(saved) as number[]);
    } catch {
      /* ignore */
    }
    return new Set();
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        storageKey(checklist),
        JSON.stringify([...checked]),
      );
    } catch {
      /* ignore */
    }
  }, [checked, checklist]);

  const toggle = (idx: number) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const reset = () => setChecked(new Set());

  const total = checklist.items.length;
  const done = checked.size;
  const allDone = done === total;
  const progress = total > 0 ? Math.round((done / total) * 100) : 0;

  // Group items by their `group` field
  const groups = useMemo(() => {
    const map = new Map<string, IndexedItem[]>();
    checklist.items.forEach((item, i) => {
      const g = item.group ?? "Checklist";
      if (!map.has(g)) map.set(g, []);
      map.get(g)!.push({ ...item, idx: i });
    });
    return map;
  }, [checklist]);

  return (
    <div>
      {/* Header */}
      <section className="border-b border-ink-200 bg-gradient-to-b from-ink-50 to-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10 sm:py-14">
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-sm text-ink-500 mb-6">
            <button
              onClick={() => navigateTo("/")}
              className="hover:text-ink-900 transition-colors"
            >
              Home
            </button>
            <Icon name="ChevronDown" size={13} className="-rotate-90 text-ink-300" />
            {category && (
              <button
                onClick={() => navigateTo(`/${category.id}`)}
                className="hover:text-ink-900 transition-colors"
              >
                {category.name}
              </button>
            )}
          </div>

          {/* Title */}
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink-900 text-white shadow-sm">
              <Icon name={checklist.icon} size={28} />
            </div>
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink-900 leading-tight">
                {checklist.title}
                {category && (
                  <span className="ml-2 text-base font-normal text-ink-400">
                    {category.name}
                  </span>
                )}
              </h1>
            </div>
          </div>

          {/* Summary */}
          <p className="mt-5 text-[15px] text-ink-600 leading-relaxed">
            {checklist.summary}
          </p>
        </div>
      </section>

      {/* Checklist body */}
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8">
        {/* Progress bar */}
        <div className="sticky top-16 z-30 -mx-4 px-4 py-3 bg-white/80 backdrop-blur-md border-b border-ink-200 mb-6 rounded-b-lg">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <span className="text-sm font-medium text-ink-900 tabular-nums shrink-0">
                {done} / {total}
              </span>
              <div className="flex-1 h-2 rounded-full bg-ink-200 overflow-hidden min-w-[80px]">
                <div
                  className="h-full rounded-full bg-ink-900 transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-xs text-ink-500 tabular-nums shrink-0">
                {progress}%
              </span>
            </div>
            {done > 0 && (
              <button
                onClick={reset}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-500 hover:text-ink-900 transition-colors shrink-0"
              >
                <Icon name="RotateCcw" size={13} />
                Reset
              </button>
            )}
          </div>
          {allDone && (
            <div className="mt-2 flex items-center gap-2 text-sm font-medium text-emerald-700 animate-fade-in">
              <Icon name="BadgeCheck" size={16} />
              All checked — great work!
            </div>
          )}
        </div>

        {/* Checklist groups */}
        <div className="space-y-8">
          {[...groups.entries()].map(([groupName, items]) => (
            <div key={groupName}>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-400 mb-3">
                {groupName}
              </h2>
              <div className="space-y-2">
                {items.map((item) => {
                  const idx = item.idx;
                  const isChecked = checked.has(idx);
                  return (
                    <button
                      key={idx}
                      onClick={() => toggle(idx)}
                      className={`group flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-all ${
                        isChecked
                          ? "border-ink-200 bg-ink-50/50"
                          : "border-ink-200 bg-white hover:border-ink-300 hover:shadow-sm"
                      }`}
                    >
                      {/* Checkbox */}
                      <div
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-all ${
                          isChecked
                            ? "border-ink-900 bg-ink-900 text-white animate-check-pop"
                            : "border-ink-300 text-transparent group-hover:border-ink-400"
                        }`}
                      >
                        <Icon name="Check" size={12} strokeWidth={3} />
                      </div>

                      {/* Content */}
                      <div className="min-w-0 flex-1">
                        <h3
                          className={`text-[14px] font-semibold leading-snug transition-colors ${
                            isChecked
                              ? "text-ink-400 line-through"
                              : "text-ink-900"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p
                          className={`mt-1 text-[13px] leading-relaxed transition-colors ${
                            isChecked ? "text-ink-400" : "text-ink-500"
                          }`}
                        >
                          {item.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Related checklists */}
        {related.length > 0 && (
          <div className="mt-14 pt-10 border-t border-ink-200">
            <h2 className="text-lg font-semibold tracking-tight text-ink-900 mb-5">
              Related
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {related.map((cl, i) => (
                <ChecklistCard key={`${cl.category}-${cl.slug}`} checklist={cl} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
