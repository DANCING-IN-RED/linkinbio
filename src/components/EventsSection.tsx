import Image from "next/image";
import type { GatheringEvent } from "@/content/types";
import { trackAttrs } from "@/lib/analytics";
import { assetSrc, linkTargetProps, parseDate } from "@/lib/format";
import { Arrow } from "./Arrow";

/** Upcoming gatherings. Renders nothing when there are none. */
export function EventsSection({ events, title }: { events: GatheringEvent[]; title: string }) {
  if (!events.length) return null;
  const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <section id="gatherings" aria-labelledby="gatherings-title" className="gutter mt-14">
      <h2 id="gatherings-title" className="border-t border-rule pt-5 font-display text-heading">
        {title}
      </h2>
      <ol className="mt-3">
        {sorted.map((event) => (
          <EventRow key={event.id} event={event} />
        ))}
      </ol>
    </section>
  );
}

function EventRow({ event }: { event: GatheringEvent }) {
  const d = parseDate(event.date);
  const place = [event.venue, event.city].filter(Boolean).join(", ");
  return (
    <li className="group relative border-b border-rule">
      {event.image ? (
        <div className="relative mt-4 aspect-[3/2] overflow-hidden">
          <Image
            src={assetSrc(event.image.src)}
            alt={event.image.alt}
            fill
            sizes="(min-width: 576px) 33rem, calc(100vw - 2.5rem)"
            className="object-cover"
          />
        </div>
      ) : null}
      <div className="grid grid-cols-[3.25rem_1fr_auto] items-start gap-x-4 py-4">
        <time dateTime={event.date} className="flex flex-col pt-0.5">
          <span className="text-[1.75rem] font-medium leading-none tracking-[-0.03em] tabular-nums">{d.day}</span>
          <span className="mt-1 text-small text-muted">{d.month}</span>
        </time>
        <div className="min-w-0">
          <h3 className="text-row font-medium">{event.name}</h3>
          <p className="mt-1 text-small text-muted">
            {place} · {d.weekday}
            {event.time ? ` ${event.time}` : ""}
          </p>
          {event.note ? <p className="mt-1 text-small">{event.note}</p> : null}
        </div>
        <a
          href={event.cta.url}
          {...linkTargetProps(event.cta.url)}
          {...trackAttrs("event", event.id)}
          aria-label={`${event.cta.label}: ${event.name}, ${d.day} ${d.month} ${d.year}, ${event.city}`}
          className="inline-flex min-h-11 items-center gap-1.5 text-small font-medium after:absolute after:inset-0 after:content-['']"
        >
          <span className="u-draw">{event.cta.label}</span>
          <Arrow direction="ne" className="arrow-ne" />
        </a>
      </div>
    </li>
  );
}
