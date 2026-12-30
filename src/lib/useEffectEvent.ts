import { useRef } from "react";

/** Stable callback identity that always invokes the latest closure (React 18 compatible). */
export function useEffectEvent<T extends (...args: never[]) => unknown>(fn: T): T {
  const latest = useRef(fn);
  latest.current = fn;
  return useRef(((...args: Parameters<T>) => latest.current(...args)) as T).current;
}
