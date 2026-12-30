"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { site } from "@/content/site";
import type { Event, Links, Picture, Release, Service } from "@/content/types";
import logo from "@/images/logo.webp";
import { trackAttrs } from "@/lib/analytics";
import { linkTargetProps, longDate, shortDate } from "@/lib/format";
import { useUpcoming } from "@/lib/useUpcoming";
import { useView, type View } from "@/lib/useView";
import { Film } from "./Film";
import { hasIcon, Icon } from "./Icon";
import s from "./Confessional.module.css";

const { menu, about, live, releases, confession } = site;
const [latest, ...earlier] = releases;
const events = [...site.gatherings, ...site.tourDates];
const mailto = {
  contact: `mailto:${site.email}`,
  confession: `mailto:${site.email}?subject=${encodeURIComponent(confession?.subject ?? "")}`,
  bookings: `mailto:${site.bookings.email}?subject=${encodeURIComponent(site.bookings.subject)}`,
};
const rooms = (["about", "discography"] as View[]).filter((v) => menu[v]);

/**
 * Black and red only.
 * You arrive in front of a perforated screen with the room glowing behind it.
 * It slides open once. Below: profiles, music, the question, the live set,
 * dates, and the menu, lit through the same screen. About and Discography are rooms that
 * take its place.
 */
export function Confessional() {
  const dates = useUpcoming(events);
  const { view, open, close } = useView(rooms);

  return (
    <main>
      <div className={s.front} data-on={view === null}>
        <header className={s.top}>
          <div className={s.hero}>
            <Film hidden={view !== null} />
            <Image src={logo} alt="" preload className={s.logo} />
          </div>
          <Pills id="social" name={site.name} links={site.socials} />
        </header>

        <div className={s.stack}>
          <Latest {...latest} />
          <div className={s.two}>
            {earlier.slice(0, 2).map((r) => (
              <article key={r.title} className={`${s.block} ${s.row}`}>
                <Shot {...r.cover} />
                <div className={s.panel}>
                  <h2 className={s.subtitle}>{r.title}</h2>
                  <p className={s.small}>{r.artist}</p>
                  <Icons id={r.title} name={r.title} links={r.links} />
                </div>
              </article>
            ))}
          </div>

          {confession ? (
            <section className={s.confession}>
              <a href={mailto.confession}>
                <h2>{confession.question}</h2>
                <p className={s.text}>{confession.line}</p>
              </a>
              <Address href={mailto.confession} email={site.email} />
            </section>
          ) : null}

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

          {dates.length > 0 ? (
            <div className={s.two}>
              {dates.map((e) => (
                <DateBlock key={e.date + e.venue} {...e} />
              ))}
            </div>
          ) : null}

          <div className={`${s.two} ${s.menus}`}>
            <section>
              <h1 className={s.header}>{site.name}</h1>
              <nav className={s.menu} aria-label={site.name}>
                {menu.innerCircle ? <Out id="community" url={site.innerCircle}>The Inner Circle</Out> : null}
                {menu.contact ? <Mail href={mailto.contact} email={site.email}>Contact</Mail> : null}
              </nav>
            </section>
            <section>
              <h2 className={s.header}>IN RED</h2>
              <nav className={s.menu} aria-label="IN RED">
                {menu.about ? <a {...open("about")}>About</a> : null}
                {menu.discography ? <a {...open("discography")}>Discography</a> : null}
                {menu.bookings ? <Mail href={mailto.bookings} email={site.bookings.email}>Bookings</Mail> : null}
                {menu.pressKit ? <Out id="press-kit" url={site.pressKit}>Press Kit</Out> : null}
              </nav>
            </section>
          </div>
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
          </div>
        </article>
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

      <Room id="discography" view={view} close={close}>
        <h2 className={s.title} tabIndex={-1}>Discography</h2>
        <div className={s.wall}>
          {releases.map((r) => (
            <article key={r.title}>
              <Shot {...r.cover} />
              <h3 className={s.subtitle}>{r.title}</h3>
              <p className={s.small}>
                {r.artist}
                <br />
                {r.date.slice(0, 4)}
              </p>
              {r.note ? <p className={s.small}>{r.note}</p> : null}
              <Icons id={r.title} name={r.title} links={r.links} />
            </article>
          ))}
        </div>
      </Room>
    </main>
  );
}

/** The newest release, large, with every store on it. */
function Latest({ title, artist, date, catalogue, cover, links }: Release) {
  return (
    <article id="music" className={`${s.block} ${s.latest}`}>
      <Shot {...cover} eager />
      <div className={s.panel}>
        <h2 className={s.title}>{title}</h2>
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
 * A line that opens the mail app, and then shows the address under it, for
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
