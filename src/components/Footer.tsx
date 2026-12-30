import { Logo } from "./Logo";
import { CATEGORIES } from "../types";
import { getChecklistsByCategory } from "../data";
import { useLanguage } from "../i18n/LanguageContext";
import { categoryLabels } from "../i18n/categoryLabels";

export function Footer() {
  const { lang, t } = useLanguage();
  const checklistsByCategory = getChecklistsByCategory(lang);

  return (
    <footer className="footer-gradient mt-20 pt-6">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-accent/25 pb-8">
          <a href="#/" className="flex items-center gap-2.5 rounded-lg text-left">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent/35 bg-accent-soft text-accent-ink">
              <Logo size={22} className="text-accent-ink" />
            </span>
            <span className="text-xl font-extrabold tracking-tight text-fg">SecureList</span>
          </a>
          <p className="text-sm font-medium text-fg-soft">{t("footerTagline")}</p>
        </div>

        <nav
          aria-label={t("categories")}
          className="grid grid-cols-2 gap-8 border-b border-accent/25 pb-12 pt-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
        >
          {CATEGORIES.map((cat) => {
            const catLabel = categoryLabels[lang][cat.id]?.name ?? cat.name;
            const items = (checklistsByCategory[cat.id] ?? []).slice(0, 5);
            return (
              <div key={cat.id}>
                <h2 className="mb-3.5 flex items-center gap-2 text-[15px] font-extrabold text-fg">
                  <span className="h-3.5 w-1 rounded-full bg-accent" aria-hidden="true" />
                  <a
                    href={`#/${cat.id}`}
                    className="transition-colors hover:text-accent-ink hover:underline decoration-accent underline-offset-4"
                  >
                    {catLabel}
                  </a>
                </h2>
                <ul className="space-y-2.5 pl-3">
                  {items.map((item) => (
                    <li key={item.slug}>
                      <a
                        href={`#/${item.category}/${item.slug}`}
                        className="rounded text-sm font-medium leading-snug text-fg/80 transition-colors hover:text-accent-ink hover:underline decoration-accent underline-offset-4"
                      >
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </nav>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-sm font-medium text-fg/80 sm:flex-row">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-fg">© {new Date().getFullYear()} SecureList.</span>
            <span>{t("openSourceNotice")}</span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="#/privacy"
              className="font-semibold text-fg underline decoration-accent/60 underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent"
            >
              {t("privacyPolicy")}
            </a>
            <a
              href="#/terms"
              className="font-semibold text-fg underline decoration-accent/60 underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent"
            >
              {t("termsOfService")}
            </a>
            <a
              href="https://github.com/HE11032006/SecureList"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-accent-ink underline decoration-accent underline-offset-4 transition-colors hover:text-fg"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
