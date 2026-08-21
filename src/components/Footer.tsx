import { Logo } from "./Logo";
import { CATEGORIES } from "../types";
import { getChecklistsByCategory } from "../data";
import { navigateTo } from "../router";
import { useLanguage } from "../i18n/LanguageContext";
import { categoryLabels } from "../i18n/categoryLabels";

export function Footer() {
  const { lang, t } = useLanguage();
  const checklistsByCategory = getChecklistsByCategory(lang);
  const goHome = () => navigateTo("/");
  const goToChecklist = (category: string, slug: string) => {
    navigateTo(`/${category}/${slug}`);
  };

  return (
    <footer className="mt-28 border-t border-[#e8e2d8] bg-[#faf8f4]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        {/* Brand Row */}
        <div className="pb-10 border-b border-[#e8e2d8] flex items-center justify-between flex-wrap gap-4">
          <button
            onClick={goHome}
            className="flex items-center gap-2 group text-left"
          >
            <div className="flex h-8 w-8 items-center justify-center text-[#241d18] transition-transform group-hover:scale-110">
              <Logo size={24} className="text-[#241d18]" />
            </div>
            <span className="text-[18px] font-bold tracking-tight text-[#241d18]">
              SecureList
            </span>
          </button>
          <p className="text-xs text-[#8c7d71]">
            {t("footerTagline")}
          </p>
        </div>

        {/* Checklists Directory */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 pt-12 pb-14 border-b border-[#e8e2d8]">
          {CATEGORIES.map((cat) => {
            const catLabel = categoryLabels[lang][cat.id]?.name ?? cat.name;
            const items = (checklistsByCategory[cat.id] ?? []).slice(0, 5);
            return (
              <div key={cat.id}>
                <h3 className="text-[15px] font-bold text-[#241d18] mb-4">
                  {catLabel}
                </h3>
                <ul className="space-y-2.5">
                  {items.map((item) => (
                    <li key={item.slug}>
                      <button
                        onClick={() => goToChecklist(item.category, item.slug)}
                        className="text-[13px] text-[#5e5147] hover:text-[#18120e] transition-colors text-left leading-snug hover:underline"
                      >
                        {item.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Sub-footer Legal Bar (checklist.design style) */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8c7d71]">
          <div className="flex items-center gap-2 flex-wrap">
            <span>© {new Date().getFullYear()} SecureList.</span>
            <span>{t("openSourceNotice")}</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => navigateTo("/privacy")}
              className="hover:text-[#241d18] transition-colors hover:underline"
            >
              {t("privacyPolicy")}
            </button>
            <button
              onClick={() => navigateTo("/terms")}
              className="hover:text-[#241d18] transition-colors hover:underline"
            >
              {t("termsOfService")}
            </button>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#241d18] transition-colors hover:underline"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
