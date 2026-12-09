/**
 * Provider-agnostic, privacy-friendly click tracking.
 *
 * Links opt in with data attributes (see `trackAttrs`). A single listener
 * (OutboundTracker) forwards clicks to whichever provider is configured in
 * site.ts → analytics. With provider "none" nothing leaves the browser.
 */

export type TrackKind = "release" | "event" | "community" | "outbound";

export const TRACK_EVENT_NAMES: Record<TrackKind, string> = {
  release: "Release Link Click",
  event: "Event RSVP Click",
  community: "Community Signup Click",
  outbound: "Outbound Link Click",
};

/** Spread onto an <a> to make its clicks trackable. */
export function trackAttrs(kind: TrackKind, id: string) {
  return { "data-track": kind, "data-track-id": id } as const;
}

type Props = Record<string, string>;

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Props }) => void;
    umami?: { track: (event: string, data?: Props) => void };
  }
}

export function track(kind: TrackKind, props: Props) {
  if (typeof window === "undefined") return;
  const name = TRACK_EVENT_NAMES[kind];
  window.plausible?.(name, { props });
  window.umami?.track(name, props);
  // Lets any other integration listen without touching components.
  window.dispatchEvent(new CustomEvent("dir:track", { detail: { name, ...props } }));
}
