import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { scrollToTop } from "../../hooks/useLenis";

/**
 * A tiny sprout that grows with the page. It doubles as a back-to-top
 * control on desktop — a progress indicator native to the brand.
 */
export function SproutProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const leafLeft = useTransform(progress, [0.24, 0.44], [0, 1]);
  const leafRight = useTransform(progress, [0.46, 0.68], [0, 1]);
  const bud = useTransform(progress, [0.72, 0.92], [0, 1]);

  return (
    <div className="fixed bottom-6 left-6 z-40 hidden lg:block">
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
        data-testid="sprout-progress"
        className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-forest/15 bg-cream/85 text-moss shadow-[0_10px_30px_-18px_rgba(29,44,26,0.5)] backdrop-blur transition-colors duration-300 hover:bg-paper"
      >
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[5px] h-[calc(100%+10px)] w-[calc(100%+10px)]"
          viewBox="0 0 58 58"
          fill="none"
        >
          <circle
            cx="29"
            cy="29"
            r="27"
            stroke="rgba(29, 44, 26, 0.10)"
            strokeWidth="1.4"
          />
          <motion.circle
            cx="29"
            cy="29"
            r="27"
            stroke="rgba(62, 82, 55, 0.7)"
            strokeWidth="1.4"
            strokeLinecap="round"
            style={{ pathLength: reduce ? 1 : progress }}
            transform="rotate(-90 29 29)"
          />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 28 36"
          className="h-[26px] w-[20px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <motion.path
            d="M14 33C12.4 26.5 15.2 19.5 13.2 11.4"
            style={{ pathLength: reduce ? 1 : progress }}
          />
          <motion.path
            d="M13.4 25.4C9.6 24.2 5.6 25.8 3.1 30.1C7.2 31.4 11.2 29.6 13.4 25.4Z"
            style={{ opacity: reduce ? 1 : leafLeft }}
            fill="rgba(139, 156, 131, 0.18)"
          />
          <motion.path
            d="M14.2 18.4C18 16.4 22.4 17.4 25.4 21.1C21.7 23.3 17.7 22.1 14.2 18.4Z"
            style={{ opacity: reduce ? 1 : leafRight }}
            fill="rgba(139, 156, 131, 0.18)"
          />
          <motion.path
            d="M13.2 11.4C11.8 6.7 14.4 2.6 19.4 1C20.8 5.6 18.2 9.9 13.2 11.4Z"
            style={{ opacity: reduce ? 1 : bud }}
            fill="rgba(139, 156, 131, 0.18)"
          />
        </svg>

        <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full bg-forest px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-cream opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          Top
        </span>
      </button>
    </div>
  );
}
