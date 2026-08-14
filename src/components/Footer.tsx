import { Icon } from "./Icon";
import { CATEGORIES } from "../types";
import { checklistsByCategory } from "../data";
import { navigateTo } from "../router";

export function Footer() {
  const goHome = () => navigateTo("/");
  const goToChecklist = (category: string, slug: string) => {
    navigateTo(`/${category}/${slug}`);
  };

  return (
    <footer className="mt-28 border-t border-[#e8e2d8] bg-[#faf8f4]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-12 border-b border-[#e8e2d8]">
          {/* Left: Brand + Social */}
          <div>
            <button
              onClick={goHome}
              className="flex items-center gap-2.5 group text-left"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#241d18] text-[#fdfcf9] transition-transform group-hover:scale-105 shadow-sm">
                <Icon name="Shield" size={18} strokeWidth={2.25} />
              </div>
              <span className="text-[18px] font-bold tracking-tight text-[#241d18]">
                SecureList
              </span>
            </button>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-[#8c7d71] hover:text-[#241d18] transition-colors"
            >
              <span className="font-semibold">𝕏</span> Follow @SecureList for updates
            </a>
          </div>

          {/* Right: Integration Badges / CTAs (From Screenshot) */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                alert("Figma plugin coming soon!");
              }}
              className="group inline-flex items-center gap-3 rounded-2xl border border-[#e8e2d8] bg-white hover:bg-[#faf7f2] hover:border-[#c8beaf] px-5 py-3 text-sm font-medium text-[#241d18] shadow-xs transition-all"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#241d18] text-white">
                <Icon name="Figma" size={15} />
              </div>
              <span>Use it as a Figma plugin</span>
              <Icon
                name="ArrowRight"
                size={14}
                className="text-[#948578] group-hover:text-[#241d18] group-hover:translate-x-0.5 transition-all"
              />
            </button>

            <button
              onClick={() => {
                alert("Agent skill coming soon!");
              }}
              className="group inline-flex items-center gap-3 rounded-2xl border border-[#e8e2d8] bg-white hover:bg-[#faf7f2] hover:border-[#c8beaf] px-5 py-3 text-sm font-medium text-[#241d18] shadow-xs transition-all"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#241d18] text-[#fdfcf9] font-mono text-xs font-bold">
                {">_"}
              </div>
              <span>Run it as an agent skill</span>
              <Icon
                name="ArrowRight"
                size={14}
                className="text-[#948578] group-hover:text-[#241d18] group-hover:translate-x-0.5 transition-all"
              />
            </button>
          </div>
        </div>

        {/* Bottom 5-Column Checklists Grid (From Screenshot) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 pt-12">
          {CATEGORIES.map((cat) => {
            const items = (checklistsByCategory[cat.id] ?? []).slice(0, 10);
            return (
              <div key={cat.id}>
                <h3 className="text-[15px] font-bold text-[#241d18] mb-4">
                  {cat.name}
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
      </div>
    </footer>
  );
}
