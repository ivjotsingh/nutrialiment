import { ArrowRight, Check, Minus } from "lucide-react";
import { Reveal } from "./Reveal";
import { WordReveal } from "./motion/WordReveal";
import { Sprig } from "./motion/Botanical";
import { Magnetic } from "./motion/Magnetic";
import { BOOK_LINK } from "../lib/constants";

const FOR_YOU = [
  "You want a plan that fits your kitchen, your work and your family — not a separate life.",
  "You're willing to share recent reports and talk honestly about food, sleep and stress.",
  "You want to understand the why, so the changes hold after the programme ends.",
  "Your goal needs patience: hormones, gut, pregnancy, recovery, sport or a marker your doctor is watching.",
  "You want one nutritionist who knows your case from start to finish.",
];

const NOT_FOR_YOU = [
  "You're looking for a seven-day fix, a detox, or a guaranteed number by a date.",
  "You want a supplement or medication to replace changes to food, rather than support them.",
  "You want a ready-made chart with no conversation, no reports and no follow-up.",
  "You need urgent or hospital care. That is a doctor's job, and I will point you there.",
  "You're not comfortable sharing the basics that make a plan safe — medication, allergies, health history or recent tests.",
];

export default function Fit() {
  return (
    <section
      id="fit"
      data-testid="fit-section"
      className="grain relative overflow-hidden bg-forest"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-12%] top-[-22%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(139,156,131,0.16),transparent_68%)]" />
        <Sprig
          variant="tall"
          className="absolute -bottom-16 right-[2%] hidden w-[260px] rotate-[8deg] text-sage/15 lg:block"
        />
      </div>

      <div className="relative mx-auto max-w-[1480px] px-6 py-24 lg:px-12 lg:py-32">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-sage">An honest fit</p>
            </Reveal>
            <WordReveal
              as="h2"
              className="mt-6 max-w-[760px] font-serif text-[42px] font-light leading-[1.06] text-cream sm:text-[54px]"
            >
              A plan is personal.
              <br />
              <span className="italic text-sage">The fit is too.</span>
            </WordReveal>
          </div>
          <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-[420px] text-[16px] leading-[1.7] text-cream/60">
              I work one-to-one, so I only take on clients I can genuinely help.
              Here is how to know whether this is you.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal testid="fit-for-list">
            <div className="flex h-full flex-col rounded-[24px] border border-sage/25 bg-pine/40 p-7 shadow-[0_24px_60px_-40px_rgba(0,0,0,0.6)] sm:p-9">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage text-forest">
                  <Check size={19} strokeWidth={2.4} />
                </span>
                <h3 className="font-serif text-[26px] font-light leading-tight text-cream sm:text-[30px]">
                  This is likely a good fit if…
                </h3>
              </div>

              <ul className="mt-7 space-y-4">
                {FOR_YOU.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      size={16}
                      strokeWidth={2.2}
                      className="mt-0.5 shrink-0 text-sage"
                    />
                    <span className="text-[14px] leading-[1.6] text-cream/85 sm:text-[15px]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1} testid="fit-not-for-list">
            <div className="flex h-full flex-col rounded-[24px] border border-cream/10 bg-pine/20 p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream/10 text-cream/60">
                  <Minus size={19} strokeWidth={2.2} />
                </span>
                <h3 className="font-serif text-[26px] font-light leading-tight text-cream/85 sm:text-[30px]">
                  This probably isn't the right fit if…
                </h3>
              </div>

              <ul className="mt-7 space-y-4">
                {NOT_FOR_YOU.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Minus
                      size={16}
                      strokeWidth={2.2}
                      className="mt-0.5 shrink-0 text-cream/35"
                    />
                    <span className="text-[14px] leading-[1.6] text-cream/55 sm:text-[15px]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.16} testid="fit-cta">
          <div className="mt-8 flex flex-col gap-6 rounded-[24px] bg-cream p-6 text-ink shadow-[0_28px_70px_-46px_rgba(0,0,0,0.55)] sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-[620px]">
              <p className="font-serif text-[23px] font-light italic leading-[1.35] text-ink sm:text-[27px]">
                If it isn't a fit, I'll tell you on the call.
              </p>
              <p className="mt-2 text-[13px] leading-[1.65] text-soft">
                Somewhere in between is normal. A free 30-minute conversation is
                enough to find out. No obligation.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
              <Magnetic>
                <a
                  href={BOOK_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="fit-book-cta"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-4 text-[14px] font-semibold text-cream transition-colors duration-300 hover:bg-pine"
                >
                  Book a free consultation
                  <ArrowRight
                    size={16}
                    strokeWidth={2}
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </a>
              </Magnetic>
              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-1.5 px-2 py-2 text-[12px] font-bold uppercase tracking-[0.14em] text-moss transition-colors hover:text-forest"
              >
                See the programme
                <ArrowRight size={13} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
