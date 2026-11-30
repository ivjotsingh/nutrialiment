import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { MaskedLines } from "./Reveal";
import { BOOK_LINK } from "../lib/constants";
import { EASE } from "../lib/motion";
import { Counter } from "./motion/Counter";
import { Magnetic } from "./motion/Magnetic";
import { RotatingSeal } from "./motion/RotatingSeal";
import { TiltCard } from "./motion/TiltCard";
import { FloatingLeaf } from "./motion/Botanical";

const CREDENTIALS = [
  "PG in Dietetics & Nutrition",
  "ACE Certified: Fitness & Sports Nutrition",
  "Certified Supplement Strategist",
  "Yoga TTC: Yoga Alliance USA",
];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollY, scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const imageY = useTransform(scrollYProgress, [0, 1], [-12, 26]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 140]);

  const velocity = useVelocity(scrollY);
  const skewRaw = useTransform(velocity, [-1600, 0, 1600], [1.4, 0, -1.4], {
    clamp: true,
  });
  const skewY = useSpring(skewRaw, { stiffness: 110, damping: 28, mass: 0.5 });

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    heroRef.current.style.setProperty(
      "--hero-x",
      `${event.clientX - rect.left}px`,
    );
    heroRef.current.style.setProperty(
      "--hero-y",
      `${event.clientY - rect.top}px`,
    );
  };

  return (
    <section
      ref={heroRef}
      id="top"
      data-testid="hero-section"
      onPointerMove={onPointerMove}
      className="relative overflow-hidden bg-cream pt-[124px]"
    >
      {/* Ambient botanical layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          style={shouldReduceMotion ? undefined : { y: glowY }}
          className="animate-hero-drift absolute -right-[14%] -top-[26%] h-[820px] w-[820px] rounded-full bg-[radial-gradient(circle_at_center,rgba(139,156,131,0.34),rgba(139,156,131,0)_68%)]"
        />
        <div className="absolute -left-[18%] bottom-[-34%] h-[660px] w-[660px] rounded-full bg-[radial-gradient(circle_at_center,rgba(217,213,203,0.66),rgba(217,213,203,0)_70%)]" />

        <div
          className="absolute inset-0 opacity-70 transition-opacity duration-700"
          style={{
            background:
              "radial-gradient(460px circle at var(--hero-x, 72%) var(--hero-y, 26%), rgba(139,156,131,0.16), transparent 70%)",
          }}
        />

        <FloatingLeaf
          className="left-[4%] top-[58%] hidden h-8 w-8 text-sage/25 sm:block"
          delay={2.1}
          duration={14}
        />
        <FloatingLeaf
          className="right-[3%] top-[19%] hidden h-8 w-8 text-sage/30 lg:block"
          delay={1.3}
          duration={11}
        />
      </div>

      <div className="relative mx-auto max-w-[1500px] px-6 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-10 pb-14 pt-10 lg:min-h-[calc(100vh-124px)] lg:grid-cols-12 lg:gap-0 lg:pb-16 lg:pt-8">
          {/* Left column */}
          <div className="relative z-10 lg:col-span-6">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex items-center gap-3"
            >
              <motion.span
                aria-hidden="true"
                initial={shouldReduceMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 0.28, ease: EASE }}
                className="h-px w-9 origin-left bg-moss/55"
              />
              <p
                data-testid="hero-eyebrow"
                className="eyebrow text-soft lg:text-[10px] lg:tracking-[0.32em] xl:text-[11px] xl:tracking-[0.42em]"
              >
                Clinical &amp; Sports Nutritionist: Mansi Chadha
              </p>
            </motion.div>

            <h1
              data-testid="hero-heading"
              className="mt-7 font-serif text-[40px] font-light leading-[1.04] text-ink sm:text-[54px] md:text-[68px] lg:text-[70px] xl:text-[84px]"
            >
              <MaskedLines
                baseDelay={0.35}
                lines={[
                  <>Your Body Is</>,
                  <>Unique.</>,
                  <>
                    <span className="relative inline-block">
                      <span className="italic text-moss">Your Nutrition</span>
                      <motion.svg
                        aria-hidden="true"
                        viewBox="0 0 300 10"
                        preserveAspectRatio="none"
                        fill="none"
                        className="absolute bottom-[0.02em] left-0 h-[0.1em] w-full"
                        initial={shouldReduceMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.4, delay: 1.35 }}
                      >
                        <motion.path
                          d="M2 6C76 2 168 2 298 5"
                          stroke="#8b9c83"
                          strokeWidth="2"
                          strokeLinecap="round"
                          vectorEffect="non-scaling-stroke"
                          initial={shouldReduceMotion ? false : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1.1, delay: 1.45, ease: EASE }}
                        />
                      </motion.svg>
                    </span>
                  </>,
                  <>Should Be Too.</>,
                ]}
              />
            </h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.95, ease: EASE }}
              data-testid="hero-subtext"
              className="mt-8 max-w-[440px] text-[17px] leading-[1.7] text-soft"
            >
              I believe in bio-individuality. Every plan is personalised,
              science-backed and built around you.
            </motion.p>

            <Magnetic className="mt-10 inline-block">
              <motion.a
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.1, ease: EASE }}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                data-testid="hero-book-consultation-button"
                href={BOOK_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-forest px-7 py-[18px] text-[14px] font-semibold text-cream transition-colors duration-300 hover:bg-pine sm:px-9 sm:py-[19px] sm:text-[15px]"
              >
                Book a free consultation
                <ArrowRight
                  size={17}
                  strokeWidth={2}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </motion.a>
            </Magnetic>

            <motion.a
              href="#stories"
              data-testid="hero-trust-strip"
              aria-label="Read client stories — rated 5 stars, trusted by 1,500+ clients, 8+ years of practice"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.25, ease: EASE }}
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              className="group mt-12 block max-w-[560px] overflow-hidden rounded-2xl border border-forest/10 bg-paper/70 shadow-[0_18px_42px_-34px_rgba(29,44,26,0.35)] transition-[border-color,background-color,box-shadow] duration-300 hover:border-moss/25 hover:bg-paper hover:shadow-[0_24px_48px_-32px_rgba(29,44,26,0.4)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 px-5 py-4">
                <div>
                  <div
                    role="img"
                    aria-label="5 out of 5 stars"
                    className="flex items-center gap-0.5 text-[#b98a2e]"
                  >
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star
                        key={star}
                        size={12}
                        fill="currentColor"
                        strokeWidth={0}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-1 text-[11px] font-semibold leading-none text-soft">
                    Trusted by <Counter to={1500} suffix="+" /> clients
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-faint transition-colors duration-300 group-hover:text-forest">
                  <span className="hidden sm:inline">Read their stories</span>
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-forest/10 px-5 py-4 sm:gap-6">
                <div>
                  <p className="font-serif text-[24px] font-light leading-none text-ink sm:text-[28px]">
                    <Counter to={8} suffix="+" />
                  </p>
                  <p className="mt-2 text-[9px] font-semibold uppercase leading-[1.4] tracking-[0.12em] text-faint sm:text-[10px] sm:tracking-[0.16em]">
                    Years of practice
                  </p>
                </div>
                <div>
                  <p className="font-serif text-[24px] font-light leading-none text-ink sm:text-[28px]">
                    1:1
                  </p>
                  <p className="mt-2 text-[9px] font-semibold uppercase leading-[1.4] tracking-[0.12em] text-faint sm:text-[10px] sm:tracking-[0.16em]">
                    Support from Mansi
                  </p>
                </div>
              </div>
            </motion.a>
          </div>

          {/* Right column */}
          <div className="relative mt-8 lg:col-span-6 lg:mt-0">
            <TiltCard
              max={3}
              spotlight={false}
              className="relative ml-auto w-full max-w-[620px]"
            >
              <motion.div
                style={shouldReduceMotion ? undefined : { y: portraitY }}
                className="relative"
              >
              {/* Self-drawing arch outline */}
              <motion.div
                aria-hidden="true"
                initial={
                  shouldReduceMotion
                    ? false
                    : { clipPath: "inset(100% 0 0 0)", opacity: 0 }
                }
                animate={{ clipPath: "inset(0% 0 0 0)", opacity: 1 }}
                transition={{ duration: 1.9, delay: 0.5, ease: EASE }}
                style={{
                  maskImage:
                    "linear-gradient(to bottom, #000 72%, transparent 97%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, #000 72%, transparent 97%)",
                }}
                className="pointer-events-none absolute -inset-[15px] rounded-b-[40px] rounded-t-[999px] border border-sage/45"
              />

              <motion.div
                initial={
                  shouldReduceMotion
                    ? false
                    : { clipPath: "inset(100% 0 0 0)", opacity: 0.4 }
                }
                animate={{ clipPath: "inset(0% 0 0 0)", opacity: 1 }}
                transition={{ duration: 1.3, delay: 0.45, ease: EASE }}
                className="relative overflow-hidden rounded-b-[28px] rounded-t-[999px] bg-parch"
              >
                <picture className="block">
                  <source
                    type="image/webp"
                    srcSet="/assets/mansi-hero-620.webp 620w, /assets/mansi-hero-880.webp 880w"
                    sizes="(min-width: 1024px) 620px, 100vw"
                  />
                  <motion.img
                    src="/assets/mansi-hero.jpg"
                    alt="Mansi Chadha, Clinical & Sports Nutritionist"
                    data-testid="hero-portrait"
                    fetchPriority="high"
                    width={880}
                    height={1169}
                    initial={shouldReduceMotion ? false : { scale: 1.12 }}
                    animate={{ scale: 1.06 }}
                    transition={{ duration: 1.8, delay: 0.45, ease: EASE }}
                    style={
                      shouldReduceMotion ? undefined : { y: imageY, skewY }
                    }
                    className="aspect-[7/9] w-full object-cover object-[50%_15%] lg:aspect-auto lg:h-[min(78vh,780px)]"
                  />
                </picture>
              </motion.div>

              <RotatingSeal
                size={132}
                className="absolute -left-[76px] top-[23%] z-20 hidden xl:block"
              />

              {/* Credential card */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.95, ease: EASE }}
                data-testid="hero-credentials-card"
                className="absolute bottom-4 left-3 right-3 rounded-2xl bg-forest p-5 text-cream shadow-[0_24px_60px_-16px_rgba(29,44,26,0.45)] sm:bottom-6 sm:left-[-16px] sm:right-auto sm:w-[400px] sm:p-7 lg:bottom-6 lg:left-[-42px] xl:left-[-64px]"
              >
                <p className="font-serif text-[24px] italic text-cream">
                  Mansi Chadha
                </p>
                <div className="my-5 h-px bg-cream/15" />
                <ul className="space-y-3">
                  {CREDENTIALS.map((c, i) => (
                    <motion.li
                      key={c}
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, x: -10 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.55,
                        delay: 1.15 + i * 0.09,
                        ease: EASE,
                      }}
                      className="flex items-start gap-3 text-[12px] leading-relaxed text-cream/80 sm:text-[13px]"
                    >
                      <span className="mt-[7px] h-[5px] w-[5px] shrink-0 rounded-full bg-sage" />
                      {c}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
              </motion.div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
