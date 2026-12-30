import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "../components/Icon";
import type { Checklist } from "../types";
import { getRelatedChecklists } from "../data";
import { useLanguage } from "../i18n/LanguageContext";
import { categoryLabels } from "../i18n/categoryLabels";
import { getChecklistTags } from "../data/tags";
import { readChecked, writeChecked, useProgressVersion } from "../lib/progress";
import { cn } from "../lib/utils";

interface ChecklistDetailProps {
  checklist: Checklist;
}

function stripEmDashes(text: string): string {
  return text.replace(/\s*[—–]\s*/g, ": ");
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall back to textarea */
  }
  try {
    const el = document.createElement("textarea");
    el.value = text;
    el.setAttribute("readonly", "");
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

export function ChecklistDetail({ checklist }: ChecklistDetailProps) {
  const { lang, t } = useLanguage();
  const categoryName = categoryLabels[lang][checklist.category]?.name ?? checklist.category;
  const related = useMemo(() => getRelatedChecklists(lang, checklist), [lang, checklist]);
  const tags = useMemo(() => getChecklistTags(checklist.category, checklist.slug), [checklist]);
  const total = checklist.items.length;

  useProgressVersion();
  const [checked, setChecked] = useState<Set<number>>(() =>
    readChecked(checklist.category, checklist.slug),
  );
  const [focusMode, setFocusMode] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedback, setFeedback] = useState<"idle" | "copied" | "error">("idle");
  const [confirmReset, setConfirmReset] = useState(false);
  const checkboxRefs = useRef<Array<HTMLInputElement | null>>([]);
  const feedbackTimer = useRef<number | null>(null);

  useEffect(() => {
    writeChecked(checklist.category, checklist.slug, checked);
  }, [checked, checklist.category, checklist.slug]);

  useEffect(() => {
    return () => {
      if (feedbackTimer.current) window.clearTimeout(feedbackTimer.current);
    };
  }, []);

  const toggle = useCallback((idx: number) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  }, []);

  const showFeedback = (kind: "copied" | "error") => {
    setFeedback(kind);
    if (feedbackTimer.current) window.clearTimeout(feedbackTimer.current);
    feedbackTimer.current = window.setTimeout(() => setFeedback("idle"), 3000);
  };

  const buildAiPrompt = useCallback(() => {
    const itemsLines = checklist.items.map((item, i) => {
      const box = checked.has(i) ? "x" : " ";
      const title = stripEmDashes(item.title);
      const description = stripEmDashes(item.description);
      const tip = item.tip ? `\n  Note : ${stripEmDashes(item.tip)}` : "";
      const groupPrefix =
        item.group && (i === 0 || item.group !== checklist.items[i - 1].group)
          ? `\n### ${stripEmDashes(item.group)}\n`
          : "";
      return `${groupPrefix}- [${box}] ${title}: ${description}${tip}`;
    });

    if (lang === "fr") {
      return [
        `Tu es un expert en ${stripEmDashes(checklist.title)}.`,
        "",
        `Crée un fichier Markdown (par exemple checklist-${checklist.slug}.md) contenant la checklist ci-dessous, puis vérifie et applique chaque point sur le projet. À chaque fois que tu termines un point, coche immédiatement la case correspondante (- [x]) dans le fichier Markdown.`,
        "",
        `# ${stripEmDashes(checklist.title)} (${stripEmDashes(categoryName)})`,
        "",
        stripEmDashes(checklist.summary),
        "",
        ...itemsLines,
        "",
        "Assure-toi de cocher chaque case au fur et à mesure que tu finis chaque point et de me faire un résumé à la fin.",
      ].join("\n");
    }

    return [
      `You are an expert in ${stripEmDashes(checklist.title)}.`,
      "",
      `Create a Markdown file (for example checklist-${checklist.slug}.md) containing the checklist below, then check and implement each item on the project. Every time you finish an item, immediately check off its box (- [x]) in the Markdown file.`,
      "",
      `# ${stripEmDashes(checklist.title)} (${stripEmDashes(categoryName)})`,
      "",
      stripEmDashes(checklist.summary),
      "",
      ...itemsLines,
      "",
      "Make sure to check off each box as soon as you finish it and provide a summary when you are done.",
    ].join("\n");
  }, [checklist, categoryName, checked, lang]);

  const handleCopyPrompt = async () => {
    showFeedback((await copyText(buildAiPrompt())) ? "copied" : "error");
  };

  const done = checked.size;
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;

  const goToItem = useCallback(
    (next: number) => setCurrentIndex(Math.max(0, Math.min(total - 1, next))),
    [total],
  );

  useEffect(() => {
    if (focusMode) checkboxRefs.current[currentIndex]?.focus();
  }, [focusMode, currentIndex]);

  useEffect(() => {
    if (!focusMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.isContentEditable ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          (target.tagName === "INPUT" &&
            (target as HTMLInputElement).type !== "checkbox"))
      ) {
        return;
      }
      if (e.key === "j" || e.key === "ArrowRight") {
        e.preventDefault();
        goToItem(currentIndex + 1);
      } else if (e.key === "k" || e.key === "ArrowLeft") {
        e.preventDefault();
        goToItem(currentIndex - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [focusMode, currentIndex, goToItem]);

  const toggleFocusMode = () => {
    if (!focusMode) {
      const firstUnchecked = checklist.items.findIndex((_, i) => !checked.has(i));
      setCurrentIndex(firstUnchecked === -1 ? 0 : firstUnchecked);
      setFocusMode(true);
    } else {
      setFocusMode(false);
    }
  };

  const renderItem = (item: Checklist["items"][number], idx: number, compact = false) => {
    const isChecked = checked.has(idx);
    const titleId = `item-title-${idx}`;
    const descId = `item-desc-${idx}`;
    const showGroup = idx === 0 || item.group !== checklist.items[idx - 1].group;

    return (
      <div key={idx}>
        {!compact && showGroup && item.group && (
          <p className="pb-3 pt-8 text-xs font-bold uppercase tracking-wider text-accent-ink first:pt-0">
            {item.group}
          </p>
        )}
        <div
          className={cn(
            "border-b border-line last:border-b-0",
            compact ? "py-6" : "py-7 sm:py-8 first:pt-2 last:pb-2",
          )}
        >
          <label
            htmlFor={`check-${idx}`}
            className="group/item -mx-3 flex cursor-pointer items-start gap-4 sm:gap-5 rounded-2xl p-3 sm:p-4 transition-colors hover:bg-surface-muted/60 focus-within:ring-2 focus-within:ring-focus"
          >
            <input
              ref={(node) => {
                checkboxRefs.current[idx] = node;
              }}
              id={`check-${idx}`}
              type="checkbox"
              checked={isChecked}
              onChange={() => toggle(idx)}
              aria-labelledby={titleId}
              aria-describedby={descId}
              className="peer sr-only"
            />
            <span
              aria-hidden="true"
              className={cn(
                "mt-0.5 flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-150",
                isChecked
                  ? "border-fg bg-accent text-accent-fg shadow-[0_2px_8px_rgba(24,29,26,0.25)]"
                  : "border-fg/75 bg-surface text-transparent shadow-[0_2px_8px_rgba(0,0,0,0.2),inset_0_1px_2px_rgba(0,0,0,0.1)] group-hover/item:border-fg group-hover/item:shadow-[0_4px_12px_rgba(0,0,0,0.28)]",
              )}
            >
              <Icon
                name="Check"
                size={20}
                strokeWidth={3.25}
                className={isChecked ? "text-accent-fg" : "opacity-0"}
              />
            </span>
            <span className="min-w-0 flex-1">
              <span
                id={titleId}
                className={cn(
                  "block font-bold leading-snug transition-colors",
                  compact ? "text-2xl" : "text-xl sm:text-[1.35rem]",
                  isChecked ? "text-fg-muted line-through" : "text-fg",
                )}
              >
                {item.title}
              </span>
              <span
                id={descId}
                className={cn(
                  "mt-2.5 block leading-[1.75] transition-colors",
                  compact ? "text-lg" : "text-base sm:text-[1.0625rem]",
                  isChecked ? "text-fg-muted" : "text-fg-soft",
                )}
              >
                {item.description}
              </span>
              {item.tip && !isChecked && (
                <span className="mt-3.5 flex items-start gap-2.5 rounded-xl border border-warning-fg/25 bg-warning-bg px-4 py-3 text-sm sm:text-[0.9375rem] leading-relaxed text-warning-fg">
                  <Icon name="Clock" size={16} className="mt-0.5 shrink-0" />
                  <span>{item.tip}</span>
                </span>
              )}
            </span>
          </label>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-[85vh]">
      <div className="page-header-gradient pb-4 pt-7 sm:pt-9">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <nav aria-label="Breadcrumb" className="mb-5">
            <a
              href={`#/${checklist.category}`}
              className="inline-flex items-center gap-2 rounded-md border border-accent/25 bg-surface/85 px-3 py-1.5 text-sm font-semibold text-fg transition-colors hover:border-accent hover:text-accent-ink"
            >
              <Icon name="ArrowLeft" size={16} className="text-accent-ink" />
              {categoryName}
            </a>
          </nav>

          {/* Compact Laws-of-UX inspired summary & progress card with Terracotta accent bar */}
          <section
            aria-label={checklist.title}
            className="animate-fade-in-up rounded-lg border border-line-strong border-t-[4px] border-t-accent bg-surface p-6 shadow-[0_2px_10px_rgb(24_29_26_/_0.05)] sm:p-8"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border border-accent/35 bg-accent text-accent-fg shadow-sm">
                <Icon name={checklist.icon} size={28} strokeWidth={1.9} />
              </span>

              <div className="min-w-0 flex-1">
                {tags.length > 0 && (
                  <div className="mb-2.5 flex flex-wrap items-center gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag.id}
                        className="rounded-md border border-accent/35 bg-accent-soft px-3 py-1 text-xs sm:text-sm font-bold text-accent-ink"
                      >
                        {tag.name[lang]}
                      </span>
                    ))}
                  </div>
                )}

                <h1 className="text-2xl font-extrabold tracking-tight text-accent sm:text-3xl lg:text-4xl">
                  {checklist.title}
                </h1>

                <p className="mt-3 max-w-4xl text-base leading-relaxed text-fg-soft sm:text-lg">
                  {checklist.summary}
                </p>
              </div>
            </div>

            {/* Progress & quick actions bar inside the header card */}
            <div className="mt-6 border-t border-line pt-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="audit-num text-2xl font-extrabold tracking-tight text-fg sm:text-3xl">
                    {done} <span className="text-lg font-semibold text-fg-muted">{t("of")} {total}</span>
                  </span>
                  <span className="audit-num rounded-md border border-accent/30 bg-accent-soft px-2.5 py-0.5 text-xs font-bold text-accent-ink">
                    {percent}%
                  </span>
                  {done === total && (
                    <span className="rounded-md bg-success-bg px-3 py-1 text-xs font-bold text-success-fg">
                      {t("allCompleted")}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2" data-no-print>
                  <button
                    type="button"
                    aria-pressed={focusMode}
                    onClick={toggleFocusMode}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors",
                      focusMode
                        ? "border-accent bg-accent text-accent-fg shadow-sm"
                        : "border-line-strong bg-canvas text-fg hover:border-accent hover:text-accent-ink",
                    )}
                  >
                    <Icon name={focusMode ? "ListChecks" : "Crosshair"} size={16} />
                    {focusMode ? t("listMode") : t("focusMode")}
                  </button>
                  {done > 0 &&
                    (confirmReset ? (
                      <span className="inline-flex items-center gap-2.5 rounded-lg border border-line-strong bg-canvas px-4 py-2 text-xs font-semibold text-fg">
                        {t("resetConfirm")}
                        <button
                          type="button"
                          onClick={() => {
                            setChecked(new Set());
                            setConfirmReset(false);
                          }}
                          className="font-bold text-accent-ink underline"
                        >
                          {t("confirmReset")}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmReset(false)}
                          className="text-fg-muted underline hover:text-fg"
                        >
                          {t("cancel")}
                        </button>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmReset(true)}
                        className="rounded-lg border border-line-strong bg-canvas px-4 py-2 text-sm font-semibold text-fg-soft transition-colors hover:bg-surface-muted hover:text-fg"
                      >
                        {t("reset")}
                      </button>
                    ))}
                </div>
              </div>

              <div
                role="progressbar"
                aria-label={t("checklistProgressLabel")}
                aria-valuenow={percent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuetext={`${done} ${t("of")} ${total}`}
                className="mt-4 h-3 w-full overflow-hidden rounded-full border border-line bg-surface-muted"
              >
                <div
                  className="h-full rounded-full bg-accent transition-[width] duration-300"
                  style={{ width: `${percent}%` }}
                />
              </div>
              <p className="sr-only" role="status" aria-live="polite">
                {`${done} ${t("of")} ${total}`}
              </p>
            </div>
          </section>
        </div>
      </div>

      {/* Main body + well-spaced sidebar — full width */}
      <div className="mx-auto w-full max-w-[1440px] px-4 pb-16 pt-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Main checklist card */}
          <div className="lg:col-span-8 xl:col-span-9 rounded-lg border border-line-strong bg-surface p-6 sm:p-10">
            {focusMode && checklist.items[currentIndex] ? (
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-accent-ink" role="status" aria-live="polite">
                  {t("controlOf")
                    .replace("{current}", String(currentIndex + 1))
                    .replace("{total}", String(total))}
                </p>
                <div className="mt-4">{renderItem(checklist.items[currentIndex], currentIndex, true)}</div>
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-6" data-no-print>
                  <button
                    type="button"
                    onClick={() => goToItem(currentIndex - 1)}
                    disabled={currentIndex === 0}
                    className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-canvas px-4 py-2.5 text-sm font-semibold text-fg hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Icon name="ArrowLeft" size={16} />
                    {t("previousItem")}
                  </button>
                  <button
                    type="button"
                    onClick={() => goToItem(currentIndex + 1)}
                    disabled={currentIndex === total - 1}
                    className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-canvas px-4 py-2.5 text-sm font-semibold text-fg hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {t("nextItem")}
                    <Icon name="ArrowRight" size={16} />
                  </button>
                </div>
                <p className="mt-4 text-center text-xs text-fg-muted">{t("focusModeHint")}</p>
              </div>
            ) : (
              <div>{checklist.items.map((item, idx) => renderItem(item, idx))}</div>
            )}
          </div>

          {/* Sidebar widgets */}
          <aside className="space-y-6 lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24" aria-label={t("exportTools")}>
            <div className="rounded-lg border border-line-strong border-t-[3px] border-t-accent bg-card p-6" data-no-print>
              <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-accent-ink">
                {t("exportTools")}
              </h2>
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-accent bg-accent px-5 py-3 text-sm font-bold text-accent-fg shadow-sm transition-colors hover:bg-accent-ink hover:border-accent-ink"
                >
                  <Icon name={feedback === "copied" ? "Check" : "Sparkles"} size={18} />
                  {feedback === "copied" ? t("copiedToClipboard") : t("copyPlainText")}
                </button>
              </div>
              <p className="sr-only" role="status" aria-live="polite">
                {feedback === "copied"
                  ? t("copiedToClipboard")
                  : feedback === "error"
                    ? t("copyFailed")
                    : ""}
              </p>
              {feedback === "error" && (
                <p className="mt-3 rounded-lg border-l-2 border-warning-fg bg-warning-bg px-3.5 py-2.5 text-sm font-medium text-warning-fg">
                  {t("copyFailed")}
                </p>
              )}
            </div>

            {related.length > 0 && (
              <div className="rounded-lg border border-line-strong border-t-[3px] border-t-accent/70 bg-card p-6" data-no-print>
                <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-accent-ink">
                  {t("related")}
                </h2>
                <ul className="divide-y divide-line-strong/60">
                  {related.map((rel) => {
                    const relCatName = categoryLabels[lang][rel.category]?.name;
                    return (
                      <li key={`${rel.category}-${rel.slug}`}>
                        <a
                          href={`#/${rel.category}/${rel.slug}`}
                          className="group block py-3.5 text-base font-semibold leading-snug text-fg transition-colors hover:text-accent-ink"
                        >
                          <span className="group-hover:underline">{rel.title}</span>
                          {relCatName && (
                            <span className="mt-1 block font-mono text-xs font-medium uppercase tracking-wider text-fg-muted">
                              {relCatName}
                            </span>
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
