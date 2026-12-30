"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import { site } from "@/content/site";

export type View = "music" | "gatherings" | "in-red";
const views: View[] = ["music", "in-red", ...(site.gatherings.length ? (["gatherings"] as const) : [])];

const subscribe = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  window.addEventListener("popstate", cb);
  return () => {
    window.removeEventListener("hashchange", cb);
    window.removeEventListener("popstate", cb);
  };
};
const read = (): View | null => {
  const h = window.location.hash.slice(1) as View;
  return views.includes(h) ? h : null;
};

/**
 * Which room is open, kept in the address (#music) so the phone's own back
 * gesture works and a room can be linked to directly.
 */
export function useView() {
  const view = useSyncExternalStore(subscribe, read, () => null);
  const entered = useRef(false);
  const last = useRef<View | null>(null);

  const close = useCallback(() => {
    if (entered.current) window.history.back();
    else {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      window.dispatchEvent(new PopStateEvent("popstate"));
    }
    entered.current = false;
  }, []);

  useEffect(() => {
    if (view === last.current) return;
    const target = view ? `[data-room="${view}"] h2` : `[data-open="${last.current}"]`;
    document.querySelector<HTMLElement>(target)?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    last.current = view;
    if (!view) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [view, close]);

  /** Props for a menu word that opens a room. */
  const open = (v: View) => ({
    href: `#${v}`,
    "data-open": v,
    onClick: () => {
      entered.current = true;
    },
  });

  return { view, open, close };
}
