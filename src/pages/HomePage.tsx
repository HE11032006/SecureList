import { Icon } from "../components/Icon";
import { CategorySection } from "../components/CategorySection";
import { CATEGORIES } from "../types";
import { checklistsByCategory, allChecklists } from "../data";
import { navigateTo } from "../router";

export function HomePage() {
  const totalCount = allChecklists.length;

  const goToBrowse = () => navigateTo("/browse");

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ink-200">
        {/* Background gradient */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-ink-50 to-white" />
          <div
            className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent-200/40 blur-3xl"
            aria-hidden
          />
          <div
            className="absolute -top-32 left-1/3 h-64 w-64 rounded-full bg-amber-100/50 blur-3xl"
            aria-hidden
          />
        </div>

        <div className="mx-auto max-w-4xl px-4 sm:px-6 pt-10 pb-20 sm:pt-14 sm:pb-28 text-center">
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-ink-900 leading-[1.05] animate-fade-in-up opacity-0"
            style={{ animationDelay: "60ms" }}
          >
            Leave no legal detail to chance,
            <br />
            <span className="font-serif italic font-normal text-ink-700">
              ship secure products.
            </span>
          </h1>

          <p
            className="mx-auto mt-5 max-w-xl text-base sm:text-lg text-ink-600 leading-relaxed animate-fade-in-up opacity-0"
            style={{ animationDelay: "120ms" }}
          >
            Interactive checklists to audit GDPR compliance, cookie banners,
            and security standards across websites, web apps, and mobile apps.
          </p>

          <div
            className="mt-8 flex flex-wrap items-center justify-center gap-3 animate-fade-in-up opacity-0"
            style={{ animationDelay: "180ms" }}
          >
            <button
              onClick={goToBrowse}
              className="inline-flex items-center gap-2 rounded-lg bg-ink-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-ink-800 hover:shadow-md active:scale-[0.98]"
            >
              Browse all checklists
              <Icon name="ArrowRight" size={16} />
            </button>
            <button
              onClick={() => navigateTo("/website")}
              className="inline-flex items-center gap-2 rounded-lg border border-ink-300 bg-white px-5 py-2.5 text-sm font-medium text-ink-800 transition-all hover:border-ink-400 hover:bg-ink-50 active:scale-[0.98]"
            >
              <Icon name="Globe" size={16} />
              Start with websites
            </button>
          </div>
        </div>
      </section>

      {/* Category sections */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 divide-y divide-ink-200">
        {CATEGORIES.map((cat) => (
          <CategorySection
            key={cat.id}
            category={cat}
            checklists={checklistsByCategory[cat.id] ?? []}
          />
        ))}
      </div>

      {/* CTA banner */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 mt-16">
        <div className="relative overflow-hidden rounded-2xl bg-ink-900 px-8 py-12 text-center">
          <div
            className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-accent-500/20 blur-3xl"
            aria-hidden
          />
          <div
            className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-amber-500/10 blur-3xl"
            aria-hidden
          />
           <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            Secure your product today.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-ink-300">
            Search across legal requirements and security audits to find the
            checklist that fits your next project launch.
          </p>
          <button
            onClick={goToBrowse}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-ink-900 transition-all hover:bg-ink-100 active:scale-[0.98]"
          >
            Browse all {totalCount} checklists
            <Icon name="ArrowRight" size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}
