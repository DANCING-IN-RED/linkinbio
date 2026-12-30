import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { Veil } from "@/preview/Veil";

const text = Archivo({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font-text" });
export const metadata: Metadata = { title: "A, The Veil", robots: { index: false } };

export default function Page() {
  return (
    <div className={text.variable}>
      <Veil />
    </div>
  );
}
