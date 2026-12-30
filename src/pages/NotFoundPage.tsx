import { Icon } from "../components/Icon";
import { useLanguage } from "../i18n/LanguageContext";

export function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-20 sm:py-32 text-center">
      <span className="font-mono text-xs uppercase tracking-wider text-fg-muted">404</span>
      <h1 className="mt-4 text-[clamp(2rem,3.5vw,2.75rem)] font-bold tracking-tight text-fg">
        {t("pageNotFound")}
      </h1>
      <p className="mx-auto mt-3 max-w-sm text-base text-fg-soft">
        {t("pageNotFoundDesc")}
      </p>
      <a
        href="#/"
        className="mt-7 inline-flex items-center gap-2 rounded-xl border border-black/10 bg-accent px-6 py-3 text-base font-bold text-accent-fg shadow-sm hover:opacity-90"
      >
        <Icon name="ArrowLeft" size={16} className="text-accent-fg" />
        {t("backToHome")}
      </a>
    </div>
  );
}
