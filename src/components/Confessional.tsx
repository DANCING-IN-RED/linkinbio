"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { site } from "@/content/site";
import type { Destination } from "@/content/types";
import dark from "@/images/screen-dark.webp";
import lit from "@/images/screen-lit.webp";
import wall from "@/images/wall.webp";
import { trackAttrs } from "@/lib/analytics";
import { linkTargetProps } from "@/lib/format";
import { useView, type View } from "@/lib/useView";
import { Icon } from "./Icon";
import s from "./Confessional.module.css";

/**
 * One small window in a dark wall. The mark is the lamp behind the screen.
 * Music and IN RED slide the screen aside; the picture is behind it.
 */
export function Confessional() {
  const { view, open, close } = useView();
  const { releases, gatherings, inRed } = site;
  const pictures = [
    { id: "music", ...releases[0].cover },
    { id: "in-red", ...inRed.photo },
  ];

  return (
    <div className={s.stage} data-view={view ?? "home"}>
      <div className={s.wall}>
        <Image src={wall} alt="" preload className={s.plaster} />
        <div className={s.opening}>
          {pictures.map((p) => (
            <Image
              key={p.id}
              src={p.image}
              alt={p.alt}
              aria-hidden={view !== p.id}
              loading="eager"
              className={s.picture}
              data-on={view === p.id}
            />
          ))}
          <div className={s.screen}>
            <Image src={dark} alt="" preload />
            <Image src={lit} alt="" preload className={s.lamp} />
          </div>
        </div>
      </div>

      <main className={s.side}>
        <div className={s.panel} inert={view !== null} data-on={view === null}>
          <h1 className={s.name}>{site.name}</h1>
          <nav className={s.menu}>
            <a {...open("music")}>Music</a>
            {gatherings.length ? <a {...open("gatherings")}>Gatherings</a> : null}
            <Out id="community" label="The Inner Circle" url={site.innerCircle} />
            <a {...open("in-red")}>IN RED</a>
            <Out id="press-kit" label="Press Kit" url={site.pressKit} />
            <Contact />
          </nav>
          <ul className={s.socials} aria-label="Social">
            {site.socials.map((l) => (
              <li key={l.id}>
                <a href={l.url} {...linkTargetProps(l.url)} {...trackAttrs("outbound", l.id)} aria-label={l.label}>
                  <Icon name={l.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <Room id="music" view={view} close={close}>
          {releases.map((r) => (
            <Entry key={r.title} title={r.title} detail={`${r.artist}, ${r.date}`} links={r.links} />
          ))}
        </Room>
        {gatherings.length ? (
          <Room id="gatherings" view={view} close={close}>
            {gatherings.map((g) => (
              <Entry key={g.link.id} title={g.name} detail={`${g.when}, ${g.where}`} links={[g.link]} />
            ))}
          </Room>
        ) : null}
        <Room id="in-red" view={view} close={close}>
          <Entry title="IN RED" detail={inRed.members} links={inRed.links} />
        </Room>
      </main>
    </div>
  );
}

function Room({ id, view, close, children }: { id: View; view: View | null; close: () => void; children: ReactNode }) {
  return (
    <section data-room={id} data-on={view === id} inert={view !== id} className={s.panel}>
      {children}
      <button type="button" onClick={close} className={s.back}>
        Back
      </button>
    </section>
  );
}

function Entry({ title, detail, links }: { title: string; detail: string; links: Destination[] }) {
  return (
    <article className={s.entry}>
      <h2 className={s.name} tabIndex={-1}>
        {title}
      </h2>
      <p className={s.detail}>{detail}</p>
      <div className={s.links}>
        {links.map((l) => (
          <Out key={l.id} {...l} />
        ))}
      </div>
    </article>
  );
}

function Out({ id, label, url }: Destination) {
  return (
    <a href={url} {...linkTargetProps(url)} {...trackAttrs("outbound", id)}>
      {label}
    </a>
  );
}

/**
 * Opens an email. The word also turns into the address, so it still works
 * where no mail app answers (in-app browsers, some desktops).
 */
function Contact() {
  const [shown, setShown] = useState(false);
  return (
    <a href={`mailto:${site.email}`} onClick={() => setShown(true)} aria-label={`Contact, ${site.email}`} className={shown ? s.address : undefined}>
      {shown ? site.email : "Contact"}
    </a>
  );
}
