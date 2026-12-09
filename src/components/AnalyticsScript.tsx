import Script from "next/script";
import { site } from "@/content/site";

/** Loads the configured privacy-friendly analytics script, if any. */
export function AnalyticsScript() {
  const a = site.analytics;
  if (a.provider === "plausible") {
    return (
      <Script
        defer
        data-domain={a.domain}
        src={a.scriptSrc ?? "https://plausible.io/js/script.js"}
        strategy="afterInteractive"
      />
    );
  }
  if (a.provider === "umami") {
    return <Script defer data-website-id={a.websiteId} src={a.scriptSrc} strategy="afterInteractive" />;
  }
  return null;
}
