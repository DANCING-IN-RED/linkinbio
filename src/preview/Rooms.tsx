import Image from "next/image";
import type { ReactNode } from "react";
import { linkTargetProps } from "@/lib/format";
import type { Destination } from "@/content/types";
import { duoAlt, duoPhoto, gatherings, live, profiles, releases, type View } from "./content";

type Styles = Record<string, string>;

function Links({ links, s, focusFirst }: { links: Destination[]; s: Styles; focusFirst?: boolean }) {
  return (
    <ul className={s.links}>
      {links.map((l, i) => (
        <li key={l.id}>
          <a href={l.url} {...linkTargetProps(l.url)} {...(focusFirst && i === 0 ? { "data-focus": true } : {})}>
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function Room({ id, view, s, close, children }: { id: View; view: View | null; s: Styles; close: () => void; children: ReactNode }) {
  const isOpen = view === id;
  return (
    <section data-room={id} data-on={isOpen} inert={!isOpen} className={s.room}>
      {children}
      <button type="button" onClick={close} className={s.back}>
        Back
      </button>
    </section>
  );
}

/** Music, Gatherings and IN RED. Same content in every direction; `s` lays it out. */
export function Rooms({ view, close, s, pictures = true }: { view: View | null; close: () => void; s: Styles; pictures?: boolean }) {
  return (
    <>
      <Room id="music" view={view} s={s} close={close}>
        {releases.map((r, i) => (
          <article key={r.title} className={s.release}>
            {pictures ? <Image src={r.cover} alt={r.coverAlt} loading="eager" className={s.cover} /> : null}
            <h2 className={s.title}>{r.title}</h2>
            <p className={s.meta}>
              {r.artist}, {r.date}
            </p>
            <Links links={r.links} s={s} focusFirst={i === 0} />
          </article>
        ))}
      </Room>

      {gatherings.length ? (
        <Room id="gatherings" view={view} s={s} close={close}>
          {gatherings.map((g, i) => (
            <article key={g.name + g.when} className={s.release}>
              <h2 className={s.title}>{g.name}</h2>
              <p className={s.meta}>
                {g.when}, {g.where}
              </p>
              <Links links={[g.link]} s={s} focusFirst={i === 0} />
            </article>
          ))}
        </Room>
      ) : null}

      <Room id="in-red" view={view} s={s} close={close}>
        <article className={s.release}>
          {pictures ? <Image src={duoPhoto} alt={duoAlt} loading="eager" className={s.photo} /> : null}
          <h2 className={s.title}>IN RED</h2>
          <p className={s.meta}>Leo Bakiri, Tim Parelias</p>
          <Links links={[...profiles, live]} s={s} focusFirst />
        </article>
      </Room>
    </>
  );
}
