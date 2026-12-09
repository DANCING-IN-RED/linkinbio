import Image from "next/image";
import { site } from "@/content/site";
import { assetSrc } from "@/lib/format";
import { assetExists } from "@/lib/assets";

/** Name and tagline on the left, the hand-drawn mark on the right. */
export function BrandHeader({ className = "" }: { className?: string }) {
  const { name, tagline } = site;
  // Local files that haven't been added yet are skipped instead of showing
  // a broken image.
  const logo = site.logo && assetExists(site.logo.src) ? site.logo : null;
  const mark = site.mark && assetExists(site.mark.src) ? site.mark : null;

  return (
    <header
      className={`gutter flex items-end justify-between gap-6 pt-[max(1.25rem,env(safe-area-inset-top))] pb-6 lg:pt-14 lg:pb-12 ${className}`}
    >
      <div className="settle min-w-0" style={{ ["--i" as string]: 0 }}>
        <h1>
          {logo ? (
            <Image
              src={assetSrc(logo.src)}
              width={logo.width}
              height={logo.height}
              alt={logo.alt || name}
              preload
              className="h-auto w-full max-w-[15rem]"
            />
          ) : (
            <span className="block text-body font-medium uppercase tracking-[0.1em]">{name}</span>
          )}
        </h1>
        <p className="mt-1 text-small text-muted">{tagline}</p>
      </div>

      {mark ? (
        <Image
          src={assetSrc(mark.src)}
          alt={mark.alt}
          width={mark.width}
          height={mark.height}
          sizes="40px"
          preload
          className="settle h-[3.75rem] w-auto shrink-0 lg:h-[4.5rem]"
          style={{ ["--i" as string]: 1 }}
        />
      ) : null}
    </header>
  );
}
