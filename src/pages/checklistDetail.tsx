import { useState, useMemo, useEffect } from "react";
import { Icon } from "../components/Icon";
import type { Checklist } from "../types";
import { getRelatedChecklists } from "../data";
import { navigateTo } from "../router";
import { useLanguage } from "../i18n/LanguageContext";
import { categoryLabels } from "../i18n/categoryLabels";
import { getChecklistTags } from "../data/tags";

interface ChecklistDetailProps {
  checklist: Checklist;
}

function storageKey(cl: Checklist): string {
  return `checklist-progress:${cl.category}:${cl.slug}`;
}

export function ChecklistDetail({ checklist }: ChecklistDetailProps) {
  const { lang, t } = useLanguage();
  const categoryName = categoryLabels[lang][checklist.category]?.name ?? checklist.category;
  const related = useMemo(() => getRelatedChecklists(lang, checklist), [lang, checklist]);
  const tags = useMemo(() => getChecklistTags(checklist.category, checklist.slug), [checklist]);
  const [copied, setCopied] = useState(false);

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

  const handleCopyPlainText = () => {
    const text = `# ${checklist.title} (${categoryName})\n\n${checklist.summary}\n\n${checklist.items
      .map(
        (item, i) =>
          `[${checked.has(i) ? "x" : " "}] ${item.title}\n    ${item.description}`
      )
      .join("\n\n")}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-[85vh] py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Detail Header */}
        <div className="mb-10">
          <div className="flex items-start gap-4 sm:gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white border border-[#e8e2d8] text-[#241d18] shadow-xs mt-1">
              <Icon name={checklist.icon} size={30} strokeWidth={1.75} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-2">
                {tags.map((tag) => (
                  <span
                    key={tag.id}
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${tag.color}`}
                  >
                    {tag.name[lang]}
                  </span>
                ))}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#241d18] flex flex-wrap items-baseline gap-3">
                <span>{checklist.title}</span>
                {categoryName && (
                  <span className="text-xl sm:text-2xl lg:text-3xl font-semibold text-[#8c7d71]">
                    {categoryName}
                  </span>
                )}
              </h1>
              <p className="mt-3.5 text-base sm:text-lg text-[#5e5147] leading-relaxed max-w-3xl">
                {checklist.summary}
              </p>
            </div>
          </div>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Main Checklist Card */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-[#e8e2d8] p-6 sm:p-9 shadow-xs">
            {/* Header bar: "{done} of/sur {total}" + "Reset" */}
            <div className="flex items-center justify-between pb-6 mb-6 border-b border-[#f0ebe1]">
              <div className="flex items-center gap-3">
                <span className="text-2xl sm:text-3xl font-bold tracking-tight text-[#241d18] tabular-nums">
                  {done} {t("of")} {total}
                </span>
                {done === total && (
                  <span className="text-xs sm:text-sm font-semibold px-3 py-1 rounded-full bg-[#e8f5e9] text-[#1b5e20]">
                    {t("allCompleted")}
                  </span>
                )}
              </div>
              {done > 0 && (
                <button
                  onClick={reset}
                  className="rounded-full border border-[#d8cfc2] px-4 py-1.5 text-sm font-semibold text-[#382d25] hover:bg-[#f5efe6] transition-colors"
                >
                  {t("reset")}
                </button>
              )}
            </div>

            {/* Checklist Items */}
            <div className="divide-y divide-[#f0ebe1]">
              {checklist.items.map((item, idx) => {
                const isChecked = checked.has(idx);
                return (
                  <div
                    key={idx}
                    onClick={() => toggle(idx)}
                    className="group flex items-start gap-4 sm:gap-5 py-5 first:pt-0 last:pb-0 cursor-pointer select-none"
                  >
                    {/* Circle Checkbox */}
                    <div
                      className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                        isChecked
                          ? "border-[#241d18] bg-[#241d18] text-[#fdfcf9]"
                          : "border-[#a89c90] bg-white group-hover:border-[#241d18]"
                      }`}
                    >
                      {isChecked && <Icon name="Check" size={14} strokeWidth={3} />}
                    </div>

                    {/* Text content */}
                    <div className="flex-1 min-w-0">
                      <h3
                        className={`text-[16.5px] sm:text-[17.5px] font-semibold transition-colors leading-snug ${
                          isChecked ? "text-[#a89c90] line-through" : "text-[#241d18]"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`mt-1.5 text-[14.5px] sm:text-[15px] leading-relaxed transition-colors ${
                          isChecked ? "text-[#a89c90]" : "text-[#5e5147]"
                        }`}
                      >
                        {item.description}
                      </p>
                      {item.tip && !isChecked && (
                        <p className="mt-2 flex items-start gap-2 text-[13.5px] leading-relaxed text-[#92400e] bg-[#fdf8f0] p-2.5 rounded-xl border border-[#f5e6cf]">
                          <Icon name="Clock" size={15} className="mt-0.5 shrink-0" />
                          <span>{item.tip}</span>
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Sidebar Widgets */}
          <div className="lg:col-span-4 space-y-5">
            {/* Export / Tools Card */}
            <div className="bg-white rounded-3xl border border-[#e8e2d8] p-6 shadow-xs">
              <button
                onClick={handleCopyPlainText}
                className="w-full flex items-center justify-center gap-2.5 rounded-2xl border border-[#d8cfc2] bg-[#faf7f2] hover:bg-[#f0ebe1] py-3.5 px-5 text-[15px] font-semibold text-[#241d18] transition-all hover:shadow-xs active:scale-[0.98]"
              >
                <Icon name={copied ? "Check" : "Copy"} size={18} />
                <span>{copied ? t("copiedToClipboard") : t("copyPlainText")}</span>
              </button>
            </div>

            {/* Related Checklists Card */}
            {related.length > 0 && (
              <div className="bg-white rounded-3xl border border-[#e8e2d8] p-6 shadow-xs">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#948578] mb-4">
                  {t("related")}
                </h3>
                <div className="space-y-3">
                  {related.map((rel) => {
                    const relCatName = categoryLabels[lang][rel.category]?.name;
                    return (
                      <div
                        key={`${rel.category}-${rel.slug}`}
                        onClick={() => navigateTo(`/${rel.category}/${rel.slug}`)}
                        className="group flex items-center gap-3.5 p-3 rounded-2xl hover:bg-[#faf7f2] border border-transparent hover:border-[#e8e2d8] transition-all cursor-pointer"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f0ebe1] text-[#382d25] group-hover:bg-[#241d18] group-hover:text-[#fdfcf9] transition-colors">
                          <Icon name={rel.icon} size={18} />
                        </div>
                        <div className="min-w-0 flex-1 flex flex-col">
                          <span className="text-[14.5px] font-semibold text-[#241d18] group-hover:text-black leading-snug">
                            {rel.title}
                          </span>
                          {relCatName && (
                            <span className="text-xs text-[#8c7d71] mt-0.5">
                              {relCatName}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
