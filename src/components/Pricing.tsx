import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Check, Sparkles, UserRound } from "lucide-react";
import { Reveal } from "./Reveal";
import { WordReveal } from "./motion/WordReveal";
import { Magnetic } from "./motion/Magnetic";
import { Sprig } from "./motion/Botanical";
import { BOOK_LINK, waLink } from "../lib/constants";

const INCLUDED = [
  "Flexible diet plans centred on your routine",
  "Analysis of blood reports and Body composition assessment",
  "Customised recipes and eating guidance",
  "Planned audio check-ins and video calls",
  "Food swaps, dining-out and travel guidance",
  "Supplement strategy and superfoods, where appropriate",
  "Competition fuelling, training and recovery",
  "Closer progress tracking and timely plan edits",
  "Optional yoga, breathwork and recovery guidance",
];

const OTHER_DURATIONS = [
  {
    label: "One-time consultation",
    price: 69,
    note: "A single session to review your goals and reports.",
    meta: "Standalone",
    badge: null,
  },
  {
    label: "1 month",
    price: 129,
    note: "Try the programme.",
    meta: "$129 / month",
    badge: null,
  },
  {
    label: "6 months",
    price: 429,
    note: "Save $345 (45%) vs paying monthly.",
    meta: "$72 / month",
    badge: null,
  },
  {
    label: "12 months",
    price: 799,
    note: "Save $749 (48%) vs paying monthly.",
    meta: "$67 / month",
    badge: "Best value",
  },
];

const START_LINK = waLink(
  "Hi Mansi, I'd like to start the 3-month Personalised Nutrition Programme ($249).",
);

const OTHER_DURATION_LINK = waLink(
  "Hi Mansi, I'd like to ask about a different programme duration.",
);

