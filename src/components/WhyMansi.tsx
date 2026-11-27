import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "./Reveal";
import { BOOK_LINK } from "../lib/constants";
import { WordReveal } from "./motion/WordReveal";
import { Magnetic } from "./motion/Magnetic";
import { Sprig } from "./motion/Botanical";
import { EASE } from "../lib/motion";

const QUALIFICATIONS = [
  "Bachelor's degree in Food, Nutrition & Dietetics, IHM, Delhi University",
  "Postgraduate in Dietetics, Food & Nutrition, IHM, PUSA",
  "ACE Fitness and Sports Nutrition certification",
  "Certified Supplement Strategist",
  "TTC Yoga, certified by Yoga Alliance USA",
];

type Association = {
  img: string | null;
  alt: string;
  sub: string;
  width?: number;
  height?: number;
  textMark?: boolean;
};

const ASSOCIATIONS: Association[] = [
  { img: "/assets/logo-fortis.png", alt: "Fortis", sub: "Clinical Nutritionist", width: 256, height: 96 },
  { img: "/assets/logo-fitnessfirst.svg", alt: "Fitness First", sub: "Sports Nutrition", width: 164, height: 33 },
  { img: null, alt: "IHM PUSA — New Delhi", sub: "Postgraduate, Dietetics", textMark: true },
  { img: "/assets/logo-yogaalliance.png", alt: "Yoga Alliance", sub: "TTC Yoga Certified", width: 501, height: 155 },
  { img: "/assets/logo-ace.png", alt: "ACE logo", sub: "ACE USA Certified, Sports Nutrition", width: 152, height: 152 },
];

// Keeps the 2-up grid's hairlines correct for an odd number of tiles: the
// final tile spans the full width instead of leaving a gap with a stray border.
function associationCellClass(i: number) {
  const count = ASSOCIATIONS.length;
  const trailingSingle = count % 2 === 1 && i === count - 1;
  const lastRowSize = count % 2 === 1 ? 1 : 2;
  return [
    "flex flex-col items-center justify-center gap-3 px-6 py-9",
    i % 2 === 0 && !trailingSingle ? "border-r border-forest/10" : "",
    i < count - lastRowSize ? "border-b border-forest/10" : "",
    trailingSingle ? "col-span-2" : "",
  ].join(" ");
}

export default function WhyMansi() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="why-mansi"
      data-testid="why-mansi-section"
      className="relative overflow-hidden border-y border-forest/10 bg-paper"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute right-[-16%] top-[-14%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle_at_center,rgba(139,156,131,0.14),transparent_68%)]" />
        <Sprig
          variant="tall"
          className="absolute -right-10 bottom-[-30px] hidden w-[230px] rotate-[-6deg] text-sage/25 xl:block"
        />
      </div>

      <div className="relative mx-auto max-w-[1480px] px-6 py-24 lg:px-12 lg:py-32">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Left */}
          <div className="lg:col-span-5">
            <WordReveal
              as="h2"
              testid="why-mansi-heading"
              className="max-w-[620px] font-serif text-[48px] font-light leading-[1.05] text-ink sm:text-[58px] lg:text-[52px] xl:text-[64px]"
            >
              Why Mansi as your nutritionist
            </WordReveal>
            <WordReveal
              as="p"
              delay={0.1}
              testid="why-mansi-subheading"
              className="mt-8 font-serif text-[29px] font-light leading-[1.18] text-ink sm:text-[34px] lg:text-[34px] xl:text-[38px]"
            >
              Experience you can trust.
              <br />
              <span className="italic text-moss">Care built around you.</span>
            </WordReveal>

            <Reveal delay={0.2}>
              <p className="eyebrow mt-14 text-faint">Associations &amp; credentials</p>
              <div
                data-testid="associations-grid"
                className="mt-7 grid grid-cols-2 overflow-hidden rounded-[22px] border border-forest/10 bg-cream shadow-[0_18px_46px_-34px_rgba(29,44,26,0.35)]"
              >
                {ASSOCIATIONS.map((a, i) => (
                  <motion.div
                    key={a.alt}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.06 * i,
                      ease: EASE,
                    }}
                    className={`group ${associationCellClass(i)} transition-colors duration-500 hover:bg-sagebg/50`}
                  >
                    {a.textMark ? (
                      <span className="text-center">
                        <span className="block text-[26px] font-extrabold tracking-[0.06em] text-moss">
                          IHM PUSA
                        </span>
                        <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.3em] text-faint">
                          New Delhi
                        </span>
                      </span>
                    ) : (
                      <img
                        src={a.img!}
                        alt={a.alt}
                        width={a.width}
                        height={a.height}
                        loading="lazy"
                        decoding="async"
                        className="h-12 w-auto max-w-[132px] object-contain transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:scale-[1.04] sm:max-w-[150px]"
                      />
                    )}
                    <span className="font-serif text-[14px] italic text-soft">
                      {a.sub}
                    </span>
                  </motion.div>
                ))}
              </div>
              <p className="mt-4 max-w-[430px] text-[11px] leading-relaxed text-faint">
                Logos belong to their respective organisations and indicate
                Mansi's prior roles or certifications.
              </p>
            </Reveal>
          </div>

          {/* Right */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.1}>
              <p className="text-[18px] leading-[1.75] text-ink">
                Clinical nutrition, sports nutrition, supplements and lifestyle
                coaching, connected in one 360° plan.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="eyebrow mt-14 text-faint">
                Qualifications &amp; certifications
              </p>
              <ul className="mt-7 divide-y divide-forest/10 border-y border-forest/10">
                {QUALIFICATIONS.map((q, i) => (
                  <motion.li
                    key={q}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.07 * i,
                      ease: EASE,
                    }}
                    className="group flex items-start gap-4 py-5"
                  >
                    <motion.span
                      initial={shouldReduceMotion ? false : { scale: 0, rotate: -40 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.12 + 0.07 * i,
                        ease: EASE,
                      }}
                      className="mt-1 flex shrink-0 items-center justify-center"
                    >
                      <Check size={17} strokeWidth={2.2} className="text-moss" />
                    </motion.span>
                    <span className="text-[16px] leading-[1.65] text-ink transition-colors duration-300 group-hover:text-forest">
                      {q}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.26}>
              <h3 className="mt-6 font-serif text-[34px] font-light leading-[1.25] text-ink lg:text-[34px] xl:text-[38px]">
                Clinical knowledge, applied to{" "}
                <span className="italic text-moss">your everyday life.</span>
              </h3>
              <p className="mt-5 max-w-[520px] text-[16px] leading-[1.75] text-soft">
                From Fortis Hospital to sports academies, Mansi has spent eight
                years guiding athletes, families and complex health cases.
              </p>
              <Magnetic className="mt-9 inline-block">
                <motion.a
                  href={BOOK_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="why-mansi-book-button"
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.015 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                  className="group inline-flex items-center gap-3 rounded-full bg-forest px-8 py-[18px] text-[15px] font-semibold text-cream transition-colors duration-300 hover:bg-pine"
                >
                  Book a free consultation
                  <ArrowRight
                    size={17}
                    strokeWidth={2}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </motion.a>
              </Magnetic>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
