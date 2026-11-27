import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../../lib/motion";

type SprigVariant = "tall" | "wide" | "sprout";

const VARIANTS: Record<
  SprigVariant,
  { viewBox: string; paths: string[]; stem: string }
> = {
  tall: {
    viewBox: "0 0 140 240",
    stem: "M70 234C64 198 76 168 68 136C61 108 68 72 82 34",
    paths: [
      "M68 178C46 172 25 180 12 199C36 208 59 199 68 178Z",
      "M72 146C95 133 116 136 130 154C109 167 87 164 72 146Z",
      "M66 106C44 100 25 107 14 124C35 133 56 125 66 106Z",
      "M74 74C94 62 112 64 124 80C105 92 88 90 74 74Z",
      "M82 34C88 22 98 16 112 16C106 30 96 37 82 34Z",
    ],
  },
  wide: {
    viewBox: "0 0 260 140",
    stem: "M6 118C58 116 104 100 140 72C166 52 196 34 252 24",
    paths: [
      "M74 108C62 88 66 68 84 54C96 74 92 96 74 108Z",
      "M126 80C124 56 136 38 158 30C164 52 150 72 126 80Z",
      "M180 52C184 32 198 20 220 18C218 38 202 52 180 52Z",
      "M58 112C48 128 30 136 8 134C14 116 32 106 58 112Z",
    ],
  },
  sprout: {
    viewBox: "0 0 100 120",
    stem: "M50 114C46 88 54 62 48 36",
    paths: [
      "M48 78C33 72 17 77 8 92C26 98 42 92 48 78Z",
      "M52 58C68 48 84 51 94 64C77 74 61 71 52 58Z",
      "M48 36C44 22 50 10 62 4C66 20 60 32 48 36Z",
    ],
  },
};

/**
 * Hand-drawn botanical line art that draws itself — on mount for the hero,
 * on scroll for everything below. Strokes only, so it stays quiet behind text.
 */
export function Sprig({
  variant = "tall",
  className,
  delay = 0,
  duration = 1.9,
  play = "view",
  strokeWidth = 1.11,
}: {
  variant?: SprigVariant;
  className?: string;
  delay?: number;
  duration?: number;
  play?: "mount" | "view";
  strokeWidth?: number;
}) {
  const reduce = useReducedMotion();
  const { viewBox, paths, stem } = VARIANTS[variant];

  const animation =
    play === "mount"
      ? {
          animate: { pathLength: 1, opacity: 1 },
        }
      : {
          whileInView: { pathLength: 1, opacity: 1 },
          viewport: { once: true, amount: 0.2 },
        };

  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      fill="none"
      className={className}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {reduce ? (
        <>
          <path d={stem} />
          {paths.map((d) => (
            <path key={d} d={d} />
          ))}
        </>
      ) : (
        <>
          <motion.path
            d={stem}
            initial={{ pathLength: 0, opacity: 0 }}
            {...animation}
            transition={{ duration, delay, ease: EASE }}
          />
          {paths.map((d, i) => (
            <motion.path
              key={d}
              d={d}
              initial={{ pathLength: 0, opacity: 0 }}
              {...animation}
              transition={{
                duration: duration * 0.72,
                delay: delay + 0.28 + i * 0.14,
                ease: EASE,
              }}
            />
          ))}
        </>
      )}
    </svg>
  );
}

/** A single leaf, used as a slow ambient drift in section backgrounds. */
export function FloatingLeaf({
  className,
  delay = 0,
  duration = 11,
}: {
  className?: string;
  delay?: number;
  duration?: number;
}) {
  return (
    <span
      aria-hidden="true"
      className={`leaf-drift pointer-events-none absolute ${className ?? ""}`}
      style={{ animationDelay: `${delay}s`, animationDuration: `${duration}s` }}
    >
      <svg viewBox="0 0 40 40" fill="currentColor" className="h-full w-full">
        <path d="M34 5C19 6 8 15 6 31c11 2 21-5 25-15 1-4 2-8 3-11Z" />
      </svg>
    </span>
  );
}
