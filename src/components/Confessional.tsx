"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { site } from "@/content/site";
import type { Card, Event, Links, Picture, Release, Service } from "@/content/types";
import logo from "@/images/logo.webp";
import { trackAttrs } from "@/lib/analytics";
import { linkTargetProps, longDate, shortDate } from "@/lib/format";
import { useUpcoming } from "@/lib/useUpcoming";
import { useView, type View } from "@/lib/useView";
import { Film } from "./Film";
import { hasIcon, Icon } from "./Icon";
import s from "./Confessional.module.css";

const { menu, about, label, live, releases } = site;
const [latest, ...earlier] = releases;
const mailto = {
  contact: `mailto:${site.email}`,
  bookings: `mailto:${site.bookings.email}?subject=${encodeURIComponent(site.bookings.subject)}`,
};
const rooms = (
  [
    ["about", menu.about],
    ["music", menu.newMusic],
    ["label", menu.label],
  ] as [View, Card | null][]
).flatMap(([room, card]) => (card ? [room] : []));

/**
 * Black and red only.
 * The front page is one screen: film and logo, profiles, four cards.
 * Press Kit opens the PDF; the other three open a room that takes its place.
 */
export function Confessional() {
  const gatherings = useUpcoming(site.gatherings);
  const tourDates = useUpcoming(site.tourDates);
  const { view, open, close } = useView(rooms);

  return (
    <main>
      <div className={s.front} data-on={view === null}>
        <h1 className="sr-only">{site.name}</h1>
        <div className={s.hero}>
          <Film className={s.film} paused={view !== null} />
          <Image src={logo} alt="" preload className={s.logo} />
        </div>
        <div className={s.side}>
          <Pills id="social" name={site.name} links={site.socials} />
          <nav className={s.cards} aria-label={site.name}>
            {menu.about ? <a {...open("about")} className={s.card}><Face {...menu.about} /></a> : null}
            {menu.newMusic ? <a {...open("music")} className={s.card}><Face {...menu.newMusic} /></a> : null}
            {menu.pressKit ? <Out id="press-kit" url={site.pressKit} className={s.card}><Face {...menu.pressKit} /></Out> : null}
            {menu.label ? <a {...open("label")} className={s.card}><Face {...menu.label} /></a> : null}
          </nav>
        </div>
      </div>

      <Room id="about" view={view} close={close}>
        <article className={s.intro}>
          <Shot {...about.photo} eager />
          <div>
            <h2 className={s.title} tabIndex={-1}>IN RED</h2>
            {about.biography.map((p) => (
              <p key={p} className={s.text}>{p}</p>
            ))}
            <Icons id="in-red" name="IN RED" links={about.links} />
            <div className={s.bars}>
              <Mail href={mailto.bookings} email={site.bookings.email}>Bookings</Mail>
            </div>
          </div>
        </article>
        <Dates events={tourDates} />
        <div className={s.pair}>
          {about.artists.map((a) => (
            <article key={a.name}>
              {a.photo ? <Shot {...a.photo} /> : null}
              <h3 className={s.subtitle}>{a.name}</h3>
              <Icons id={a.name} name={a.name} links={a.links} />
            </article>
          ))}
        </div>
      </Room>

      <Room id="music" view={view} close={close}>
        <h2 className="sr-only" tabIndex={-1}>New Music</h2>
        <Latest {...latest} />
        <div className={s.wall}>
          {earlier.map((r) => (
            <article key={r.title} className={s.card}>
              <Image src={r.cover.image} alt={r.cover.alt} loading="lazy" />
              <div className={s.face}>
                <h3 className={s.subtitle}>{r.title}</h3>
                <p className={s.small}>{r.artist}</p>
                {r.note ? <p className={s.small}>{r.note}</p> : null}
                <Icons id={r.title} name={r.title} links={r.links} />
              </div>
            </article>
          ))}
        </div>
        {live ? (
          <Out id="live" url={live.url} className={`${s.block} ${s.live}`}>
            <Shot {...live.cover} />
            <span className={s.panel}>
              <span>
                <span className={s.subtitle}>{live.title}</span>
                <span className={s.small}>{live.detail}</span>
              </span>
              <svg aria-hidden="true" viewBox="0 0 24 24" className={s.play}>
                <path d="M4 1.5v21L22.5 12z" />
              </svg>
            </span>
          </Out>
        ) : null}
      </Room>

      <Room id="label" view={view} close={close}>
        <article className={s.intro}>
          <Image src={logo} alt="" className={s.mark} />
          <div>
            <h2 className={s.title} tabIndex={-1}>{site.name}</h2>
            {label.text.map((p) => (
              <p key={p} className={s.text}>{p}</p>
            ))}
            <div className={s.bars}>
              <Out id="community" url={site.innerCircle}>The Inner Circle</Out>
              <Mail href={mailto.contact} email={site.email}>Contact</Mail>
            </div>
          </div>
        </article>
        <Dates events={gatherings} />
      </Room>
    </main>
  );
}

