import { useState } from "react";
import { Icon } from "../components/Icon";
import { CategorySection } from "../components/CategorySection";
import { CATEGORIES } from "../types";
import { checklistsByCategory, allChecklists } from "../data";
import { navigateTo } from "../router";
import { CheckboxGroup, CheckboxItem } from "../components/ui/checkbox-group";

export function HomePage() {
  const totalCount = allChecklists.length;
  const goToBrowse = () => navigateTo("/browse");

  const [checkedIndices, setCheckedIndices] = useState<Set<number>>(new Set([0, 2]));

  const demoItems = [
    { title: "Enable SSL/TLS Certificate (HTTPS)", score: 14 },
    { title: "GDPR Cookie Consent Banner", score: 14 },
    { title: "Secure Password Hashing (bcrypt)", score: 14 },
    { title: "Mentions Légales & Privacy Policy", score: 14 },
    { title: "SQL Injection & XSS Protection", score: 15 },
    { title: "Two-Factor Authentication (2FA)", score: 15 },
    { title: "Accessible Images (alt text, WCAG 2.1)", score: 14 },
  ];

  const toggleDemoItem = (index: number) => {
    setCheckedIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#e8e2d8]">
        {/* Background gradient */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-[#f5efe6]/50 to-[#faf8f4]" />
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-10 pb-20 sm:pt-16 sm:pb-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Text & CTA */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <h1
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#241d18] leading-[1.08] animate-fade-in-up opacity-0"
                style={{ animationDelay: "60ms" }}
              >
                Leave no legal detail to chance,
                <br />
                <span className="font-serif italic font-normal text-[#6b584a]">
                  ship secure products.
                </span>
              </h1>

              <p
                className="mx-auto lg:mx-0 mt-5 max-w-xl text-base sm:text-lg text-[#63564d] leading-relaxed animate-fade-in-up opacity-0"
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
                  className="inline-flex items-center gap-2 rounded-full bg-[#241d18] px-6 py-3 text-sm font-semibold text-[#fdfcf9] shadow-sm transition-all hover:bg-[#150f0c] hover:shadow-md active:scale-[0.98]"
                >
                  Browse all checklists
                  <Icon name="ArrowRight" size={16} />
                </button>
                <button
                  onClick={() => navigateTo("/website")}
                  className="inline-flex items-center gap-2 rounded-full border border-[#d8cfc2] bg-white px-6 py-3 text-sm font-semibold text-[#382d25] transition-all hover:border-[#a89a8c] hover:bg-[#faf7f2] active:scale-[0.98]"
                >
                  <Icon name="Globe" size={16} />
                  Start with websites
                </button>
              </div>
            </div>

            {/* Right Column: Integrated CheckboxGroup */}
            <div
              className="lg:col-span-5 flex justify-center lg:justify-end animate-fade-in-up opacity-0"
              style={{ animationDelay: "240ms" }}
            >
              <div className="w-full max-w-md border border-[#e8e2d8] bg-white/60 rounded-3xl p-3 shadow-xs">
                <CheckboxGroup checkedIndices={checkedIndices} className="w-full max-w-full">
                  {demoItems.map((item, i) => (
                    <CheckboxItem
                      key={item.title}
                      label={item.title}
                      index={i}
                      checked={checkedIndices.has(i)}
                      onToggle={() => toggleDemoItem(i)}
                    />
                  ))}
                </CheckboxGroup>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category sections */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 divide-y divide-[#e8e2d8]">
        {CATEGORIES.map((cat) => (
          <CategorySection
            key={cat.id}
            category={cat}
            checklists={checklistsByCategory[cat.id] ?? []}
          />
        ))}
      </div>

      {/* CTA banner */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 mt-16 mb-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#241d18] px-8 py-14 text-center shadow-lg">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#fdfcf9]">
            Secure your product today.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-[#d4c8bd] leading-relaxed">
            Search across legal requirements and security audits to find the
            checklist that fits your next project launch.
          </p>
          <button
            onClick={goToBrowse}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#fdfcf9] px-6 py-3 text-sm font-semibold text-[#241d18] transition-all hover:bg-white hover:scale-105 active:scale-[0.98] shadow-md"
          >
            Browse all {totalCount} checklists
            <Icon name="ArrowRight" size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}
