"use client";

import { useEffect } from "react";
import { track, type TrackKind } from "@/lib/analytics";

/** One delegated listener for every link marked with data-track. */
export function OutboundTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[data-track]");
      if (!a) return;
      track(a.dataset.track as TrackKind, {
        id: a.dataset.trackId ?? "",
        url: a.href,
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
