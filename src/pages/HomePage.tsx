import { Icon } from "../components/Icon";
import { CATEGORIES } from "../types";
import { useLanguage } from "../i18n/LanguageContext";

export function HomePage() {
  const { t, categoryLabel, checklistsByCategory } = useLanguage();

  return (
    <div>
      {/* Hero — continuous terracotta gradient flowing straight into Categories, no divider line */}
      <section className="hero-gradient relative overflow-hidden pb-12 pt-14 sm:pb-16 sm:pt-20 lg:pb-20 lg:pt-24">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6">
          <h1
            style={{ animationDelay: "60ms" }}
            className="animate-fade-in-up text-4xl font-extrabold leading-[1.08] tracking-tight text-fg sm:text-5xl md:text-6xl"
          >
            {t("heroTitle1")}
            <br />
            <span className="text-accent-ink">{t("heroTitle2")}</span>
          </h1>

          <p
            style={{ animationDelay: "120ms" }}
            className="animate-fade-in-up mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-fg-soft sm:text-xl"
          >
            {t("heroSubtitle")}
          </p>

          <div
            style={{ animationDelay: "180ms" }}
            className="animate-fade-in-up mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap"
          >
            <a
              href="#/browse"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-accent/40 bg-accent/80 px-7 py-3.5 text-base font-bold text-accent-fg shadow-sm transition-colors hover:bg-accent"
            >
              {t("browseAllChecklists")}
              <Icon name="ArrowRight" size={18} />
            </a>
            <a
              href="#/identite-acces"
              className="inline-flex items-center justify-center rounded-lg border border-line-strong bg-surface/90 px-7 py-3.5 text-base font-bold text-fg transition-colors hover:border-accent hover:bg-surface"
            >
              {t("startWithIdentity")}
            </a>
          </div>
        </div>
      </section>

      {/* Categories grid — pulled up directly under the hero */}
      <section className="mx-auto max-w-[1440px] px-4 pb-16 pt-4 sm:px-6 sm:pb-20 sm:pt-6 lg:px-10" aria-labelledby="categories-heading">
        <div className="mb-8 flex flex-col gap-4 border-b border-line pb-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="h-7 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <h2 id="categories-heading" className="text-section font-extrabold text-fg">
              {t("categories")}
            </h2>
          </div>
          <a
            href="#/browse"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-accent/40 bg-surface px-5 py-2.5 text-base font-semibold text-accent-ink transition-colors hover:bg-accent hover:text-accent-fg hover:border-accent"
          >
            {t("browseAllChecklists")}
            <Icon name="ArrowRight" size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat, i) => {
            const label = categoryLabel(cat.id);
            const items = checklistsByCategory[cat.id] ?? [];
            return (
              <a
                key={cat.id}
                href={`#/${cat.id}`}
                style={{ animationDelay: `${Math.min(i * 25, 250)}ms` }}
                className="group animate-fade-in-up flex min-h-[250px] min-w-0 flex-col justify-between rounded-lg border border-line bg-surface p-6 shadow-[0_2px_10px_rgb(24_29_26_/_0.05)] transition-colors duration-150 hover:border-line-strong hover:bg-surface-muted/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-md border border-accent/30 bg-accent-soft text-accent-ink transition-colors group-hover:bg-accent group-hover:text-accent-fg group-hover:border-accent">
                      <Icon name={cat.icon} size={22} strokeWidth={1.9} />
                    </span>
                    <span className="audit-num rounded-md border border-accent/30 bg-surface px-3 py-1 text-sm font-bold text-accent-ink">
                      {items.length}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold tracking-tight text-accent decoration-accent decoration-2 underline-offset-4 group-hover:underline">
                    {label.name}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-fg-soft">
                    {label.tagline}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line-strong/60 pt-4">
                  {items.slice(0, 2).map((cl) => (
                    <span
                      key={cl.slug}
                      className="max-w-full truncate rounded-md border border-line bg-surface/90 px-3 py-1 text-sm font-medium text-fg-soft"
                    >
                      {cl.title}
                    </span>
                  ))}
                  <span className="ml-auto inline-flex items-center gap-1.5 text-sm font-bold text-accent-ink">
                    {t("viewAll")}
                    <Icon name="ArrowRight" size={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
