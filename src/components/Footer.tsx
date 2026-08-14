import { Icon } from "./Icon";
import { CATEGORIES } from "../types";
import { navigateTo } from "../router";

export function Footer() {
  const goHome = () => navigateTo("/");
  const goToCategory = (id: string) => navigateTo(`/${id}`);
  const goToBrowse = () => navigateTo("/browse");

  return (
    <footer className="mt-24 border-t border-[#e8e2d8] bg-[#faf8f4]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="md:col-span-1">
            <button
              onClick={goHome}
              className="flex items-center gap-2.5 group"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#241d18] text-[#fdfcf9] transition-transform group-hover:scale-105 shadow-sm">
                <Icon name="Shield" size={18} strokeWidth={2.25} />
              </div>
              <span className="text-[16px] font-bold tracking-tight text-[#241d18]">
                SecureList
              </span>
            </button>
            <p className="mt-3 text-sm text-[#63564d] leading-relaxed max-w-xs">
              Leave no legal detail to chance, ship secure products. An interactive
              set of compliance and security checklists.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#948578] mb-3">
              Categories
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => goToCategory(cat.id)}
                    className="text-sm text-[#4a3c32] hover:text-[#18120e] transition-colors"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#948578] mb-3">
              Explore
            </h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={goToBrowse}
                  className="text-sm text-[#4a3c32] hover:text-[#18120e] transition-colors"
                >
                  Browse all
                </button>
              </li>
              <li>
                <button
                  onClick={goHome}
                  className="text-sm text-[#4a3c32] hover:text-[#18120e] transition-colors"
                >
                  Home
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#e8e2d8] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#8c7d71]">
            SecureList — Interactive Legal & Security Compliance
          </p>
          <p className="text-xs text-[#8c7d71]">
            Checklists for developers & founders
          </p>
        </div>
      </div>
    </footer>
  );
}