function Face({ title, line, image }: Card) {
  return (
    <>
      <Image src={image} alt="" preload />
      <span className={s.face}>
        <span className={s.name}>{title}</span>
        <span className={s.small}>{line}</span>
      </span>
    </>
  );
}

/** The newest release, large, with every store on it. */
function Latest({ title, artist, date, catalogue, cover, links }: Release) {
  return (
    <article className={`${s.block} ${s.latest}`}>
      <Shot {...cover} eager />
      <div className={s.panel}>
        <h3 className={s.title}>{title}</h3>
        <p className={s.text}>
          {artist}
          <br />
          {catalogue ? `${catalogue}, ` : null}
          {longDate(date)}
        </p>
        <Pills id={title} name={title} links={links} />
      </div>
    </article>
  );
}

function Dates({ events }: { events: Event[] }) {
  if (events.length === 0) return null;
  return (
    <div className={s.dates}>
      {events.map((e) => (
        <DateBlock key={e.date + e.venue} {...e} />
      ))}
    </div>
  );
}

function DateBlock({ name, date, venue, city, link }: Event) {
  const inside = (
    <>
      <time dateTime={date} className={s.day}>{shortDate(date)}</time>
      <span className={s.panel}>
        <span className={s.subtitle}>{name ?? venue}</span>
        <span className={s.small}>{name ? `${venue}, ${city}` : city}</span>
        {link ? <span className={s.go}>{link.label}</span> : null}
      </span>
    </>
  );
  const className = `${s.block} ${s.row} ${s.date}`;
  return link ? <Out id={date} url={link.url} className={className}>{inside}</Out> : <div className={className}>{inside}</div>;
}

function Room({ id, view, close, children }: { id: View; view: View | null; close: () => void; children: ReactNode }) {
  return (
    <section className={s.room} data-room={id} data-on={view === id}>
      {children}
      <div className={s.back}>
        <button type="button" onClick={close}>Back</button>
      </div>
    </section>
  );
}

function Shot({ image, alt, eager }: Picture & { eager?: boolean }) {
  return <Image src={image} alt={alt} loading={eager ? "eager" : "lazy"} className={s.shot} />;
}

const services: Record<Service, string> = {
  instagram: "Instagram",
  spotify: "Spotify",
  appleMusic: "Apple Music",
  youtubeMusic: "YouTube Music",
  soundcloud: "SoundCloud",
  youtube: "YouTube",
  beatport: "Beatport",
};
const entries = (links: Links) => (Object.keys(services) as Service[]).flatMap((k) => (links[k] ? [{ k, url: links[k] }] : []));

/** Links as words. */
function Pills({ id, name, links }: { id: string; name: string; links: Links }) {
  return (
    <nav className={s.pills} aria-label={`${name} links`}>
      {entries(links).map(({ k, url }) => (
        <Out key={k} id={`${id}-${k}`} url={url}>{services[k]}</Out>
      ))}
    </nav>
  );
}

/** Links as icons, where there is no room for words. */
function Icons({ id, name, links }: { id: string; name: string; links: Links }) {
  return (
    <ul className={s.icons} aria-label={`${name} links`}>
      {entries(links)
        .filter(({ k }) => hasIcon(k))
        .map(({ k, url }) => (
          <li key={k}>
            <Out id={`${id}-${k}`} url={url} label={`${name}, ${services[k]}`}>
              <Icon name={k} />
            </Out>
          </li>
        ))}
    </ul>
  );
}

function Out({ id, url, label, className, children }: { id: string; url: string; label?: string; className?: string; children: ReactNode }) {
  return (
    <a href={url} aria-label={label} className={className} {...linkTargetProps(url)} {...trackAttrs("outbound", id)}>
      {children}
    </a>
  );
}

/**
 * A bar that opens the mail app, and then shows the address under it, for
 * where no mail app answers (in-app browsers, some desktops).
 */
function Mail({ href, email, children }: { href: string; email: string; children: ReactNode }) {
  const [asked, setAsked] = useState(false);
  return (
    <div aria-live="polite">
      <a href={href} onClick={() => setAsked(true)}>{children}</a>
      {asked ? <Address href={href} email={email} /> : null}
    </div>
  );
}

function Address({ href, email }: { href: string; email: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Older in-app browsers: copy through a selected field instead.
      const field = Object.assign(document.createElement("textarea"), { value: email, readOnly: true });
      field.style.cssText = "position:fixed;opacity:0";
      document.body.append(field);
      field.select();
      const done = document.execCommand("copy");
      field.remove();
      if (!done) return;
    }
    setCopied(true);
  };
  return (
    <p className={s.line}>
      <a href={href}>{email}</a>
      <button type="button" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
    </p>
  );
}
