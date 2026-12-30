"use client";

import Image from "next/image";
import { useState, type CSSProperties, type ReactNode } from "react";
import { site } from "@/content/site";
import type { Event, Links, Picture, Service } from "@/content/types";
import logo from "@/images/logo.webp";
import { trackAttrs } from "@/lib/analytics";
import { linkTargetProps, longDate } from "@/lib/format";
import { useUpcoming } from "@/lib/useUpcoming";
import { useView, type View } from "@/lib/useView";
import { Icon } from "./Icon";
import s from "./Confessional.module.css";

const { menu, about } = site;
const music = site.releases.filter((r) => r.showIn.includes("music"));
const discography = site.releases.filter((r) => r.showIn.includes("discography"));
const mailto = {
  contact: `mailto:${site.email}`,
  bookings: `mailto:${site.bookings.email}?subject=${encodeURIComponent(site.bookings.subject)}`,
};

/**
 * Red on black, nothing else.
 * Two headers, the label and the duo, each with its links. A room takes the
 * place of the menu; where it has a picture, the logo slides aside for it.
 */
export function Confessional() {
  const gatherings = useUpcoming(site.gatherings);
  const tourDates = useUpcoming(site.tourDates);
  const has: Record<View, boolean> = {
    music: menu.music && music.length > 0,
    gatherings: menu.gatherings && gatherings.length > 0,
    about: menu.about,
    discography: menu.discography && discography.length > 0,
    "tour-dates": menu.tourDates && tourDates.length > 0,
  };
  const { view, open, close } = useView((Object.keys(has) as View[]).filter((v) => has[v]));
  const [mail, setMail] = useState<keyof typeof mailto | null>(null);

  const label = [
    has.music && <a key="music" {...open("music")}>Music</a>,
    has.gatherings && <a key="gatherings" {...open("gatherings")}>Gatherings</a>,
    menu.innerCircle && <Out key="circle" id="community" url={site.innerCircle}>The Inner Circle</Out>,
    menu.contact && <a key="contact" href={mailto.contact} onClick={() => setMail("contact")}>Contact</a>,
  ].filter(Boolean);
  const duo = [
    has.about && <a key="about" {...open("about")}>About</a>,
    has.discography && <a key="discography" {...open("discography")}>Discography</a>,
    has["tour-dates"] && <a key="tour" {...open("tour-dates")}>Tour Dates</a>,
    menu.bookings && <a key="bookings" href={mailto.bookings} onClick={() => setMail("bookings")}>Bookings</a>,
    menu.pressKit && <Out key="press" id="press-kit" url={site.pressKit}>Press Kit</Out>,
  ].filter(Boolean);

  const { featured } = site;
  const room = featured?.url.startsWith("#") ? (featured.url.slice(1) as View) : null;

  return (
    <div className={s.stage} data-view={view ?? "home"} style={{ "--rows": Math.max(label.length, duo.length) } as CSSProperties}>
      <div className={s.opening}>
        <Image src={logo} alt="" preload className={s.logo} />
      </div>

      <main>
        <div className={s.room} data-on={view === null}>
          <div className={s.spread}>
            <div className={s.slot} />
            <div className={s.words}>
              <div className={s.menus}>
                <section>
                  <h1 className={s.header}>{site.name}</h1>
                  <nav className={s.menu} aria-label={site.name}>{label}</nav>
                </section>
                <section>
                  <h2 className={s.header}>IN RED</h2>
                  <nav className={s.menu} aria-label="IN RED">{duo}</nav>
                </section>
              </div>
              <div className={s.line} aria-live="polite">
                {mail ? (
                  <Address key={mail} href={mailto[mail]} email={mail === "contact" ? site.email : site.bookings.email} />
                ) : featured ? (
                  room ? <a {...open(room)}>{featured.label}</a> : <Out id="featured" url={featured.url}>{featured.label}</Out>
                ) : null}
              </div>
              <Icons id="social" name={site.name} links={site.socials} />
            </div>
          </div>
        </div>

        <Room id="music" view={view} close={close}>
          {music.map((r) => (
            <article key={r.title} className={s.spread}>
              <Shot {...r.cover} eager className={s.slot} />
              <div className={s.words}>
                <h2 className={s.title} tabIndex={-1}>{r.title}</h2>
                <p className={s.text}>
                  {r.artist}
                  <br />
                  {r.catalogue ? `${r.catalogue}, ` : null}
                  {longDate(r.date)}
                </p>
                <Named id={r.title} links={r.links} />
              </div>
            </article>
          ))}
        </Room>

        <Room id="gatherings" view={has.gatherings ? view : null} close={close}>
          <Dates title="Gatherings" events={gatherings} />
        </Room>

        <Room id="about" view={view} close={close}>
          <article className={s.spread}>
            <Shot {...about.photo} eager className={s.slot} />
            <div className={s.words}>
              <h2 className={s.title} tabIndex={-1}>IN RED</h2>
              {about.biography.map((p) => (
                <p key={p} className={s.text}>{p}</p>
              ))}
              <Icons id="in-red" name="IN RED" links={about.links} />
              {about.live ? (
                <div className={s.line}>
                  <Out id="live" url={about.live.url}>{about.live.label}</Out>
                </div>
              ) : null}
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
          <h2 className="sr-only" tabIndex={-1}>Discography</h2>
          <div className={s.wall}>
            {discography.map((r) => (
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

        <Room id="tour-dates" view={has["tour-dates"] ? view : null} close={close}>
          <Dates title="Tour Dates" events={tourDates} />
        </Room>
      </main>
    </div>
  );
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

function Shot({ image, alt, eager, className }: Picture & { eager?: boolean; className?: string }) {
  return <Image src={image} alt={alt} loading={eager ? "eager" : "lazy"} className={`${s.shot} ${className ?? ""}`} />;
}

function Dates({ title, events }: { title: string; events: Event[] }) {
  return (
    <div className={s.spread}>
      <div className={s.slot} />
      <div className={s.words}>
        <h2 className="sr-only" tabIndex={-1}>{title}</h2>
        {events.map((e) => (
          <article key={e.date + e.venue} className={s.event}>
            <h3 className={s.title}>{e.name ?? e.venue}</h3>
            <p className={s.text}>
              <time dateTime={e.date}>{longDate(e.date)}</time>
              <br />
              {e.name ? `${e.venue}, ` : null}
              {e.city}
            </p>
            {e.link ? (
              <div className={s.menu}>
                <Out id={e.date} url={e.link.url}>{e.link.label}</Out>
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}

const services: Record<Service, string> = {
  instagram: "Instagram",
  spotify: "Spotify",
  appleMusic: "Apple Music",
  youtubeMusic: "YouTube Music",
  soundcloud: "SoundCloud",
  beatport: "Beatport",
};
const entries = (links: Links) => (Object.keys(services) as Service[]).flatMap((k) => (links[k] ? [{ k, url: links[k] }] : []));

/** Links as words. */
function Named({ id, links }: { id: string; links: Links }) {
  return (
    <div className={`${s.menu} ${s.stores}`}>
      {entries(links).map(({ k, url }) => (
        <Out key={k} id={`${id}-${k}`} url={url}>{services[k]}</Out>
      ))}
    </div>
  );
}

/** Links as icons. YouTube Music has none, so it is only named in Music. */
function Icons({ id, name, links }: { id: string; name: string; links: Links }) {
  return (
    <ul className={s.icons} aria-label={`${name} links`}>
      {entries(links)
        .filter(({ k }) => k !== "youtubeMusic")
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

function Out({ id, url, label, children }: { id: string; url: string; label?: string; children: ReactNode }) {
  return (
    <a href={url} aria-label={label} {...linkTargetProps(url)} {...trackAttrs("outbound", id)}>
      {children}
    </a>
  );
}

/**
 * Appears once Contact or Bookings has asked for the mail app, so the address
 * is still there where no mail app answers (in-app browsers, some desktops).
 */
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
    <>
      <a href={href}>{email}</a>
      <button type="button" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
    </>
  );
}