export default function Pricing() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="pricing"
      data-testid="pricing-section"
      className="relative overflow-hidden border-y border-forest/10 bg-parch"
    >
      <div className="relative mx-auto max-w-[1480px] px-6 py-24 lg:px-12 lg:py-32">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-faint">Programme &amp; pricing</p>
            </Reveal>
            <WordReveal
              as="h2"
              className="mt-6 max-w-[600px] font-serif text-[42px] font-light leading-[1.06] text-ink sm:text-[54px]"
            >
              One programme.
              <br />
              <span className="italic text-moss">Five ways to start.</span>
            </WordReveal>
          </div>
          <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-[420px] text-[16px] leading-[1.7] text-soft lg:text-[17px]">
              Clinical, performance and everyday support in one plan, with
              direct, one-to-one guidance from Mansi.
            </p>
          </Reveal>
        </div>

        <div className="mx-auto mt-12 grid max-w-[1120px] grid-cols-1 gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:items-stretch">
          {/* What is included */}
          <Reveal delay={0.14} testid="pricing-plan-card">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] border border-forest/10 bg-paper p-7 shadow-[0_24px_60px_-46px_rgba(29,44,26,0.35)] sm:p-9 lg:p-10">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sagebg text-moss">
                  <Sparkles size={18} strokeWidth={1.8} />
                </span>
                <p className="eyebrow text-moss">The programme</p>
              </div>

              <h3 className="mt-6 font-serif text-[34px] font-light leading-[1.1] text-ink sm:text-[40px]">
                Personalised Nutrition Programme
              </h3>
              <p className="mt-4 max-w-[540px] text-[15px] leading-[1.7] text-soft">
                A practical approach to weight, gut, metabolic and everyday
                wellness, with the clinical and performance depth when you
                need it.
              </p>

              <div className="my-7 h-px bg-forest/10" />

              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-faint">
                What&apos;s included
              </p>
              <ul className="mt-4 grid grid-cols-1 gap-x-7 gap-y-3 sm:grid-cols-2">
                {INCLUDED.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-sagebg text-moss">
                      <Check size={10} strokeWidth={2.8} />
                    </span>
                    <span className="text-[13px] leading-[1.55] text-ink">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <figure className="mt-8 border-t border-forest/10 pt-6 text-center">
                <blockquote className="font-serif text-[18px] font-light italic leading-[1.55] text-soft sm:text-[19px]">
                  “They tailored my diet around my lifestyle, including frequent
                  travel for work.”
                </blockquote>
                <figcaption className="mt-3 text-[9px] font-bold uppercase tracking-[0.16em] text-faint">
                  Neelmani Bhardwaj · Sports nutrition · Guided by Mansi
                </figcaption>
              </figure>

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-forest/10 bg-cream/70 px-4 py-3.5 lg:mt-auto">
                <UserRound
                  size={17}
                  className="mt-0.5 shrink-0 text-moss"
                  strokeWidth={1.8}
                />
                <p className="text-[13px] leading-[1.6] text-soft">
                  Direct guidance from Mansi, start to finish. No juniors, no
                  handoffs.
                </p>
              </div>

              <a
                href="#pricing-fees"
                data-testid="mobile-see-pricing"
                className="mt-5 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-moss transition-colors hover:text-forest lg:hidden"
              >
                See pricing
                <ArrowDown size={13} />
              </a>
            </div>
          </Reveal>

          {/* Price panel */}
          <Reveal delay={0.2} testid="pricing-fees-card">
            <div
              id="pricing-fees"
              className="relative flex h-full flex-col overflow-hidden rounded-[28px] bg-forest p-6 text-cream shadow-[0_30px_70px_-40px_rgba(29,44,26,0.6)] sm:p-8 lg:p-9"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
              >
                <div className="absolute -right-[18%] -top-[20%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(139,156,131,0.22),transparent_68%)]" />
                <Sprig
                  variant="wide"
                  className="absolute -bottom-10 -right-10 w-[240px] text-sage/10"
                />
              </div>

              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow text-sage">Programme fees</p>
                    <p className="mt-2 font-serif text-[19px] font-light text-cream">
                      Personalised Nutrition Programme
                    </p>
                  </div>
                  <span className="rounded-full border border-cream/15 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-cream/60">
                    USD
                  </span>
                </div>

                {/* Featured duration */}
                <div className="mt-6 rounded-[20px] bg-cream p-5 text-ink shadow-[0_18px_44px_-30px_rgba(0,0,0,0.55)] sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-serif text-[22px] font-normal">3 months</p>
                    <span className="rounded-full bg-forest px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-cream">
                      Most popular
                    </span>
                  </div>

                  <div className="mt-4 flex items-end gap-2">
                    <p className="font-serif text-[54px] font-light leading-none tracking-[-0.02em] sm:text-[62px]">
                      $249
                    </p>
                    <span className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-faint">
                      USD
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px]">
                    <span className="font-semibold text-ink">$83 / month</span>
                    <span className="h-1 w-1 rounded-full bg-forest/25" />
                    <span className="font-semibold text-moss">Save $138 · 36%</span>
                  </div>
                  <p className="mt-2 text-[11px] text-faint">
                    <span className="line-through decoration-forest/30">
                      $387
                    </span>{" "}
                    if paid monthly
                  </p>

                  <Magnetic className="mt-5">
                    <motion.a
                      href={START_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="pricing-cta"
                      whileHover={
                        shouldReduceMotion ? undefined : { scale: 1.015 }
                      }
                      whileTap={
                        shouldReduceMotion ? undefined : { scale: 0.985 }
                      }
                      className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-forest px-5 py-3.5 text-[13px] font-semibold text-cream transition-colors duration-300 hover:bg-pine"
                    >
                      Start with 3 months
                      <ArrowRight
                        size={15}
                        strokeWidth={2}
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </motion.a>
                  </Magnetic>
                </div>

                {/* Other durations */}
                <div className="mt-6">
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-cream/40">
                    Other durations
                  </p>
                  <ul className="mt-2 divide-y divide-cream/10">
                    {OTHER_DURATIONS.map((duration) => (
                      <li
                        key={duration.label}
                        className="flex items-center justify-between gap-4 py-3"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-[13px] font-semibold text-cream">
                              {duration.label}
                            </p>
                            {duration.badge && (
                              <span className="rounded-full bg-sage/15 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.14em] text-sage">
                                {duration.badge}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-[10px] leading-[1.5] text-cream/45">
                            {duration.note}
                          </p>
                        </div>
                        <div className="shrink-0 text-right">
                          <p className="font-serif text-[20px] font-light leading-none text-cream">
                            ${duration.price}
                          </p>
                          <p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-cream/40">
                            {duration.meta}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-col gap-3 border-t border-cream/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <a
                    href={BOOK_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="pricing-consult-cta"
                    className="text-[11px] font-semibold text-cream/70 underline decoration-cream/25 underline-offset-4 transition-colors hover:text-cream"
                  >
                    Not sure? Book a free consultation
                  </a>
                  <a
                    href={OTHER_DURATION_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-sage transition-colors hover:text-cream"
                  >
                    Ask about a custom plan
                    <ArrowRight size={12} />
                  </a>
                </div>

                <p className="mt-3 text-[10px] leading-[1.6] text-cream/35">
                  All prices in USD. One-time payment, no auto-renewal.
                  Payments are final and non-refundable. Plans expire at the
                  end of their term. Pause is available on 3, 6 and 12-month
                  plans only, subject to approval.
                </p>
                <a
                  href="/refunds/"
                  className="mt-2 inline-block text-[10px] font-semibold text-sage underline decoration-sage/30 underline-offset-2 transition-colors hover:text-cream"
                >
                  Read payment and refund policy
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
