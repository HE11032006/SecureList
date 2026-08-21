import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { CATEGORIES } from "../types";
import { navigateTo } from "../router";
import { Menu, MenuItem } from "./ui/navbar-menu";
import { useLanguage } from "../i18n/LanguageContext";

interface HeaderProps {
  onSearch: (query: string) => void;
  searchQuery: string;
}

export function Header({ onSearch, searchQuery }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, setLang, t, categoryLabel, checklistsByCategory } = useLanguage();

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

  const toggleLang = () => setLang(lang === "en" ? "fr" : "en");

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-[#faf8f4]/95 backdrop-blur-md border-b border-[#e8e2d8] shadow-[0_2px_12px_rgba(35,28,22,0.04)]"
          : "bg-[#faf8f4] border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <button
            onClick={goHome}
            className="flex items-center gap-2 group shrink-0"
            aria-label="SecureList home"
          >
            <div className="flex h-8 w-8 items-center justify-center text-[#241d18] transition-transform group-hover:scale-110 group-active:scale-95">
              <Logo size={22} className="text-[#241d18]" />
            </div>
            <span className="text-[17px] font-bold tracking-tight text-[#241d18]">
              SecureList
            </span>
          </button>

          {/* Desktop Aceternity Navbar Menu */}
          <div className="hidden md:flex items-center">
            <Menu setActive={setActiveMenu} className="bg-transparent">
              <button
                onClick={goHome}
                className="text-[14px] font-medium text-[#4a3c32] hover:text-[#18120e] transition-colors px-2 py-1"
              >
                {t("home")}
              </button>

              <MenuItem setActive={setActiveMenu} active={activeMenu} item={t("browse")}>
                <div className="w-[680px] max-h-[480px] overflow-y-auto p-2 bg-white">
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#f0ebe1] sticky top-0 bg-white z-10">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#948578]">
                      {t("securityCompliance")}
                    </span>
                    <button
                      onClick={goToBrowse}
                      className="text-xs font-semibold text-[#241d18] hover:text-[#804221] flex items-center gap-1 transition-colors"
                    >
                      {t("browseAllChecklists")} <Icon name="ArrowRight" size={12} />
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {CATEGORIES.map((cat) => {
                      const count = (checklistsByCategory[cat.id] ?? []).length;
                      const label = categoryLabel(cat.id);
                      return (
                        <div
                          key={cat.id}
                          onClick={() => goToCategory(cat.id)}
                          className="group/item flex flex-col p-3 rounded-xl hover:bg-[#faf7f2] border border-transparent hover:border-[#e8e2d8] transition-all cursor-pointer text-left"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f0ebe1] text-[#382d25] group-hover/item:bg-[#241d18] group-hover/item:text-[#fdfcf9] transition-colors">
                                <Icon name={cat.icon} size={15} />
                              </div>
                              <span className="text-sm font-semibold text-[#241d18]">
                                {label.name}
                              </span>
                            </div>
                            <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#ebe5da] text-[#4a3c32]">
                              {count}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#63564d] line-clamp-1">
                            {label.tagline}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </MenuItem>
            </Menu>
          </div>

          {/* Right Side: Language toggle + Search */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={toggleLang}
              className="inline-flex items-center justify-center rounded-full border border-[#e4ded4] bg-white/90 hover:bg-white h-9 px-3.5 text-xs font-semibold text-[#382d25] transition-all hover:border-[#b8aca0] hover:shadow-xs"
              aria-label="Switch language"
              title={lang === "en" ? "Passer en français" : "Switch to English"}
            >
              {t("languageToggle")}
            </button>

            <div className="relative">
              {searchOpen ? (
                <div className="flex items-center gap-2 animate-fade-in">
                  <div className="relative w-64 sm:w-80">
                    <Icon
                      name="Search"
                      size={15}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#948578] pointer-events-none"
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
                      placeholder={t("searchChecklists")}
                      className="w-full rounded-full border border-[#d8d0c4] bg-white py-2 pl-9 pr-8 text-sm text-[#241d18] placeholder:text-[#948578] outline-none transition-all focus:border-[#241d18] focus:ring-2 focus:ring-[#241d18]/5 shadow-sm"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => onSearch("")}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#948578] hover:text-[#241d18]"
                      >
                        <Icon name="X" size={14} />
                      </button>
                    )}
                  </div>
                  <button
                    onClick={() => setSearchOpen(false)}
                    className="text-xs font-medium text-[#63564d] hover:text-[#241d18] px-2 py-1 rounded-lg"
                  >
                    {t("cancel")}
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
                  className="inline-flex items-center gap-2 rounded-full border border-[#e4ded4] bg-white/90 hover:bg-white px-4 py-2 text-sm font-medium text-[#382d25] transition-all hover:border-[#b8aca0] hover:shadow-xs"
                >
                  <Icon name="Search" size={15} className="text-[#63564d]" />
                  <span>{t("search")}</span>
                </button>
              )}
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex h-9 w-9 items-center justify-center rounded-lg text-[#382d25] hover:bg-[#ebe5da] transition-colors"
              aria-label="Toggle menu"
            >
              <Icon name={mobileMenuOpen ? "X" : "Menu"} size={20} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#e8e2d8] bg-[#faf8f4] py-4 animate-fade-in">
            <nav className="flex flex-col gap-1.5">
              <button
                onClick={goHome}
                className="flex items-center gap-3 px-3 py-2 text-sm font-semibold text-[#241d18] hover:bg-[#ebe5da] rounded-xl transition-colors text-left"
              >
                <Icon name="Home" size={18} />
                {t("home")}
              </button>
              <button
                onClick={goToBrowse}
                className="flex items-center justify-between px-3 py-2 text-sm font-semibold text-[#241d18] hover:bg-[#ebe5da] rounded-xl transition-colors text-left"
              >
                <span className="flex items-center gap-3">
                  <Icon name="Grid3x3" size={18} />
                  {t("browseAll")}
                </span>
                <Icon name="ArrowRight" size={15} className="text-[#948578]" />
              </button>

              <div className="pt-2 mt-2 border-t border-[#e8e2d8]">
                <p className="px-3 text-xs font-semibold text-[#948578] uppercase tracking-wider mb-2">
                  {t("categories")}
                </p>
                {CATEGORIES.map((cat) => {
                  const label = categoryLabel(cat.id);
                  return (
                    <button
                      key={cat.id}
                      onClick={() => goToCategory(cat.id)}
                      className="flex items-center justify-between w-full px-3 py-2 text-sm font-medium text-[#4a3c32] hover:bg-[#ebe5da] rounded-xl transition-colors text-left"
                    >
                      <span className="flex items-center gap-3">
                        <Icon name={cat.icon} size={17} className="text-[#63564d]" />
                        {label.name}
                      </span>
                      <span className="text-xs text-[#948578]">
                        {(checklistsByCategory[cat.id] ?? []).length}
                      </span>
                    </button>
                  );
                })}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
