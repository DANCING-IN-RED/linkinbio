"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";

export type View = "about" | "music" | "label";

const subscribe = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  window.addEventListener("popstate", cb);
  return () => {
    window.removeEventListener("hashchange", cb);
    window.removeEventListener("popstate", cb);
  };
};
// Addresses that were live before.
const moved: Record<string, View> = { "in-red": "about", "tour-dates": "about", discography: "music", gatherings: "label" };
const read = () => {
  const hash = window.location.hash.slice(1);
  return moved[hash] ?? hash;
};

/**
 * Which room is open, kept in the address (#about) so the phone's own back
 * gesture works and a room can be linked to directly.
 */
export function useView(rooms: View[]) {
  const hash = useSyncExternalStore(subscribe, read, () => "");
  const view = rooms.find((r) => r === hash) ?? null;
  const entered = useRef(false);
  const last = useRef<View | null>(null);
  const left = useRef(0); // how far down the front page was when a room was opened

  const close = useCallback(() => {
    if (entered.current) window.history.back();
    else {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      window.dispatchEvent(new PopStateEvent("popstate"));
    }
    entered.current = false;
  }, []);

  useEffect(() => {
    if (view !== last.current) {
      const target = view ? `[data-room="${view}"] h2` : `[data-open="${last.current}"]`;
      document.querySelector<HTMLElement>(target)?.focus({ preventScroll: true });
      window.scrollTo(0, view ? 0 : left.current);
      last.current = view;
    }
    if (!view) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [view, close]);

  /** Props for a link that opens a room. */
  const open = (v: View) => ({
    href: `#${v}`,
    "data-open": v,
    onClick: () => {
      entered.current = true;
      left.current = window.scrollY;
    },
  });

  return { view, open, close };
}
