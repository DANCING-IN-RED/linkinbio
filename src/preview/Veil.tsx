"use client";

import Image from "next/image";
import { linkTargetProps } from "@/lib/format";
import { community, gatherings, pressKit } from "./content";
import { Contact, Socials } from "./parts";
import { Rooms } from "./Rooms";
import { useView } from "./useView";
import left from "./img/veil-left.webp";
import right from "./img/veil-right.webp";
import s from "./Veil.module.css";

/**
 * A, The Veil. Velvet, slightly parted. Everything lives in the dark gap;
 * going into a room draws the curtain further.
 */
export function Veil() {
  const { view, open, close } = useView();
  return (
    <div className={s.stage} data-view={view ?? "home"}>
      <div className={s.velvet} aria-hidden="true">
        <Image src={left} alt="" preload className={s.left} />
        <Image src={right} alt="" preload className={s.right} />
      </div>

      <main className={s.gap}>
        <div className={s.home} inert={view !== null} data-on={view === null}>
          <h1 className={s.head}>
            <Image src="/brand/mark.png" alt="" width={566} height={1000} preload className={s.mark} />
            <span className={s.name}>DANCING IN RED</span>
          </h1>
          <nav className={s.menu}>
            <a {...open("music")}>Music</a>
            {gatherings.length ? <a {...open("gatherings")}>Gatherings</a> : null}
            <a href={community} {...linkTargetProps(community)}>The Inner Circle</a>
            <a {...open("in-red")}>IN RED</a>
            <a href={pressKit} {...linkTargetProps(pressKit)}>Press Kit</a>
            <Contact revealedClass={s.address} />
          </nav>
          <Socials className={s.socials} />
        </div>
        <Rooms view={view} close={close} s={s} />
      </main>
    </div>
  );
}
