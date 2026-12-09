import type { Destination, LinkItem } from "@/content/types";
import { trackAttrs } from "@/lib/analytics";
import { linkTargetProps } from "@/lib/format";
import { Arrow } from "./Arrow";

/**
 * Plain list of destinations separated by hand-drawn hairlines. The first
 * row gathers the artist's own profiles so each service appears once.
 */
export function EditorialLinkList({
  artist,
  links,
}: {
  artist: { name: string; links: Destination[] };
  links: LinkItem[];
}) {
  const profiles = artist.links.filter((l) => l.url);
  const visible = links.filter((l) => l.url && l.visible !== false);
  if (!visible.length && !profiles.length) return null;

  return (
    <nav aria-label="Links" className="gutter mt-14">
      <ul className="rule-top">
        {profiles.length ? (
          <li className="rule-bottom flex min-h-14 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3">
            <span className="text-row font-medium">{artist.name}</span>
            <span className="flex flex-wrap items-center gap-x-4 text-body">
              {profiles.map((p) => (
                <a
                  key={p.id}
                  href={p.url!}
                  {...linkTargetProps(p.url!)}
                  {...trackAttrs("outbound", p.id)}
                  aria-label={`${artist.name} on ${p.label}`}
                  className="u-rest -my-2 inline-block py-2"
                >
                  {p.label}
                </a>
              ))}
            </span>
          </li>
        ) : null}

        {visible.map((link) => {
          const url = link.url!;
          const external = !url.startsWith("mailto:");
          return (
            <li key={link.id} className="rule-bottom">
              <a
                href={url}
                {...linkTargetProps(url)}
                {...trackAttrs("outbound", link.id)}
                className="group flex min-h-14 items-center justify-between gap-4 py-3"
              >
                <span className="shrink-0 text-row font-medium">
                  <span className="u-draw">{link.label}</span>
                </span>
                <span className="flex min-w-0 items-center gap-2.5 text-small text-muted">
                  {link.detail ? <span className="truncate">{link.detail}</span> : null}
                  <Arrow
                    direction={external ? "ne" : "right"}
                    className={`text-ink ${external ? "arrow-ne" : "arrow"}`}
                  />
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
