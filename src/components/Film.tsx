"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import s from "./Film.module.css";

const file = (name: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/${name}`;

/**
 * A silent loop behind a perforated screen. The screen slides open once on
 * arrival; a tap closes it, which also stops the film, or opens it again.
 */
export function Film({ hidden }: { hidden: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [screen, setScreen] = useState<"arriving" | "open" | "shut">("arriving");
  const playing = screen !== "shut" && !hidden;

  useEffect(() => {
    const open = setTimeout(() => setScreen((now) => (now === "arriving" ? "open" : now)), 1400);
    return () => clearTimeout(open);
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true; // React leaves the attribute out, and phones only autoplay muted video
    if (playing && !matchMedia("(prefers-reduced-motion: reduce)").matches) video.play().catch(() => {}); // low power mode: the still picture stays
    else video.pause();
  }, [playing]);

  return (
    <button
      type="button"
      className={s.film}
      data-screen={screen}
      onClick={() => setScreen(screen === "open" ? "shut" : "open")}
      aria-label={screen === "open" ? "Close the screen" : "Open the screen"}
    >
      <video ref={ref} src={file(site.film.video)} poster={file(site.film.poster)} muted loop playsInline preload="auto" />
      <span className={s.screen} />
    </button>
  );
}
