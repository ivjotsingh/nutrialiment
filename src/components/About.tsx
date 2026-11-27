import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "./Reveal";
import { WordReveal } from "./motion/WordReveal";
import { Sprig } from "./motion/Botanical";
import { EASE } from "../lib/motion";

export default function About() {
  const reduce = useReducedMotion();

  return (
    <section
      id="about"
      data-testid="definition-section"
      className="relative overflow-hidden border-y border-forest/10 bg-parch"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-cream/70 to-transparent"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Sprig
          variant="tall"
          className="absolute left-[38%] top-1/2 hidden w-[210px] -translate-y-1/2 text-forest/[0.13] lg:block"
        />
        <Sprig
          variant="sprout"
          className="absolute right-[4%] top-16 hidden w-[90px] rotate-[14deg] text-forest/10 md:block"
        />
      </div>

      <div className="relative mx-auto grid max-w-[1320px] grid-cols-1 px-6 py-24 md:px-10 md:py-28 lg:min-h-[520px] lg:grid-cols-12 lg:content-center lg:px-14 lg:py-32">
        <div className="lg:col-span-4">
          <WordReveal
            as="h2"
            testid="definition-heading"
            className="font-serif text-[48px] font-light leading-none text-ink sm:text-[56px] lg:text-[56px] xl:text-[62px]"
          >
            NutriAliment
          </WordReveal>
          <Reveal delay={0.12}>
            <p
              data-testid="definition-pronunciation"
              className="mt-5 whitespace-nowrap font-serif text-[16px] font-light italic text-faint sm:text-[17px]"
            >
              /nu·tri·al·i·ment/ · noun
            </p>
          </Reveal>
          <motion.div
            aria-hidden="true"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
            className="mt-8 h-px w-20 origin-left bg-moss/35"
          />
        </div>

        <div className="relative mt-16 border-t border-forest/10 pt-10 md:mt-20 lg:col-span-5 lg:col-start-8 lg:mt-0 lg:border-0 lg:pt-1">
          <div data-testid="definition-meaning">
            <WordReveal
              as="p"
              delay={0.08}
              className="text-[17px] leading-[1.75] text-ink sm:text-[18px]"
            >
              <span className="font-bold">Nutri,</span> derived from Nutrition.
            </WordReveal>
            <WordReveal
              as="p"
              delay={0.16}
              className="mt-3 text-[17px] leading-[1.75] text-ink sm:text-[18px]"
            >
              <span className="font-bold">Aliment,</span> the French word for
              Food.
            </WordReveal>
          </div>
          <WordReveal
            as="p"
            testid="definition-tagline"
            delay={0.28}
            className="mt-10 max-w-[580px] font-serif text-[30px] font-light italic leading-[1.35] text-moss sm:text-[36px] lg:text-[36px] xl:text-[40px]"
          >
            The science of nourishment through food.
          </WordReveal>
        </div>
      </div>
    </section>
  );
}
