import { Confessional } from "@/components/Confessional";
import { site } from "@/content/site";

/** Tells search engines which profiles belong to the label. */
const jsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  email: site.email,
  sameAs: site.socials.map((s) => s.url),
}).replace(/</g, "\\u003c");

export default function Page() {
  return (
    <>
      <Confessional />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </>
  );
}
