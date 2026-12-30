"use client";

import type { CSSProperties, ReactNode } from "react";
import { linkTargetProps } from "@/lib/format";
import { community, gatherings, pressKit } from "./content";
import { Contact, Socials } from "./parts";
import { Rooms } from "./Rooms";
import { useView } from "./useView";
import mark from "./img/mark-dark.png";
import s from "./Eye.module.css";

/* Outline of the eye opening in the supplied mark (566 x 1000). */
const EYE =
  "97.5,615.5 100.7,608.4 314.7,211.4 318.7,204.4 370.7,119.4 376.7,110.4 385.4,101.4 389.4,98.7 395.4,95.7 399.5,94.5 414.5,94.5 423.6,96.7 428.6,98.7 438.6,103.7 442.6,106.4 446.6,109.4 453.6,116.4 456.6,120.4 459.3,124.4 463.3,132.4 465.3,138.4 466.3,142.4 467.3,147.4 468.5,155.5 468.5,174.5 467.5,183.5 466.5,190.5 464.3,201.6 461.3,213.6 459.3,220.6 452.3,241.6 449.3,249.6 447.3,254.6 442.3,266.6 438.3,275.6 431.3,290.6 399.3,358.6 391.3,374.6 385.3,385.6 369.3,414.6 332.3,481.6 327.3,490.6 324.3,495.6 314.3,510.6 290.6,544.6 263.6,582.6 258.6,589.6 252.6,597.6 244.6,607.6 237.6,615.6 226.6,626.6 220.6,631.6 215.6,635.6 205.6,642.3 193.6,648.3 184.6,651.3 180.6,652.3 173.5,653.5 155.5,653.5 149.5,652.5 143.4,651.3 131.4,647.3 122.4,643.3 113.4,638.3 109.4,635.6 105.4,632.6 101.4,628.6 98.7,624.6 97.5,620.5";

/**
 * A line of words set to the full measure. `em` is the summed width of the
 * words in Casualte Light, so the size follows from the measure alone.
 */
function Line({ em, children }: { em: number; children: ReactNode }) {
  return (
    <div className={s.line} style={{ "--em": em } as CSSProperties}>
      {children}
    </div>
  );
}

/**
 * C, The Eye. Red, black, and the mark. The menu is one block of type set to
 * a single measure. Going into a room goes in through the iris.
 */
export function Eye() {
  const { view, open, close } = useView();
  const music = <a {...open("music")}>Music</a>;
  const inRed = <a {...open("in-red")}>IN RED</a>;
  const press = <a href={pressKit} {...linkTargetProps(pressKit)}>Press Kit</a>;
  const contact = <Contact revealedClass={s.address} />;
  const circle = (
    <Line em={3.084}>
      <a href={community} {...linkTargetProps(community)}>The Inner Circle</a>
    </Line>
  );
  return (
    <div className={s.stage} data-view={view ?? "home"}>
      <main className={s.frame}>
        <div className={s.home} inert={view !== null} data-on={view === null}>
          <h1 className={s.name}>DANCING IN RED</h1>
          <div className={s.eye} aria-hidden="true">
            <svg viewBox="0 0 566 1000" className={s.mark}>
              <clipPath id="eye-shape"><polygon points={EYE} /></clipPath>
              <image href={mark.src} width="566" height="1000" />
              <g clipPath="url(#eye-shape)">
                <g transform="translate(298.8 383.1) rotate(-61.3)" fill="#100405">
                  <rect className={s.upper} x="-340" y="-220" width="680" height="220" />
                  <rect className={s.lower} x="-340" y="0" width="680" height="220" />
                </g>
              </g>
            </svg>
            <span className={s.iris} />
          </div>
          <nav className={s.menu}>
            {gatherings.length ? (
              <>
                <Line em={3.56}>{music}<a {...open("gatherings")}>Gatherings</a></Line>
                {circle}
                <Line em={3.32}>{inRed}{press}</Line>
                <Line em={3.32}>{contact}</Line>
              </>
            ) : (
              <>
                <Line em={3.084}>{music}{inRed}</Line>
                {circle}
                <Line em={3.55}>{press}{contact}</Line>
              </>
            )}
          </nav>
          <Socials className={s.socials} />
        </div>
        <Rooms view={view} close={close} s={s} />
      </main>
    </div>
  );
}
