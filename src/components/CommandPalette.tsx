import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useEffectEvent } from "../lib/useEffectEvent";
import { Icon } from "./Icon";
import { CATEGORIES } from "../types";
import { navigateTo } from "../router";
import { useLanguage } from "../i18n/LanguageContext";
import { getCategoryTone, type Tone } from "../lib/tones";
import { cn } from "../lib/utils";

interface PaletteItem {
  id: string;
  kind: "category" | "checklist";
  title: string;
  subtitle: string;
  href: string;
  icon: string;
  tone: Tone;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const { t, allChecklists, categoryLabel } = useLanguage();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const close = useEffectEvent(onClose);

  const results = useMemo<PaletteItem[]>(() => {
    const q = query.trim().toLowerCase();
    const categories: PaletteItem[] = CATEGORIES.filter((cat) => {
      const label = categoryLabel(cat.id);
      return (
        !q ||
        label.name.toLowerCase().includes(q) ||
        label.tagline.toLowerCase().includes(q)
      );
    })
      .slice(0, q ? 4 : 3)
      .map((cat) => {
        const label = categoryLabel(cat.id);
        return {
          id: `cat:${cat.id}`,
          kind: "category",
          title: label.name,
          subtitle: label.tagline,
          href: `/${cat.id}`,
          icon: cat.icon,
          tone: getCategoryTone(cat.id),
        };
      });

    const checklists: PaletteItem[] = allChecklists
      .filter((cl) => {
        if (!q) return true;
        return (
          cl.title.toLowerCase().includes(q) ||
          cl.summary.toLowerCase().includes(q) ||
          categoryLabel(cl.category).name.toLowerCase().includes(q) ||
          cl.items.some(
            (item) =>
              item.title.toLowerCase().includes(q) ||
              item.description.toLowerCase().includes(q),
          )
        );
      })
      .slice(0, q ? 10 : 6)
      .map((cl) => ({
        id: `cl:${cl.category}:${cl.slug}`,
        kind: "checklist",
        title: cl.title,
        subtitle: categoryLabel(cl.category).name,
        href: `/${cl.category}/${cl.slug}`,
        icon: cl.icon,
        tone: getCategoryTone(cl.category),
      }));

    return [...categories, ...checklists];
  }, [query, allChecklists, categoryLabel]);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setQuery("");
    setActiveIndex(0);
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      cancelAnimationFrame(frame);
      previousFocusRef.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const select = useCallback(
    (item: PaletteItem | undefined) => {
      if (!item) return;
      close();
      navigateTo(item.href);
    },
    [close],
  );

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (results.length) setActiveIndex((i) => (i + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (results.length) setActiveIndex((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveIndex(Math.max(0, results.length - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      select(results[activeIndex]);
    } else if (e.key === "Tab") {
      // Keep focus inside the dialog (input <-> close button).
      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
        'input, button:not([disabled])',
      );
      if (!focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  if (!open) return null;

  const activeId = results[activeIndex] ? `palette-option-${activeIndex}` : undefined;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center bg-[#181D1A]/55 px-4 pt-[10vh]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={t("commandPaletteTitle")}
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-line-strong bg-surface shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
      >
        <div className="flex items-center gap-3.5 border-b border-line px-5 py-4 sm:px-6 sm:py-5">
          <Icon name="Search" size={20} className="shrink-0 text-sage" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-listbox"
            aria-autocomplete="list"
            aria-activedescendant={activeId}
            aria-label={t("commandPaletteTitle")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKeyDown}
            placeholder={t("searchChecklists")}
            className="w-full bg-transparent text-lg text-fg placeholder:text-fg-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={close}
            aria-label={t("close")}
            className="shrink-0 rounded-lg border border-line bg-surface-muted px-2.5 py-1 text-xs font-semibold text-fg-soft hover:text-fg"
          >
            Esc
          </button>
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {t("resultsCount").replace("{count}", String(results.length))}
        </p>

        {results.length > 0 ? (
          <ul
            id="palette-listbox"
            role="listbox"
            aria-label={t("commandPaletteTitle")}
            className="max-h-[58vh] space-y-1 overflow-y-auto p-3 sm:p-4"
          >
            {results.map((item, i) => {
              const isActive = i === activeIndex;
              const showCategoryHeading =
                i === 0 || results[i - 1].kind !== item.kind;
              return (
                <li key={item.id}>
                  {showCategoryHeading && (
                    <p className="px-3 pb-1.5 pt-2.5 text-xs font-bold uppercase tracking-wider text-fg-muted">
                      {item.kind === "category"
                        ? t("commandCategories")
                        : t("commandChecklists")}
                    </p>
                  )}
                  <div
                    id={`palette-option-${i}`}
                    role="option"
                    aria-selected={isActive}
                    onMouseEnter={() => setActiveIndex(i)}
                    onClick={() => select(item)}
                    className={cn(
                      "flex cursor-pointer items-center gap-3.5 rounded-xl px-3.5 py-3 transition-colors",
                      isActive ? "bg-surface-muted" : "hover:bg-surface-muted/60",
                    )}
                  >
                    <span
                      data-tone={item.tone}
                      className="tone-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line"
                    >
                      <Icon name={item.icon} size={19} className="text-sage" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-base font-semibold text-fg">
                        {item.title}
                      </span>
                      <span className="block truncate text-sm text-fg-muted">
                        {item.subtitle}
                      </span>
                    </span>
                    <Icon name="ArrowRight" size={16} className="shrink-0 text-fg-muted" />
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="px-6 py-12 text-center text-base text-fg-muted">
            {t("commandEmpty")}
          </p>
        )}

        <div className="border-t border-line bg-card px-5 py-3 text-xs font-medium text-fg-soft">
          {t("commandHint")}
        </div>
      </div>
    </div>
  );
}
