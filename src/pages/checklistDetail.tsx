import { useState, useMemo, useEffect } from "react";
import { Icon } from "../components/Icon";
import type { Checklist, Category, ChecklistItem } from "../types";
import { CATEGORIES } from "../types";
import { getRelatedChecklists } from "../data";
import { navigateTo } from "../router";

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
    const text = `# ${checklist.title} (${category?.name ?? ""})\n\n${checklist.summary}\n\n${checklist.items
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
        <div className="mb-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white border border-[#e8e2d8] text-[#241d18] shadow-xs mt-1">
              <Icon name={checklist.icon} size={26} strokeWidth={1.75} />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#241d18] flex flex-wrap items-baseline gap-2.5">
                <span>{checklist.title}</span>
                {category && (
                  <span className="text-2xl sm:text-3xl font-semibold text-[#8c7d71]">
                    {category.name}
                  </span>
                )}
              </h1>
              <p className="mt-3 text-base text-[#63564d] leading-relaxed max-w-2xl">
                {checklist.summary}
              </p>
            </div>
          </div>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Main Checklist Card (Screenshot 2) */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-[#e8e2d8] p-6 sm:p-8 shadow-xs">
            {/* Header bar: "0 out of 6" + "Reset" */}
            <div className="flex items-center justify-between pb-6 mb-6 border-b border-[#f0ebe1]">
              <div className="flex items-center gap-3">
                <span className="text-xl sm:text-2xl font-bold tracking-tight text-[#241d18] tabular-nums">
                  {done} out of {total}
                </span>
                {done === total && (
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#e8f5e9] text-[#1b5e20]">
                    All completed!
                  </span>
                )}
              </div>
              {done > 0 && (
                <button
                  onClick={reset}
                  className="rounded-full border border-[#d8cfc2] px-4 py-1.5 text-xs font-semibold text-[#382d25] hover:bg-[#f5efe6] transition-colors"
                >
                  Reset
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
                    className="group flex items-start gap-4 py-4 first:pt-0 last:pb-0 cursor-pointer select-none"
                  >
                    {/* Circle Checkbox */}
                    <div
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                        isChecked
                          ? "border-[#241d18] bg-[#241d18] text-[#fdfcf9]"
                          : "border-[#a89c90] bg-white group-hover:border-[#241d18]"
                      }`}
                    >
                      {isChecked && <Icon name="Check" size={12} strokeWidth={3} />}
                    </div>

                    {/* Text content */}
                    <div className="flex-1 min-w-0">
                      <h3
                        className={`text-[15px] font-semibold transition-colors ${
                          isChecked ? "text-[#a89c90] line-through" : "text-[#241d18]"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`mt-1 text-[13px] leading-relaxed transition-colors ${
                          isChecked ? "text-[#a89c90]" : "text-[#63564d]"
                        }`}
                      >
                        {item.description}
                      </p>
                      {item.tip && !isChecked && (
                        <p className="mt-1.5 flex items-start gap-1.5 text-[12.5px] leading-relaxed text-[#92400e]">
                          <Icon name="Clock" size={13} className="mt-0.5 shrink-0" />
                          <span>{item.tip}</span>
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Sidebar Widgets (Screenshot 2) */}
          <div className="lg:col-span-4 space-y-4">
            {/* Related Checklists Card */}
            {related.length > 0 && (
              <div className="bg-white rounded-2xl border border-[#e8e2d8] p-5 shadow-xs">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#948578] mb-4">
                  Related
                </h3>
                <div className="space-y-3">
                  {related.map((rel) => {
                    const relCat = getCategory(rel.category);
                    return (
                      <div
                        key={`${rel.category}-${rel.slug}`}
                        onClick={() => navigateTo(`/${rel.category}/${rel.slug}`)}
                        className="group flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#faf7f2] border border-transparent hover:border-[#e8e2d8] transition-all cursor-pointer"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f0ebe1] text-[#382d25] group-hover:bg-[#241d18] group-hover:text-[#fdfcf9] transition-colors">
                          <Icon name={rel.icon} size={16} />
                        </div>
                        <div className="min-w-0 flex-1 flex items-baseline gap-1.5 flex-wrap">
                          <span className="text-sm font-semibold text-[#241d18] group-hover:text-black truncate">
                            {rel.title}
                          </span>
                          {relCat && (
                            <span className="text-xs text-[#8c7d71]">
                              {relCat.name}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Export / Tools Card */}
            <div className="bg-white rounded-2xl border border-[#e8e2d8] p-5 shadow-xs">
              <button
                onClick={handleCopyPlainText}
                className="w-full flex items-center justify-center gap-2 rounded-xl border border-[#d8cfc2] bg-white hover:bg-[#faf7f2] py-2.5 px-4 text-sm font-medium text-[#241d18] transition-colors"
              >
                <Icon name={copied ? "Check" : "Copy"} size={16} />
                <span>{copied ? "Copied to clipboard!" : "Copy as plain text"}</span>
              </button>

              <div className="mt-5">
                <p className="text-xs text-[#948578] text-center mb-3">
                  or for a specific tool
                </p>
                <div className="flex items-center justify-center gap-2.5 text-[#4a3c32]">
                  <button
                    onClick={handleCopyPlainText}
                    title="Notion"
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f0ebe1] hover:bg-[#e4dcce] transition-colors"
                  >
                    <Icon name="FileText" size={17} />
                  </button>
                  <button
                    onClick={handleCopyPlainText}
                    title="GitHub"
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f0ebe1] hover:bg-[#e4dcce] transition-colors"
                  >
                    <Icon name="Code" size={17} />
                  </button>
                  <button
                    onClick={handleCopyPlainText}
                    title="Slack"
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f0ebe1] hover:bg-[#e4dcce] transition-colors"
                  >
                    <Icon name="MessageSquare" size={17} />
                  </button>
                  <button
                    onClick={handleCopyPlainText}
                    title="Linear"
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f0ebe1] hover:bg-[#e4dcce] transition-colors"
                  >
                    <Icon name="Layers" size={17} />
                  </button>
                  <button
                    onClick={handleCopyPlainText}
                    title="Trello"
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f0ebe1] hover:bg-[#e4dcce] transition-colors"
                  >
                    <Icon name="Columns3" size={17} />
                  </button>
                </div>
              </div>
            </div>

            {/* Suggest / Contribute Card */}
            <div
              onClick={() => {
                alert("Thank you! Suggestions feature coming soon.");
              }}
              className="bg-white rounded-2xl border border-[#e8e2d8] p-4 shadow-xs flex items-center gap-3 text-sm font-semibold text-[#382d25] hover:text-[#18120e] hover:border-[#c8beaf] transition-all cursor-pointer"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f0ebe1] text-[#382d25]">
                <Icon name="Plus" size={16} strokeWidth={2.5} />
              </div>
              <span>Suggest a checklist</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
