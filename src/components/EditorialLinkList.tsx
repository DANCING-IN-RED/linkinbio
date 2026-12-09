import type { LinkItem } from "@/content/types";
import { trackAttrs } from "@/lib/analytics";
import { linkTargetProps } from "@/lib/format";
import { Arrow } from "./Arrow";

/** Plain list of destinations separated by hairlines. */
export function EditorialLinkList({ links }: { links: LinkItem[] }) {
  const visible = links.filter((l) => l.url && l.visible !== false);
  if (!visible.length) return null;

  return (
    <nav aria-label="Links" className="gutter mt-14">
      <ul className="border-t border-rule">
        {visible.map((link) => {
          const url = link.url!;
          const external = !url.startsWith("mailto:");
          return (
            <li key={link.id} className="border-b border-rule">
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
