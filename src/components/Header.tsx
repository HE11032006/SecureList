import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { CATEGORIES } from "../types";
import { navigateTo } from "../router";

interface HeaderProps {
  onSearch: (query: string) => void;
  searchQuery: string;
}

export function Header({ onSearch, searchQuery }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goHome = () => {
    onSearch("");
    navigateTo("/");
    setMobileMenuOpen(false);
  };

  const goToCategory = (id: string) => {
    onSearch("");
    navigateTo(`/${id}`);
    setMobileMenuOpen(false);
  };

  const goToBrowse = () => {
    onSearch("");
    navigateTo("/browse");
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-ink-200/80 shadow-sm"
          : "bg-white/40 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <button
            onClick={goHome}
            className="flex items-center gap-2.5 group shrink-0"
            aria-label="SecureList home"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink-900 text-white transition-transform group-hover:scale-105 group-active:scale-95">
              <Icon name="Shield" size={18} strokeWidth={2.25} />
            </div>
            <span className="text-[15px] font-semibold tracking-tight text-ink-900">
              SecureList
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => goToCategory(cat.id)}
                className="px-3 py-1.5 text-[13px] font-medium text-ink-600 hover:text-ink-900 hover:bg-ink-100 rounded-md transition-colors"
              >
                {cat.name}
              </button>
            ))}
            <button
              onClick={goToBrowse}
              className="px-3 py-1.5 text-[13px] font-medium text-ink-600 hover:text-ink-900 hover:bg-ink-100 rounded-md transition-colors"
            >
              Browse
            </button>
          </nav>

          {/* Search */}
          <div className="flex items-center gap-2">
            <div
              className={`relative hidden sm:block transition-all duration-300 ${
                searchFocused ? "w-64" : "w-44"
              }`}
            >
              <Icon
                name="Search"
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  onSearch(e.target.value);
                  if (e.target.value && window.location.hash !== "#/browse") {
                    navigateTo("/browse");
                  }
                }}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                placeholder="Search checklists..."
                className="w-full rounded-lg border border-ink-200 bg-ink-50/60 py-1.5 pl-9 pr-3 text-[13px] text-ink-900 placeholder:text-ink-400 outline-none transition-all focus:border-ink-400 focus:bg-white focus:ring-2 focus:ring-ink-900/5"
              />
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex h-9 w-9 items-center justify-center rounded-lg text-ink-700 hover:bg-ink-100 transition-colors"
              aria-label="Toggle menu"
            >
              <Icon name={mobileMenuOpen ? "X" : "Menu"} size={20} />
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <div className="sm:hidden pb-3">
          <div className="relative">
            <Icon
              name="Search"
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearch(e.target.value);
                if (e.target.value && window.location.hash !== "#/browse") {
                  navigateTo("/browse");
                }
              }}
              placeholder="Search checklists..."
              className="w-full rounded-lg border border-ink-200 bg-ink-50/60 py-2 pl-9 pr-3 text-[13px] text-ink-900 placeholder:text-ink-400 outline-none transition-all focus:border-ink-400 focus:bg-white focus:ring-2 focus:ring-ink-900/5"
            />
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-ink-200 bg-white animate-fade-in">
          <nav className="mx-auto max-w-6xl px-4 py-3 flex flex-col gap-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => goToCategory(cat.id)}
                className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-ink-100 rounded-lg transition-colors text-left"
              >
                <Icon name={cat.icon} size={18} className="text-ink-500" />
                {cat.name}
              </button>
            ))}
            <button
              onClick={goToBrowse}
              className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-ink-100 rounded-lg transition-colors text-left"
            >
              <Icon name="Grid3x3" size={18} className="text-ink-500" />
              Browse all
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
