"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";

const file = (name: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/${name}`;

/** The silent loop at the top. A tap pauses it; with reduced motion it stays a still picture. */
export function Film({ className, paused }: { className: string; paused: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true; // React leaves the attribute out, and phones only autoplay muted video
    if (paused || stopped.current || matchMedia("(prefers-reduced-motion: reduce)").matches) video.pause();
    else video.play().catch(() => {}); // low power mode: the still picture stays
  }, [paused]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    stopped.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <button type="button" className={className} onClick={toggle} aria-label="Play or pause the film">
      <video ref={ref} src={file(site.film.video)} poster={file(site.film.poster)} muted loop playsInline preload="auto" />
    </button>
  );
}
