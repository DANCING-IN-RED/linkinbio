"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { site } from "@/content/site";
import type { Destination } from "@/content/types";
import screen from "@/images/screen.webp";
import { trackAttrs } from "@/lib/analytics";
import { linkTargetProps } from "@/lib/format";
import { useView, type View } from "@/lib/useView";
import { Icon } from "./Icon";
import s from "./Confessional.module.css";

/**
 * Red on black, nothing else. The mark is the lamp behind a screen.
 * Two headers, the label and the duo, each with its links. Music and Profile
 * slide the screen aside; the picture is behind it.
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
        <Image src={screen} alt="" preload className={s.screen} />
      </div>

      <main className={s.side}>
        <div className={s.panel} inert={view !== null} data-on={view === null}>
          <section className={s.group}>
            <h1 className={s.name}>{site.name}</h1>
            <nav className={s.links} aria-label={site.name}>
              <a {...open("music")}>Music</a>
              {gatherings.length ? <a {...open("gatherings")}>Gatherings</a> : null}
              <Out id="community" label="The Inner Circle" url={site.innerCircle} />
              <Contact />
            </nav>
          </section>
          <section className={s.group}>
            <h2 className={s.name}>IN RED</h2>
            <nav className={s.links} aria-label="IN RED">
              <a {...open("in-red")}>Profile</a>
              <Out id="press-kit" label="Press Kit" url={site.pressKit} />
            </nav>
          </section>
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
