import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Sparkles, UserRound } from "lucide-react";
import { Reveal } from "./Reveal";
import { WordReveal } from "./motion/WordReveal";
import { Magnetic } from "./motion/Magnetic";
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

const PROGRAMME_LINK = waLink(
  "Hi Mansi, I'd like to know more about the Personalised Nutrition Programme.",
);

export default function Programme() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="programme"
      data-testid="programme-section"
      className="relative overflow-hidden border-y border-forest/10 bg-parch"
    >
      <div className="relative mx-auto max-w-[1480px] px-6 py-24 lg:px-12 lg:py-32">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-faint">Personalised nutrition</p>
            </Reveal>
            <WordReveal
              as="h2"
              className="mt-6 max-w-[600px] font-serif text-[42px] font-light leading-[1.06] text-ink sm:text-[54px]"
            >
              One programme.
              <br />
              <span className="italic text-moss">Built around you.</span>
            </WordReveal>
          </div>
          <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-[420px] text-[16px] leading-[1.7] text-soft lg:text-[17px]">
              Clinical, performance and everyday support in one plan, with
              direct, one-to-one guidance from Mansi.
            </p>
          </Reveal>
        </div>

        <Reveal
          delay={0.16}
          testid="programme-card"
          className="mx-auto mt-12 max-w-[1120px]"
        >
          <div className="relative overflow-hidden rounded-[28px] border border-forest/10 bg-paper p-7 shadow-[0_24px_60px_-46px_rgba(29,44,26,0.35)] sm:p-9 lg:p-10">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sagebg text-moss">
                <Sparkles size={18} strokeWidth={1.8} />
              </span>
              <p className="eyebrow text-moss">The programme</p>
            </div>

            <h3 className="mt-6 font-serif text-[34px] font-light leading-[1.1] text-ink sm:text-[40px]">
              Personalised Nutrition Programme
            </h3>
            <p className="mt-4 max-w-[680px] text-[15px] leading-[1.7] text-soft">
              A practical approach to weight, gut, metabolic and everyday
              wellness, with the clinical and performance depth when you need
              it.
            </p>

            <div className="my-7 h-px bg-forest/10" />

            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-faint">
              What&apos;s included
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-2">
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

            <figure className="mx-auto mt-9 max-w-[720px] border-t border-forest/10 pt-6 text-center">
              <blockquote className="font-serif text-[18px] font-light italic leading-[1.55] text-soft sm:text-[19px]">
                “They tailored my diet around my lifestyle, including frequent
                travel for work.”
              </blockquote>
              <figcaption className="mt-3 text-[9px] font-bold uppercase tracking-[0.16em] text-faint">
                Neelmani Bhardwaj · Sports nutrition · Guided by Mansi
              </figcaption>
            </figure>

            <div className="mt-7 flex flex-col gap-5 border-t border-forest/10 pt-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex max-w-[440px] items-start gap-3 rounded-2xl border border-forest/10 bg-cream/70 px-4 py-3.5">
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

              <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
                <Magnetic>
                  <motion.a
                    href={BOOK_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="programme-cta"
                    whileHover={
                      shouldReduceMotion ? undefined : { scale: 1.015 }
                    }
                    whileTap={
                      shouldReduceMotion ? undefined : { scale: 0.985 }
                    }
                    className="group flex items-center justify-center gap-2.5 rounded-full bg-forest px-6 py-3.5 text-[13px] font-semibold text-cream transition-colors duration-300 hover:bg-pine"
                  >
                    Book a free consultation
                    <ArrowRight
                      size={15}
                      strokeWidth={2}
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </motion.a>
                </Magnetic>
                <a
                  href={PROGRAMME_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="programme-whatsapp-cta"
                  className="inline-flex items-center justify-center gap-1.5 px-2 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-moss transition-colors hover:text-forest"
                >
                  Ask about the programme
                  <ArrowRight size={12} />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
