import { useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { scrollToTop } from "../../hooks/useLenis";

/**
 * A growth line in the left margin: the stem fills as you read and a leaf
 * travels with it. It is the back-to-top control, and unlike a floating
 * button it never sits on top of content.
 */
export function SproutProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const leafTop = useTransform(progress, [0, 1], ["0%", "100%"]);
  const leafOpacity = useTransform(progress, [0, 0.02, 1], [0, 1, 1]);
  const railOpacity = useTransform(progress, [0, 0.015], [0, 1]);
  const [revealed, setRevealed] = useState(false);

  useMotionValueEvent(progress, "change", (value) => {
    setRevealed(value > 0.012);
  });

  const interactive = reduce || revealed;

  return (
    <motion.div
      className={`fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 lg:block ${
        interactive ? "" : "pointer-events-none"
      }`}
      style={reduce ? undefined : { opacity: railOpacity }}
    >
      <div className="relative h-[min(46vh,360px)] w-[3px] rounded-full bg-forest/10">
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-full origin-top rounded-full bg-gradient-to-b from-sage/35 via-moss to-forest"
          style={{ scaleY: reduce ? 1 : progress }}
        />

        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          tabIndex={interactive ? 0 : -1}
          data-testid="sprout-progress"
          className="group absolute left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
          style={{
            top: reduce ? "0%" : leafTop,
            opacity: reduce ? 1 : leafOpacity,
          }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-[18px] w-[18px] text-moss transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-12 group-hover:scale-110"
            fill="none"
          >
            <path
              d="M12 21C11 15 13 10 12 4"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M11.6 14.6C8.4 13.6 5.2 15 3.2 18.4C6.6 19.5 9.8 18.1 11.6 14.6Z"
              fill="rgba(139, 156, 131, 0.32)"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <path
              d="M12.4 9.4C15.2 7.8 18.6 8.6 20.8 11.6C17.8 13.3 14.6 12.4 12.4 9.4Z"
              fill="rgba(139, 156, 131, 0.32)"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>

          <span className="pointer-events-none absolute left-full top-1/2 ml-2 -translate-y-1/2 translate-x-1 whitespace-nowrap rounded-full bg-forest px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-cream opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
            Top
          </span>
        </motion.button>
      </div>
    </motion.div>
  );
}
