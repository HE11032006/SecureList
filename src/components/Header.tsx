import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { CATEGORIES } from "../types";
import { navigateTo } from "../router";
import { Menu, MenuItem } from "./ui/navbar-menu";
import { checklistsByCategory } from "../data";

interface HeaderProps {
  onSearch: (query: string) => void;
  searchQuery: string;
}

export function Header({ onSearch, searchQuery }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goHome = () => {
    onSearch("");
    navigateTo("/");
    setActiveMenu(null);
    setMobileMenuOpen(false);
  };

  const goToCategory = (id: string) => {
    onSearch("");
    navigateTo(`/${id}`);
    setActiveMenu(null);
    setMobileMenuOpen(false);
  };

  const goToBrowse = () => {
    onSearch("");
    navigateTo("/browse");
    setActiveMenu(null);
    setMobileMenuOpen(false);
  };

  const goToChecklist = (category: string, slug: string) => {
    onSearch("");
    navigateTo(`/${category}/${slug}`);
    setActiveMenu(null);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-[#fbfaf6]/90 backdrop-blur-md border-b border-neutral-200/60 shadow-sm"
          : "bg-[#fbfaf6] border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <button
            onClick={goHome}
            className="flex items-center gap-2.5 group shrink-0"
            aria-label="SecureList home"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900 text-white transition-transform group-hover:scale-105 group-active:scale-95 shadow-sm">
              <Icon name="Shield" size={18} strokeWidth={2.25} />
            </div>
            <span className="text-[16px] font-bold tracking-tight text-neutral-900">
              SecureList
            </span>
          </button>

          {/* Desktop Aceternity Navbar Menu */}
          <div className="hidden md:flex items-center">
            <Menu setActive={setActiveMenu} className="bg-transparent">
              <button
                onClick={goHome}
                className="text-[14px] font-medium text-neutral-700 hover:text-neutral-950 transition-colors px-2 py-1"
              >
                Home
              </button>

              <MenuItem setActive={setActiveMenu} active={activeMenu} item="Browse">
                <div className="w-[520px] p-2">
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-neutral-100">
                    <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Explore Categories
                    </span>
                    <button
                      onClick={goToBrowse}
                      className="text-xs font-medium text-neutral-900 hover:underline flex items-center gap-1"
                    >
                      Browse all checklists <Icon name="ArrowRight" size={12} />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {CATEGORIES.map((cat) => {
                      const count = (checklistsByCategory[cat.id] ?? []).length;
                      const topItems = (checklistsByCategory[cat.id] ?? []).slice(0, 2);
                      return (
                        <div
                          key={cat.id}
                          onClick={() => goToCategory(cat.id)}
                          className="group/item flex flex-col p-3 rounded-xl hover:bg-neutral-50 border border-transparent hover:border-neutral-200/60 transition-all cursor-pointer text-left"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-neutral-100 text-neutral-800 group-hover/item:bg-neutral-900 group-hover/item:text-white transition-colors">
                                <Icon name={cat.icon} size={15} />
                              </div>
                              <span className="text-sm font-semibold text-neutral-900">
                                {cat.name}
                              </span>
                            </div>
                            <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600">
                              {count}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-neutral-500 line-clamp-1">
                            {cat.tagline}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </MenuItem>
            </Menu>
          </div>

          {/* Right Side: Search */}
          <div className="flex items-center gap-3">
            <div className="relative">
              {searchOpen ? (
                <div className="flex items-center gap-2 animate-fade-in">
                  <div className="relative w-64 sm:w-80">
                    <Icon
                      name="Search"
                      size={15}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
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
                      autoFocus
                      placeholder="Search checklists..."
                      className="w-full rounded-full border border-neutral-300 bg-white py-2 pl-9 pr-8 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none transition-all focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/5 shadow-sm"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => onSearch("")}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
                      >
                        <Icon name="X" size={14} />
                      </button>
                    )}
                  </div>
                  <button
                    onClick={() => setSearchOpen(false)}
                    className="text-xs font-medium text-neutral-500 hover:text-neutral-900 px-2 py-1 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setSearchOpen(true);
                    if (window.location.hash !== "#/browse") {
                      navigateTo("/browse");
                    }
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-200/80 bg-white/80 hover:bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition-all hover:border-neutral-400 hover:shadow-sm"
                >
                  <Icon name="Search" size={15} className="text-neutral-500" />
                  <span>Search</span>
                </button>
              )}
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex h-9 w-9 items-center justify-center rounded-lg text-neutral-700 hover:bg-neutral-200/50 transition-colors"
              aria-label="Toggle menu"
            >
              <Icon name={mobileMenuOpen ? "X" : "Menu"} size={20} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-neutral-200 bg-[#fbfaf6] py-4 animate-fade-in">
            <nav className="flex flex-col gap-1.5">
              <button
                onClick={goHome}
                className="flex items-center gap-3 px-3 py-2 text-sm font-semibold text-neutral-900 hover:bg-neutral-200/50 rounded-xl transition-colors text-left"
              >
                <Icon name="Home" size={18} />
                Home
              </button>
              <button
                onClick={goToBrowse}
                className="flex items-center justify-between px-3 py-2 text-sm font-semibold text-neutral-900 hover:bg-neutral-200/50 rounded-xl transition-colors text-left"
              >
                <span className="flex items-center gap-3">
                  <Icon name="Grid3x3" size={18} />
                  Browse all
                </span>
                <Icon name="ArrowRight" size={15} className="text-neutral-400" />
              </button>

              <div className="pt-2 mt-2 border-t border-neutral-200/60">
                <p className="px-3 text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                  Categories
                </p>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => goToCategory(cat.id)}
                    className="flex items-center justify-between w-full px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-200/50 rounded-xl transition-colors text-left"
                  >
                    <span className="flex items-center gap-3">
                      <Icon name={cat.icon} size={17} className="text-neutral-500" />
                      {cat.name}
                    </span>
                    <span className="text-xs text-neutral-400">
                      {(checklistsByCategory[cat.id] ?? []).length}
                    </span>
                  </button>
                ))}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
