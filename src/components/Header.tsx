import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { CATEGORIES } from "../types";
import { useLanguage } from "../i18n/LanguageContext";
import { useRouter } from "../router";
import { useTheme } from "../hooks/useTheme";
import { cn } from "../lib/utils";

interface HeaderProps {
  onOpenSearch: () => void;
}

export function Header({ onOpenSearch }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [browseOpen, setBrowseOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const browseRef = useRef<HTMLDivElement>(null);
  const browseTriggerRef = useRef<HTMLButtonElement>(null);
  const { lang, setLang, t, categoryLabel, checklistsByCategory } = useLanguage();
  const { route } = useRouter();
  const { theme, toggleTheme } = useTheme();

  const isHome = route.segments.length === 0;
  const isBrowseActive =
    route.segments[0] === "browse" ||
    (route.segments.length >= 1 && CATEGORIES.some((c) => c.id === route.segments[0]));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!browseOpen && !mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (browseOpen) {
          setBrowseOpen(false);
          browseTriggerRef.current?.focus();
        }
        if (mobileMenuOpen) setMobileMenuOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (browseOpen && !browseRef.current?.contains(e.target as Node)) {
        setBrowseOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [browseOpen, mobileMenuOpen]);

  const toggleLang = () => setLang(lang === "en" ? "fr" : "en");
  const closeMenus = () => {
    setBrowseOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-200",
        scrolled
          ? "border-b border-line bg-canvas/92 backdrop-blur-md shadow-[0_2px_12px_rgb(24_29_26_/_0.05)]"
          : "border-b border-transparent bg-[rgb(var(--hero-from)_/_0.92)]",
      )}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between gap-3 sm:gap-5 py-4">
          {/* Left: logo + transparent search bar */}
          <div className="flex min-w-0 flex-1 md:flex-initial items-center gap-3 sm:gap-5">
            <a
              href="#/"
              onClick={closeMenus}
              className="group flex shrink-0 items-center gap-2.5 rounded-lg transition-transform active:scale-95"
              aria-label="SecureList — home"
            >
              <span className="flex h-10 w-10 items-center justify-center text-accent transition-transform group-hover:scale-105">
                <Logo size={28} className="text-accent" />
              </span>
              <span className="text-xl font-bold tracking-tight text-fg">
                SecureList
              </span>
            </a>

            <div className="relative hidden sm:block sm:w-60 md:w-64 lg:w-80 xl:w-96">
              <label htmlFor="header-search" className="sr-only">
                {t("searchChecklists")}
              </label>
              <Icon
                name="Search"
                size={18}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-fg/70"
              />
              <input
                id="header-search"
                type="search"
                readOnly
                value=""
                onClick={onOpenSearch}
                onFocus={(e) => {
                  e.target.blur();
                  onOpenSearch();
                }}
                placeholder={t("searchChecklists")}
                className="h-11 w-full cursor-pointer rounded-xl border border-fg/20 bg-transparent pl-11 pr-14 text-base text-fg placeholder:text-fg/65 transition-all hover:border-fg/35 hover:bg-fg/5 focus:border-accent focus:ring-2 focus:ring-focus/30"
              />
              <kbd
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 hidden lg:inline-flex items-center rounded-md border border-fg/20 bg-transparent px-2 py-0.5 font-mono text-xs font-medium text-fg/70"
              >
                Ctrl K
              </kbd>
            </div>
          </div>

          {/* Center: Home / Browse transparent pill with active indicator */}
          <nav aria-label="Primary" className="hidden md:flex items-center">
            <div
              ref={browseRef}
              className="relative flex items-center gap-1 rounded-xl border border-fg/20 bg-transparent p-1"
            >
              <a
                href="#/"
                onClick={closeMenus}
                aria-current={isHome ? "page" : undefined}
                className={cn(
                  "rounded-lg px-4 py-2 text-sm font-semibold transition-colors",
                  isHome
                    ? "bg-fg/10 font-bold text-fg"
                    : "text-fg/80 hover:bg-fg/5 hover:text-fg",
                )}
              >
                {t("home")}
              </a>
              <button
                ref={browseTriggerRef}
                type="button"
                onClick={() => setBrowseOpen((v) => !v)}
                aria-expanded={browseOpen}
                aria-haspopup="true"
                aria-controls="browse-categories-menu"
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition-colors",
                  browseOpen || isBrowseActive
                    ? "bg-fg/10 font-bold text-fg"
                    : "text-fg/80 hover:bg-fg/5 hover:text-fg",
                )}
              >
                {t("browse")}
                <Icon
                  name="ChevronDown"
                  size={15}
                  className={cn("transition-transform", browseOpen && "rotate-180")}
                />
              </button>

              {browseOpen && (
                <div
                  id="browse-categories-menu"
                  className="absolute left-1/2 top-[calc(100%+1rem)] z-50 w-[720px] max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-2xl border border-line-strong bg-surface p-5 shadow-[0_24px_60px_rgb(0_0_0_/_0.22)]"
                >
                  <div className="mb-4 flex items-center justify-between border-b border-line px-2 pb-3.5">
                    <span className="text-sm font-bold text-fg">
                      {t("securityCompliance")}
                    </span>
                    <a
                      href="#/browse"
                      onClick={closeMenus}
                      className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-soft"
                    >
                      {t("browseAllChecklists")}
                      <Icon name="ArrowRight" size={14} />
                    </a>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {CATEGORIES.map((cat) => {
                      const count = (checklistsByCategory[cat.id] ?? []).length;
                      const label = categoryLabel(cat.id);
                      return (
                        <a
                          key={cat.id}
                          href={`#/${cat.id}`}
                          onClick={closeMenus}
                          className="group/item flex flex-col rounded-xl border border-transparent p-3 transition-colors hover:border-line hover:bg-surface-muted/70"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate text-sm font-semibold text-fg group-hover/item:text-accent-ink">
                              {label.name}
                            </span>
                            <span className="audit-num shrink-0 rounded-full bg-surface-muted px-2 py-0.5 text-xs font-semibold text-fg-soft">
                              {count}
                            </span>
                          </div>
                          <p className="mt-1 line-clamp-1 text-xs text-fg-muted">
                            {label.tagline}
                          </p>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Right: search trigger (mobile), theme toggle, language, GitHub, mobile menu */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={t("searchChecklists")}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-fg/20 bg-transparent text-fg transition-colors hover:bg-fg/5 sm:hidden"
            >
              <Icon name="Search" size={18} />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? lang === "fr"
                    ? "Passer au thème clair"
                    : "Switch to light theme"
                  : lang === "fr"
                    ? "Passer au thème sombre"
                    : "Switch to dark theme"
              }
              title={theme === "dark" ? "Light" : "Dark"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-fg/20 bg-transparent text-fg transition-colors hover:bg-fg/5"
            >
              <Icon name={theme === "dark" ? "Sun" : "Moon"} size={18} />
            </button>

            <button
              type="button"
              onClick={toggleLang}
              aria-label={t("switchLanguageLabel")}
              aria-pressed={lang === "fr" ? "true" : "false"}
              className="inline-flex h-10 items-center justify-center rounded-xl border border-fg/20 bg-transparent px-3.5 text-sm font-bold text-fg transition-colors hover:bg-fg/5"
            >
              {lang === "en" ? "EN" : "FR"}
            </button>

            <a
              href="https://github.com/HE11032006/SecureList"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex h-10 items-center rounded-xl border border-accent/40 bg-accent/80 px-5 text-sm font-bold text-accent-fg transition-colors hover:bg-accent active:scale-[0.98]"
              aria-label="SecureList on GitHub"
            >
              GitHub
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={t("toggleMenu")}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-fg/20 bg-transparent text-fg transition-colors hover:bg-fg/5 md:hidden"
            >
              <Icon name={mobileMenuOpen ? "X" : "Menu"} size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label={t("toggleMenu")}
          className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-line bg-canvas py-4 md:hidden"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => {
                  closeMenus();
                  onOpenSearch();
                }}
                className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-left text-base font-medium text-fg-soft transition-colors hover:bg-surface-muted hover:text-fg"
              >
                <Icon name="Search" size={18} className="text-fg-muted" />
                {t("searchChecklists")}
              </button>
              <a
                href="#/"
                onClick={closeMenus}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-4 py-3 text-base font-semibold hover:bg-surface-muted",
                  isHome ? "bg-surface-muted text-accent-ink" : "text-fg",
                )}
              >
                <Icon name="Home" size={20} className="text-accent-ink" />
                {t("home")}
              </a>
              <a
                href="#/browse"
                onClick={closeMenus}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold text-fg hover:bg-surface-muted"
              >
                <span className="flex items-center gap-3">
                  <Icon name="Grid3x3" size={20} className="text-accent-ink" />
                  {t("browseAll")}
                </span>
                <Icon name="ArrowRight" size={16} className="text-fg-muted" />
              </a>
              <a
                href="https://github.com/HE11032006/SecureList"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenus}
                className="mt-1 flex items-center justify-center rounded-xl border border-accent/40 bg-accent/80 px-4 py-3 text-base font-bold text-accent-fg"
              >
                GitHub
              </a>
            </div>

            <p className="px-4 pb-2 pt-5 text-xs font-bold uppercase tracking-wider text-fg-muted">
              {t("categories")}
            </p>
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {CATEGORIES.map((cat) => {
                const label = categoryLabel(cat.id);
                return (
                  <a
                    key={cat.id}
                    href={`#/${cat.id}`}
                    onClick={closeMenus}
                    className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-fg-soft hover:bg-surface-muted hover:text-fg"
                  >
                    <span className="flex items-center gap-3 truncate">
                      <Icon name={cat.icon} size={17} className="shrink-0 text-accent-ink" />
                      <span className="truncate">{label.name}</span>
                    </span>
                    <span className="audit-num ml-2 shrink-0 text-xs font-semibold text-fg-muted">
                      {(checklistsByCategory[cat.id] ?? []).length}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
