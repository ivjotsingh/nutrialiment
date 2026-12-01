import { ArrowRight, ArrowUpRight, Clock, Users } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { WordReveal } from "../components/motion/WordReveal";
import { RecipeCard } from "../components/RecipeCard";
import { getCondition, getRecipe, getRelatedRecipes } from "../data/content";
import { BOOK_LINK } from "../lib/constants";

export default function RecipePage({ slug }: { slug: string }) {
  const recipe = getRecipe(slug);

  if (!recipe) {
    return (
      <section className="bg-cream pt-[150px]">
        <div className="mx-auto max-w-[820px] px-6 py-24">
          <h1 className="font-serif text-[44px] font-light text-ink">
            Recipe not found
          </h1>
          <p className="mt-4 text-[15px] text-soft">
            This recipe may have moved. Browse the full recipe library instead.
          </p>
          <a
            href="/recipes/"
            className="mt-6 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-moss"
          >
            All recipes <ArrowRight size={14} />
          </a>
        </div>
      </section>
    );
  }

  const condition = getCondition(recipe.condition);
  const related = getRelatedRecipes(recipe);

  return (
    <div data-testid="recipe-page">
      <section className="bg-cream pt-[150px]">
        <div className="mx-auto max-w-[1320px] px-6 pb-14 md:px-10 lg:px-14 lg:pb-20">
          <a
            href="/recipes/"
            className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-moss transition-colors hover:text-forest"
          >
            <span aria-hidden="true">&larr;</span>
            All recipes
          </a>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <div className="flex flex-wrap gap-2">
                  {recipe.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-sagebg px-3 py-1.5 text-[10px] font-semibold text-soft"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Reveal>
              <WordReveal
                as="h1"
                className="mt-6 font-serif text-[42px] font-light leading-[1.04] text-ink sm:text-[56px] lg:text-[60px]"
              >
                {recipe.title}
              </WordReveal>
              <Reveal delay={0.1}>
                <p className="mt-5 max-w-[540px] text-[16px] leading-[1.7] text-soft">
                  {recipe.summary}
                </p>
              </Reveal>
              <Reveal delay={0.16}>
                <div className="mt-7 flex flex-wrap items-center gap-5 text-[12px] font-semibold text-soft">
                  <span className="inline-flex items-center gap-2">
                    <Clock size={15} className="text-moss" />
                    {recipe.time}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Users size={15} className="text-moss" />
                    {recipe.servings} servings
                  </span>
                  {condition && (
                    <a
                      href={`/programmes/${condition.slug}/`}
                      className="inline-flex items-center gap-1.5 text-moss hover:text-forest"
                    >
                      For {condition.label.toLowerCase()}
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="overflow-hidden rounded-[26px] border border-forest/10 bg-parch shadow-[0_28px_70px_-46px_rgba(29,44,26,0.4)]">
                <img
                  src={recipe.image}
                  alt={recipe.imageAlt}
                  width={1400}
                  height={1050}
                  loading="eager"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <p className="mt-2 text-[10px] leading-[1.6] text-faint">
                Representative image. Your dish will look different.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-forest/10 bg-parch">
        <div className="mx-auto max-w-[1320px] px-6 py-14 md:px-10 lg:px-14 lg:py-20">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {[
              { label: "Calories", value: `${recipe.calories} kcal` },
              { label: "Protein", value: `${recipe.protein} g` },
              { label: "Carbs", value: `${recipe.carbs} g` },
              { label: "Fat", value: `${recipe.fat} g` },
              { label: "Fibre", value: `${recipe.fiber} g` },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-forest/10 bg-cream px-4 py-4 text-center"
              >
                <p className="font-serif text-[22px] font-light text-ink">
                  {item.value}
                </p>
                <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.14em] text-faint">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[11px] leading-[1.6] text-faint">
            Nutrition figures are approximate, based on standard portions and
            ingredients. Brands and cooking methods will change the numbers.
          </p>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-[1120px] px-6 py-16 md:px-10 lg:px-14 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow text-faint">Ingredients</p>
              <ul className="mt-5 divide-y divide-forest/10 border-y border-forest/10">
                {recipe.ingredients.map((ingredient) => (
                  <li
                    key={ingredient}
                    className="py-2.5 text-[14px] leading-[1.6] text-ink"
                  >
                    {ingredient}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <p className="eyebrow text-faint">Method</p>
              <ol className="mt-5 space-y-5">
                {recipe.steps.map((step, index) => (
                  <li key={step} className="flex gap-4">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest text-[11px] font-bold text-cream">
                      {index + 1}
                    </span>
                    <span className="text-[15px] leading-[1.7] text-soft">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>

              <div className="mt-8 rounded-2xl border border-forest/10 bg-paper px-5 py-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-moss">
                  Mansi&apos;s note
                </p>
                <p className="mt-2 text-[14px] leading-[1.65] text-soft">
                  {recipe.note}
                </p>
              </div>

              <a
                href={BOOK_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-forest px-6 py-3.5 text-[13px] font-semibold text-cream transition-colors hover:bg-pine"
              >
                Not sure how this fits your plan?
                <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-forest/10 bg-paper">
          <div className="mx-auto max-w-[1320px] px-6 py-16 md:px-10 lg:px-14 lg:py-20">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-serif text-[30px] font-light text-ink sm:text-[38px]">
                More like this
              </h2>
              <a
                href="/recipes/"
                className="text-[10px] font-bold uppercase tracking-[0.16em] text-moss hover:text-forest"
              >
                All recipes
              </a>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {related.map((item) => (
                <RecipeCard key={item.slug} recipe={item} compact />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
