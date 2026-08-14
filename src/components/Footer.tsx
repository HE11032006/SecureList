import { Icon } from "./Icon";
import { CATEGORIES } from "../types";
import { navigateTo } from "../router";

export function Footer() {
  const goHome = () => navigateTo("/");
  const goToCategory = (id: string) => navigateTo(`/${id}`);
  const goToBrowse = () => navigateTo("/browse");

  return (
    <footer className="mt-24 border-t border-neutral-200/60 bg-[#fbfaf6]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="md:col-span-1">
            <button
              onClick={goHome}
              className="flex items-center gap-2.5 group"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink-900 text-white transition-transform group-hover:scale-105">
                <Icon name="Shield" size={18} strokeWidth={2.25} />
              </div>
              <span className="text-[15px] font-semibold tracking-tight text-ink-900">
                SecureList
              </span>
            </button>
            <p className="mt-3 text-sm text-ink-500 leading-relaxed max-w-xs">
              Leave no legal detail to chance, ship secure products. An interactive
              set of compliance and security checklists.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-400 mb-3">
              Categories
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => goToCategory(cat.id)}
                    className="text-sm text-ink-600 hover:text-ink-900 transition-colors"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-400 mb-3">
              Explore
            </h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={goToBrowse}
                  className="text-sm text-ink-600 hover:text-ink-900 transition-colors"
                >
                  Browse all
                </button>
              </li>
              <li>
                <button
                  onClick={goHome}
                  className="text-sm text-ink-600 hover:text-ink-900 transition-colors"
                >
                  Home
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-ink-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-ink-400">
            Inspired by{" "}
            <a
              href="https://www.checklist.design"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-600 hover:text-ink-900 underline underline-offset-2"
            >
              checklist.design
            </a>
            . Built as a demo.
          </p>
          <p className="text-xs text-ink-400">
            Checklists for designers & developers
          </p>
        </div>
      </div>
    </footer>
  );
}
