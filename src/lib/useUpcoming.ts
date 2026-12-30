"use client";

import { useSyncExternalStore } from "react";
import type { Event } from "@/content/types";

const never = () => () => {};
const today = () => new Date().toLocaleDateString("en-CA"); // 2027-02-14, in the visitor's own time

/** What is still to come, soonest first. */
export function useUpcoming(events: Event[]) {
  const now = useSyncExternalStore(never, today, () => "");
  return events.filter((e) => e.date >= now).sort((a, b) => a.date.localeCompare(b.date));
}
