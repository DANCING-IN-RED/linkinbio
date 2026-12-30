import type { Metadata, Viewport } from "next";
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

export const metadata: Metadata = {
  metadataBase: new URL(new URL(site.url).origin),
  title: site.name,
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: site.name,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0c0101",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>
        {children}
        <OutboundTracker />
        <AnalyticsScript />
      </body>
    </html>
  );
}
