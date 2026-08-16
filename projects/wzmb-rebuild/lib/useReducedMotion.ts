"use client";

import { useEffect, useState } from "react";

/**
 * Tracks `prefers-reduced-motion`. Starts `false` (motion enabled) so SSR/first
 * paint matches the static-export HTML; flips synchronously on mount before
 * paint via useLayoutEffect-in-effect timing is unnecessary here because the
 * 3D canvas is already client-only and deferred — a one-frame flash is fine.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Read the real, client-only value once after mount (matchMedia doesn't
    // exist during the static-export server pass), then subscribe for
    // changes below. Safe: this updates state after hydration, not during it.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReduced(mql.matches);

    const listener = (e: MediaQueryListEvent) => setReduced(e.matches);
    mql.addEventListener("change", listener);
    return () => mql.removeEventListener("change", listener);
  }, []);

  return reduced;
}
