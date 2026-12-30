import { useSyncExternalStore } from "react";
import type { Checklist } from "../types";

const PREFIX = "checklist-progress:";
const PROGRESS_EVENT = "securelist:progress";
let version = 0;

export function progressKey(category: string, slug: string): string {
  return `${PREFIX}${category}:${slug}`;
}

export function readChecked(category: string, slug: string): Set<number> {
  try {
    const raw = window.localStorage.getItem(progressKey(category, slug));
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return new Set(parsed.filter((n): n is number => typeof n === "number"));
      }
    }
  } catch {
    /* localStorage unavailable or corrupted */
  }
  return new Set();
}

export function writeChecked(category: string, slug: string, checked: Set<number>): void {
  try {
    window.localStorage.setItem(progressKey(category, slug), JSON.stringify([...checked]));
  } catch {
    /* ignore quota / privacy mode errors */
  }
  version += 1;
  window.dispatchEvent(new Event(PROGRESS_EVENT));
}

export function getChecklistProgress(category: string, slug: string, total: number) {
  const checked = readChecked(category, slug);
  // Ignore indices from outdated data after a checklist is edited.
  let done = 0;
  for (const idx of checked) if (idx >= 0 && idx < total) done += 1;
  return {
    done,
    total,
    percent: total > 0 ? Math.round((done / total) * 100) : 0,
    status: done === 0 ? "not-started" : done >= total ? "completed" : "in-progress",
  } as const;
}

export function getGlobalProgress(checklists: Checklist[]) {
  let done = 0;
  let total = 0;
  let completedChecklists = 0;
  for (const cl of checklists) {
    const p = getChecklistProgress(cl.category, cl.slug, cl.items.length);
    done += p.done;
    total += p.total;
    if (p.status === "completed") completedChecklists += 1;
  }
  return {
    done,
    total,
    completedChecklists,
    percent: total > 0 ? Math.round((done / total) * 100) : 0,
  };
}

function subscribe(callback: () => void): () => void {
  window.addEventListener(PROGRESS_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(PROGRESS_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): number {
  return version;
}

/** Re-renders subscribed components whenever any checklist progress changes. */
export function useProgressVersion(): number {
  return useSyncExternalStore(subscribe, getSnapshot, () => 0);
}
