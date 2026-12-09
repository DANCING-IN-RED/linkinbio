import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { Instrument_Sans } from "next/font/google";
import localFont from "next/font/local";
import { site } from "@/content/site";
import { AnalyticsScript } from "@/components/AnalyticsScript";
import { OutboundTracker } from "@/components/OutboundTracker";
import "./globals.css";

// Self-hosted at build time by next/font (SIL Open Font License).
const sans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
});

// Header and title face: ATP Casualte Heavy (Typeparties), the brand's own
// display font. Subset to Latin from the supplied OTF; see README.
const display = localFont({
  src: "../fonts/atp-casualte-heavy.woff2",
  variable: "--font-casualte",
  weight: "850",
  display: "swap",
});

const { release } = site;
const title = `${site.name} — ${release.title} out now`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title,
    description: site.description,
    images: [
      {
        url: release.artwork.src,
        width: release.artwork.width,
        height: release.artwork.height,
        alt: `${release.title} — ${release.artist}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images: [release.artwork.src],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: site.theme.background,
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const themeVars = {
  "--c-bg": site.theme.background,
  "--c-ink": site.theme.ink,
} as CSSProperties;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} antialiased`}
      style={themeVars}
    >
      <body className="min-h-dvh bg-bg text-ink">
        {children}
        <OutboundTracker />
        <AnalyticsScript />
      </body>
    </html>
  );
}
