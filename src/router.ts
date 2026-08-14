import { useEffect, useState, useCallback } from "react";

export interface Route {
  path: string;
  segments: string[];
}

function parseHash(): Route {
  const hash = window.location.hash.slice(1) || "/";
  const clean = hash.split("?")[0];
  const segments = clean.split("/").filter(Boolean);
  return { path: clean, segments };
}

export function useRouter() {
  const [route, setRoute] = useState<Route>(parseHash);

  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  const navigate = useCallback((to: string) => {
    window.location.hash = to;
  }, []);

  return { route, navigate };
}

export function navigateTo(to: string) {
  window.location.hash = to;
}
