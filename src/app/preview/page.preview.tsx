import type { Metadata } from "next";
import s from "@/preview/Compare.module.css";

export const metadata: Metadata = { title: "Three directions", robots: { index: false } };

const directions = [
  { path: "/preview/veil", name: "A, The Veil" },
  { path: "/preview/confessional", name: "B, The Confessional" },
  { path: "/preview/eye", name: "C, The Eye" },
];

/** Side-by-side comparison at real phone and desktop sizes. */
export default function Page() {
  return (
    <main className={s.page}>
      {directions.map((d) => (
        <section key={d.path} className={s.row}>
          <h2>
            <a href={d.path}>{d.name}</a>
          </h2>
          <div className={s.pair}>
            <div className={s.phone}>
              <iframe src={d.path} title={`${d.name}, phone`} />
            </div>
            <div className={s.desktop}>
              <iframe src={d.path} title={`${d.name}, desktop`} />
            </div>
          </div>
        </section>
      ))}
    </main>
  );
}
