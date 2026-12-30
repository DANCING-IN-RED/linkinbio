import type { Metadata } from "next";
import localFont from "next/font/local";
import { Eye } from "@/preview/Eye";

const light = localFont({ src: "../../../fonts/atp-casualte-light.woff2", variable: "--font-light", weight: "300" });
export const metadata: Metadata = { title: "C, The Eye", robots: { index: false } };

export default function Page() {
  return (
    <div className={light.variable}>
      <Eye />
    </div>
  );
}
