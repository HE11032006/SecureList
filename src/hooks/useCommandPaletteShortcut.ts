import { useEffect } from "react";
import { useEffectEvent } from "../lib/useEffectEvent";

/** Opens the command palette on Ctrl/Cmd+K or "/" outside text fields. */
export function useCommandPaletteShortcut(onOpen: () => void) {
  const stableOpen = useEffectEvent(onOpen);
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        stableOpen();
        return;
      }
      if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const target = e.target as HTMLElement | null;
        if (
          target &&
          (target.isContentEditable ||
            ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
        ) {
          return;
        }
        e.preventDefault();
        stableOpen();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [stableOpen]);
}
