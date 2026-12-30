import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { WordReveal } from "../components/motion/WordReveal";
import { RecipeCard } from "../components/RecipeCard";
import { getCondition, getRecipe } from "../data/content";
import { BOOK_LINK } from "../lib/constants";

export default function ConditionPage({ slug }: { slug: string }) {
  const condition = getCondition(slug);

  if (!condition) {
    return (
      <section className="bg-cream pt-[150px]">
        <div className="mx-auto max-w-[820px] px-6 py-24">
          <h1 className="font-serif text-[44px] font-light text-ink">
            Page not found
          </h1>
          <p className="mt-4 text-[15px] text-soft">
            This page may have moved. See where else we can help.
          </p>
          <a
            href="/#where-we-help"
            className="mt-6 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-moss"
          >
            Where we help <ArrowRight size={14} />
          </a>
        </div>
      </section>
    );
  }

  const related = condition.relatedRecipes
    .map((recipeSlug) => getRecipe(recipeSlug))
    .filter(Boolean);

  return (
    <div data-testid="condition-page">
      <section className="bg-cream pt-[150px]">
        <div className="mx-auto max-w-[1120px] px-6 pb-16 md:px-10 lg:px-14 lg:pb-20">
          <a
            href="/#where-we-help"
            className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-moss transition-colors hover:text-forest"
          >
            <span aria-hidden="true">&larr;</span>
            All areas
          </a>
          <Reveal>
            <p className="eyebrow mt-8 text-faint">{condition.eyebrow}</p>
          </Reveal>
          <WordReveal
            as="h1"
            className="mt-5 max-w-[900px] font-serif text-[44px] font-light leading-[1.03] text-ink sm:text-[58px] lg:text-[66px]"
          >
            {condition.title}
          </WordReveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-[680px] text-[17px] leading-[1.7] text-soft">
              {condition.intro}
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={BOOK_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-forest px-7 py-4 text-[14px] font-semibold text-cream transition-colors hover:bg-pine"
              >
                Book a free consultation
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="/#programme"
                className="text-[11px] font-bold uppercase tracking-[0.14em] text-moss underline decoration-moss/30 underline-offset-4 hover:text-forest"
              >
                See the programme
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-forest/10 bg-parch">
        <div className="mx-auto max-w-[1120px] px-6 py-16 md:px-10 lg:px-14 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <Reveal>
              <p className="eyebrow text-faint">Who this is for</p>
              <ul className="mt-5 space-y-4">
                {condition.whoFor.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      size={16}
                      strokeWidth={2.2}
                      className="mt-0.5 shrink-0 text-moss"
                    />
                    <span className="text-[15px] leading-[1.65] text-ink">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="eyebrow text-faint">What we look at</p>
              <ul className="mt-5 space-y-4">
                {condition.whatWeLookAt.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                    <span className="text-[15px] leading-[1.65] text-soft">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-[1120px] px-6 py-16 md:px-10 lg:px-14 lg:py-20">
          <p className="eyebrow text-faint">How it works</p>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {condition.howItWorks.map((step, index) => (
              <Reveal key={step.title} delay={0.06 * index}>
                <div className="h-full rounded-[22px] border border-forest/10 bg-paper p-6">
                  <span className="font-serif text-[28px] font-light text-moss">
                    0{index + 1}
                  </span>
                  <h2 className="mt-4 font-serif text-[23px] font-light text-ink">
                    {step.title}
                  </h2>
                  <p className="mt-2 text-[14px] leading-[1.65] text-soft">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <p className="eyebrow text-faint">What&apos;s included</p>
              <ul className="mt-5 divide-y divide-forest/10 border-y border-forest/10">
                {condition.included.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 py-3.5 text-[15px] leading-[1.6] text-ink"
                  >
                    <Check size={15} className="mt-1 shrink-0 text-moss" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="eyebrow text-faint">A sample day</p>
              <div className="mt-5 overflow-hidden rounded-[22px] border border-forest/10 bg-paper">
                {condition.sampleDay.map((meal, index) => (
                  <div
                    key={meal.meal}
                    className={`grid grid-cols-[90px_1fr] gap-4 px-5 py-4 ${
                      index > 0 ? "border-t border-forest/10" : ""
                    }`}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-faint">
                      {meal.meal}
                    </p>
                    <p className="text-[14px] leading-[1.6] text-ink">
                      {meal.idea}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[11px] leading-[1.6] text-faint">
                This is an example, not a prescription. Your plan is built after
                your assessment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-forest/10 bg-paper">
        <div className="mx-auto max-w-[1120px] px-6 py-16 md:px-10 lg:px-14 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow text-faint">Questions</p>
              <h2 className="mt-4 font-serif text-[32px] font-light text-ink sm:text-[40px]">
                What people ask first.
              </h2>
              <p className="mt-4 text-[14px] leading-[1.7] text-soft">
                Still unsure? A free consultation is the quickest way to get a
                straight answer.
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <div className="divide-y divide-forest/10 border-y border-forest/10">
                {condition.faqs.map((faq) => (
                  <details key={faq.q} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[15px] font-semibold text-ink">
                      {faq.q}
                      <span className="mt-0.5 text-moss transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-[14px] leading-[1.7] text-soft">
                      {faq.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-cream">
          <div className="mx-auto max-w-[1320px] px-6 py-16 md:px-10 lg:px-14 lg:py-20">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-serif text-[30px] font-light text-ink sm:text-[38px]">
                Recipes for this goal
              </h2>
              <a
                href="/recipes/"
                className="text-[10px] font-bold uppercase tracking-[0.16em] text-moss hover:text-forest"
              >
                All recipes
              </a>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((recipe) =>
                recipe ? (
                  <RecipeCard key={recipe.slug} recipe={recipe} compact />
                ) : null,
              )}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-forest/10 bg-parch">
        <div className="mx-auto max-w-[900px] px-6 py-14 text-center">
          <p className="text-[12px] leading-[1.7] text-soft">
            This page is general information, not medical advice. Nutrition
            support does not replace diagnosis, medication or care from your
            doctor.
          </p>
          <a
            href={BOOK_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-[13px] font-semibold text-cream transition-colors hover:bg-pine"
          >
            Book a free consultation <ArrowRight size={15} />
          </a>
        </div>
      </section>
    </div>
  );
}
