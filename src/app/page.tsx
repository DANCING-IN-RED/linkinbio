import Image from "next/image";
import { site } from "@/content/site";
import type { Item } from "@/content/types";
import { Icon } from "@/components/Icon";
import { trackAttrs } from "@/lib/analytics";
import { assetSrc, linkTargetProps } from "@/lib/format";

/** Photo, logo, icons, items. One centred column at every size. */
export default function Page() {
  const { photo, logo, icons, groups } = site;
  return (
    <>
      <main className="mx-auto max-w-[30rem] px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[calc(3rem+env(safe-area-inset-bottom))] sm:pt-10">
        {/* Sized by screen height so the first items show without scrolling. */}
        <Image
          src={assetSrc(photo.src)}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="24rem"
          preload
          className="mx-auto h-[clamp(13rem,38svh,24rem)] w-auto"
        />
        <h1 className="mt-5">
          <Image
            src={assetSrc(logo.src)}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            sizes="4rem"
            preload
            className="mx-auto h-20 w-auto"
          />
        </h1>

        <ul className="mt-3 flex justify-center gap-1">
          {icons.map((link) => (
            <li key={link.id}>
              <a
                href={link.url}
                {...linkTargetProps(link.url)}
                {...trackAttrs("outbound", link.id)}
                aria-label={link.label}
                className="grid size-12 place-items-center transition-opacity hover:opacity-70"
              >
                <Icon name={link.icon} />
              </a>
            </li>
          ))}
        </ul>

        {groups.map((group) => (
          <section key={group.title} className="mt-6">
            <h2 className="font-display text-heading">{group.title}</h2>
            <ul className="mt-2">
              {group.items.map((item) => (
                <li key={item.id} className="border-t border-rule last:border-b">
                  <ItemRow item={item} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
      <JsonLd />
    </>
  );
}

const ROW = "flex w-full items-center gap-4 py-3 transition-opacity hover:opacity-70";

function ItemRow({ item }: { item: Item }) {
  const content = (
    <>
      <Image src={assetSrc(item.thumb)} alt="" width={224} height={224} sizes="3.5rem" loading="eager" className="size-14 shrink-0" />
      <span className="min-w-0 flex-1">
        <span className="block text-row font-medium">{item.title}</span>
        {item.detail ? <span className="mt-0.5 block text-small text-muted">{item.detail}</span> : null}
      </span>
    </>
  );

  if ("url" in item) {
    return (
      <a href={item.url} {...linkTargetProps(item.url)} {...trackAttrs("outbound", item.id)} className={ROW}>
        {content}
      </a>
    );
  }

  return (
    <details className="group">
      <summary className={`${ROW} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
        {content}
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="shrink-0 transition-transform group-open:rotate-180"
        >
          <path d="m3 6 5 5 5-5" />
        </svg>
      </summary>
      <ul className="pb-3 pl-[4.5rem]">
        {item.options.map((option) => (
          <li key={option.id}>
            <a
              href={option.url}
              {...linkTargetProps(option.url)}
              {...trackAttrs("release", option.id)}
              className="flex min-h-11 items-center transition-opacity hover:opacity-70"
            >
              {option.label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

/** Tells search engines which profiles belong to the label. */
function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    sameAs: site.icons.filter((l) => l.url.startsWith("https:")).map((l) => l.url),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
