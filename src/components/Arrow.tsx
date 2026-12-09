type Direction = "right" | "ne" | "down" | "up";

const PATHS: Record<Direction, string> = {
  right: "M2 8h11M9 4l4 4-4 4",
  ne: "M4 12 12 4M5.5 4H12v6.5",
  down: "M8 2v11M4 9l4 4 4-4",
  up: "M8 14V3M4 7l4-4 4 4",
};

/** Hairline arrow drawn to sit on the text baseline at label sizes. */
export function Arrow({
  direction = "right",
  className = "",
}: {
  direction?: Direction;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="square"
      className={`shrink-0 ${className}`}
    >
      <path d={PATHS[direction]} />
    </svg>
  );
}
