"use client";

import Image from "next/image";
import { linkTargetProps } from "@/lib/format";
import { community, duoAlt, duoPhoto, gatherings, pressKit, releases } from "./content";
import { Contact, Socials } from "./parts";
import { Rooms } from "./Rooms";
import { useView } from "./useView";
import wall from "./img/wall.webp";
import dark from "./img/screen-dark.webp";
import lit from "./img/screen-lit.webp";
import s from "./Confessional.module.css";

/**
 * B, The Confessional. One small window in a dark wall. The mark is the lamp
 * behind the screen; going into a room slides the screen aside and the
 * picture is behind it.
 */
export function Confessional() {
  const { view, open, close } = useView();
  const release = releases[0];
  return (
    <div className={s.stage} data-view={view ?? "home"}>
      <div className={s.wall}>
        <Image src={wall} alt="" preload className={s.plaster} />
        <div className={s.opening}>
          <Image src={release.cover} alt={view === "music" ? release.coverAlt : ""} className={s.behind} data-on={view === "music"} />
          <Image src={duoPhoto} alt={view === "in-red" ? duoAlt : ""} className={s.behind} data-on={view === "in-red"} />
          <div className={s.screen} aria-hidden="true">
            <Image src={dark} alt="" preload />
            <Image src={lit} alt="" preload className={s.light} />
          </div>
        </div>
      </div>

      <main className={s.side}>
        <div className={s.home} inert={view !== null} data-on={view === null}>
          <h1 className={s.name}>DANCING IN RED</h1>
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
        <Rooms view={view} close={close} s={s} pictures={false} />
      </main>
    </div>
  );
}
