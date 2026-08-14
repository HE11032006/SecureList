import { useState } from "react";
import { Icon } from "../components/Icon";
import { CategorySection } from "../components/CategorySection";
import { CATEGORIES } from "../types";
import { checklistsByCategory, allChecklists } from "../data";
import { navigateTo } from "../router";

export function HomePage() {
  const totalCount = allChecklists.length;
  const goToBrowse = () => navigateTo("/browse");

  const [demoItems, setDemoItems] = useState([
    { id: 1, title: "Enable SSL/TLS (HTTPS)", checked: true, score: 25 },
    { id: 2, title: "GDPR Cookie Consent Banner", checked: false, score: 25 },
    { id: 3, title: "Secure Password Hashing (bcrypt)", checked: true, score: 25 },
    { id: 4, title: "Mentions Légales (Publisher Info)", checked: false, score: 25 },
  ]);

  const demoScore = demoItems.reduce((acc, item) => acc + (item.checked ? item.score : 0), 0);

  const toggleDemoItem = (id: number) => {
    setDemoItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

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

        <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-10 pb-20 sm:pt-16 sm:pb-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Text & CTA */}
            <div className="lg:col-span-7 text-center lg:text-left">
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
                className="mx-auto lg:mx-0 mt-5 max-w-xl text-base sm:text-lg text-ink-600 leading-relaxed animate-fade-in-up opacity-0"
                style={{ animationDelay: "120ms" }}
              >
                Interactive checklists to audit GDPR compliance, cookie banners,
                and security standards across websites, web apps, and mobile apps.
              </p>

              <div
                className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3 animate-fade-in-up opacity-0"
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

            {/* Right Column: Interactive Demo Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div
                className="w-full max-w-sm rounded-2xl border border-ink-200 bg-white p-6 shadow-xl relative overflow-hidden backdrop-blur-md animate-fade-in-up opacity-0"
                style={{ animationDelay: "240ms" }}
              >
                {/* Decorative background blurs */}
                <div className="absolute -top-12 -right-12 h-24 w-24 rounded-full bg-emerald-500/10 blur-xl pointer-events-none" />
                <div className="absolute -bottom-12 -left-12 h-24 w-24 rounded-full bg-indigo-500/10 blur-xl pointer-events-none" />

                {/* Card Header */}
                <div className="flex items-center justify-between mb-4 relative z-10">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                      <Icon name="Shield" size={15} />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                      Live Audit Demo
                    </span>
                  </div>
                  <span className="text-sm font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full tabular-nums">
                    {demoScore}% Secure
                  </span>
                </div>

                {/* Progress bar */}
                <div className="mb-6 relative z-10">
                  <div className="flex items-center justify-between text-xs text-ink-500 mb-1.5">
                    <span>Audit Progress</span>
                    <span className="tabular-nums font-medium">
                      {demoItems.filter((i) => i.checked).length} / {demoItems.length} passed
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-ink-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all duration-500 ease-out"
                      style={{ width: `${demoScore}%` }}
                    />
                  </div>
                </div>

                {/* Checklist items */}
                <div className="space-y-2 relative z-10">
                  {demoItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => toggleDemoItem(item.id)}
                      className={`group flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all duration-200 ${
                        item.checked
                          ? "border-emerald-200 bg-emerald-50/30"
                          : "border-ink-200 bg-white hover:border-ink-300 hover:shadow-sm"
                      }`}
                    >
                      {/* Custom Checkbox */}
                      <div
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition-all ${
                          item.checked
                            ? "border-emerald-600 bg-emerald-600 text-white animate-check-pop"
                            : "border-ink-300 text-transparent group-hover:border-ink-400"
                        }`}
                      >
                        <Icon name="Check" size={10} strokeWidth={3} />
                      </div>
                      <span
                        className={`text-xs font-medium transition-colors ${
                          item.checked ? "text-ink-400 line-through" : "text-ink-800"
                        }`}
                      >
                        {item.title}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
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
