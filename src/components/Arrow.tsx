type Direction = "right" | "ne" | "down" | "up";

// Drawn by hand-ish: slightly bowed strokes with round ends, to sit with the
// ink lines of the cover rather than read as a UI icon.
const PATHS: Record<Direction, string> = {
  right: "M2.2 8.3C5.5 8 9 7.8 13 8M9.3 4.2C10.6 5.6 11.8 6.9 13 8 11.7 9.2 10.5 10.5 9.4 11.9",
  ne: "M4.1 12C6.8 9.4 9.4 6.7 11.9 4.1M5.8 4.3C7.9 4.1 9.9 4 11.9 4.1 12 6.1 11.9 8.2 11.7 10.2",
  down: "M7.9 2.2C8 5.6 8.1 9.2 8 13M4.2 9.3C5.6 10.6 6.9 11.8 8 13 9.2 11.7 10.5 10.5 11.9 9.4",
  up: "M8.1 13.8C8 10.4 7.9 6.8 8 3M4.2 6.7C5.6 5.4 6.9 4.2 8 3 9.2 4.3 10.5 5.5 11.9 6.6",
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
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      <path d={PATHS[direction]} />
    </svg>
  );
}
