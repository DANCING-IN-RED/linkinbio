import type { CommunitySignup } from "@/content/types";
import { trackAttrs } from "@/lib/analytics";
import { linkTargetProps } from "@/lib/format";
import { Arrow } from "./Arrow";

/**
 * The Inner Circle. Links out to the configured community (WhatsApp, Laylo,
 * mailing list…). Deliberately no fake in-page email form: when a real
 * signup endpoint exists, build the form here against it.
 */
export function CommunitySection({
  community,
  title,
  line,
  cta,
}: {
  community: CommunitySignup;
  title: string;
  line: string | null;
  cta: string;
}) {
  if (!community.url) return null;
  return (
    <section id="inner-circle" aria-labelledby="inner-circle-title" className="gutter mt-14">
      <div className="border-t border-rule pt-5">
        <h2 id="inner-circle-title" className="text-heading font-medium">
          {title}
        </h2>
        {line ? <p className="mt-1.5 text-muted">{line}</p> : null}
        <a
          href={community.url}
          {...linkTargetProps(community.url)}
          {...trackAttrs("community", `community-${community.provider}`)}
          aria-label={`${cta}: ${title}${community.note ? ` (${community.note})` : ""}`}
          className="group mt-6 flex min-h-14 items-center justify-between border border-ink px-5 transition-colors duration-300 hover:bg-ink hover:text-bg focus-visible:bg-ink focus-visible:text-bg"
        >
          <span className="font-medium">{cta}</span>
          <Arrow className="arrow" />
        </a>
        {community.note ? <p className="mt-2.5 text-small text-muted">{community.note}</p> : null}
      </div>
    </section>
  );
}
