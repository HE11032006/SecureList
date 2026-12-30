import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { useLanguage } from "../i18n/LanguageContext";
import { usePreferences, type Contrast, type Motion, type TextSize } from "../hooks/usePreferences";
import { cn } from "../lib/utils";

function SegmentedOption<T extends string>({
  name,
  value,
  current,
  label,
  onChange,
}: {
  name: string;
  value: T;
  current: T;
  label: string;
  onChange: (value: T) => void;
}) {
  return (
    <label
      className={cn(
        "flex-1 cursor-pointer rounded-full border px-3 py-1.5 text-center text-sm font-medium transition-colors focus-within:ring-2 focus-within:ring-focus focus-within:ring-offset-2",
        current === value
          ? "border-fg bg-fg text-surface"
          : "border-line bg-surface text-fg-soft hover:bg-surface-muted",
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={current === value}
        onChange={() => onChange(value)}
        className="sr-only"
      />
      {label}
    </label>
  );
}

export function DisplayPreferences() {
  const { t } = useLanguage();
  const prefs = usePreferences();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={t("togglePreferences")}
        title={t("togglePreferences")}
        className={cn(
          "inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors",
          open
            ? "border-fg bg-fg text-surface"
            : "border-line bg-surface text-fg-soft hover:border-line-strong hover:bg-surface-muted",
        )}
      >
        <Icon name="SlidersHorizontal" size={16} />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={t("togglePreferences")}
          className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-72 rounded-2xl border border-line bg-surface p-4 shadow-[0_16px_40px_rgb(var(--ink)/0.12)]"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-fg">{t("togglePreferences")}</h2>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
              aria-label={t("close")}
              className="rounded-full p-1 text-fg-muted hover:bg-surface-muted hover:text-fg"
            >
              <Icon name="X" size={16} />
            </button>
          </div>

          <div className="space-y-4">
            <fieldset>
              <legend className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-fg-muted">
                {t("textSize")}
              </legend>
              <div className="flex gap-1.5">
                <SegmentedOption<TextSize>
                  name="text-size"
                  value="normal"
                  current={prefs.textSize}
                  label={t("textSizeNormal")}
                  onChange={prefs.setTextSize}
                />
                <SegmentedOption<TextSize>
                  name="text-size"
                  value="large"
                  current={prefs.textSize}
                  label={t("textSizeLarge")}
                  onChange={prefs.setTextSize}
                />
                <SegmentedOption<TextSize>
                  name="text-size"
                  value="xlarge"
                  current={prefs.textSize}
                  label={t("textSizeXLarge")}
                  onChange={prefs.setTextSize}
                />
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-fg-muted">
                {t("contrast")}
              </legend>
              <div className="flex gap-1.5">
                <SegmentedOption<Contrast>
                  name="contrast"
                  value="normal"
                  current={prefs.contrast}
                  label={t("contrastNormal")}
                  onChange={prefs.setContrast}
                />
                <SegmentedOption<Contrast>
                  name="contrast"
                  value="high"
                  current={prefs.contrast}
                  label={t("contrastHigh")}
                  onChange={prefs.setContrast}
                />
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-fg-muted">
                {t("motion")}
              </legend>
              <div className="flex gap-1.5">
                <SegmentedOption<Motion>
                  name="motion"
                  value="system"
                  current={prefs.motion}
                  label={t("motionSystem")}
                  onChange={prefs.setMotion}
                />
                <SegmentedOption<Motion>
                  name="motion"
                  value="reduce"
                  current={prefs.motion}
                  label={t("motionReduce")}
                  onChange={prefs.setMotion}
                />
              </div>
            </fieldset>
          </div>

          <button
            type="button"
            onClick={prefs.reset}
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-fg-muted hover:text-fg hover:underline"
          >
            <Icon name="RotateCcw" size={13} />
            {t("resetPreferences")}
          </button>
        </div>
      )}
    </div>
  );
}
