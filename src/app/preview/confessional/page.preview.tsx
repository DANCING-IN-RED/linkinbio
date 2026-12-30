import type { Metadata } from "next";
import { Confessional } from "@/preview/Confessional";

export const metadata: Metadata = { title: "B, The Confessional", robots: { index: false } };

export default function Page() {
  return <Confessional />;
}
