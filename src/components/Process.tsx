import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ClipboardList,
  TestTubes,
  CalendarDays,
  Users,
  MessageCircle,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { WordReveal } from "./motion/WordReveal";
import { Sprig } from "./motion/Botanical";
import { EASE } from "../lib/motion";

const STEPS = [
  { icon: ClipboardList, label: ["Consultation &", "Assessment"] },
  { icon: TestTubes, label: ["Blood, Gut & DNA", "Testing"] },
  { icon: CalendarDays, label: ["Personalised Monthly", "Diet Plans"] },
  { icon: Users, label: ["Planned Follow-ups for", "Tracking"] },
  { icon: MessageCircle, label: ["WhatsApp Support"] },
];

/**
 * A single vine drawn across the five steps as the section enters.
 * The curve passes through each icon centre, so it reads as one route
 * rather than a decorative line.
 */
const VINE =
  "M100 58 C166 16 234 16 300 58 C366 100 434 100 500 58 C566 16 634 16 700 58 C766 100 834 100 900 58";

export default function Process() {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.55"],
  });
  const draw = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section
      id="process"
      data-testid="process-section"
      className="grain relative overflow-hidden bg-forest"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute left-1/2 top-[-18%] h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,156,131,0.16),transparent_68%)]" />
        <Sprig
          variant="wide"
          className="absolute -right-12 bottom-8 hidden w-[300px] rotate-[-8deg] text-sage/25 lg:block"
        />
      </div>

      <div
        ref={ref}
        className="relative mx-auto max-w-[1480px] px-6 py-24 lg:px-12 lg:py-32"
      >
        <div className="text-center">
          <Reveal>
            <p className="eyebrow text-sage">Our process</p>
          </Reveal>
          <WordReveal
            as="h2"
            className="mt-6 font-serif text-[42px] font-light text-cream sm:text-[54px]"
          >
            Five steps.{" "}
            <span className="italic text-sage">One clear plan.</span>
          </WordReveal>
        </div>

        <div className="relative mt-20 grid grid-cols-2 gap-y-14 sm:grid-cols-3 lg:grid-cols-5">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-0 hidden h-[104px] w-full lg:block"
            viewBox="0 0 1000 116"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d={VINE}
              stroke="rgba(139, 156, 131, 0.13)"
              strokeWidth="1.25"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <motion.path
              d={VINE}
              stroke="rgba(139, 156, 131, 0.55)"
              strokeWidth="1.25"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: reduce ? 1 : draw }}
            />
          </svg>

          {STEPS.map((s, i) => (
            <motion.div
              key={s.label[0]}
              initial={reduce ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.75, delay: 0.1 * i, ease: EASE }}
              className={`relative z-10 flex flex-col items-center text-center ${
                i === STEPS.length - 1 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <div className="relative">
                <motion.span
                  initial={reduce ? false : { scale: 0, rotate: -25 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.25 + i * 0.1,
                    ease: EASE,
                  }}
                  className="absolute -left-3 -top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-sage text-[12px] font-bold text-forest"
                >
                  {String(i + 1).padStart(2, "0")}
                </motion.span>
                <span className="group flex h-[104px] w-[104px] items-center justify-center rounded-full border border-sage/30 bg-pine/70 text-sage shadow-[inset_0_0_0_8px_rgba(255,255,255,0.015)] transition-[border-color,background-color,transform] duration-500 hover:-translate-y-1 hover:border-sage/60 hover:bg-pine">
                  <s.icon
                    size={34}
                    strokeWidth={1.4}
                    className="transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105"
                  />
                </span>
              </div>
              <p className="mt-6 font-serif text-[21px] font-light leading-[1.35] text-cream">
                {s.label[0]}
                {s.label[1] && (
                  <>
                    <br />
                    {s.label[1]}
                  </>
                )}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
