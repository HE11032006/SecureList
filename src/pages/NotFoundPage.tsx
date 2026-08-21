import { Icon } from "../components/Icon";
import { navigateTo } from "../router";
import { useLanguage } from "../i18n/LanguageContext";

export function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-20 sm:py-32 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-ink-100 text-ink-400">
        <Icon name="FileQuestion" size={32} />
      </div>
      <h1 className="mt-6 text-3xl font-semibold tracking-tight text-ink-900">
        {t("pageNotFound")}
      </h1>
      <p className="mt-2 text-base text-ink-500 max-w-sm mx-auto">
        {t("pageNotFoundDesc")}
      </p>
      <button
        onClick={() => navigateTo("/")}
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-ink-900 px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-ink-800 active:scale-[0.98]"
      >
        <Icon name="ArrowLeft" size={16} />
        {t("backToHome")}
      </button>
    </div>
  );
}
