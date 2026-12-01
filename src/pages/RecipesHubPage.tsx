import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { WordReveal } from "../components/motion/WordReveal";
import { RecipeCard } from "../components/RecipeCard";
import { conditions, recipes } from "../data/content";
import { BOOK_LINK } from "../lib/constants";

export default function RecipesHubPage() {
  const [filter, setFilter] = useState("all");

  const filtered = useMemo(
    () =>
      filter === "all"
        ? recipes
        : recipes.filter((recipe) => recipe.condition === filter),
    [filter],
  );

  const filters = [
    { slug: "all", label: "All recipes" },
    ...conditions.map((condition) => ({
      slug: condition.slug,
      label: condition.label,
    })),
  ];

  return (
    <div data-testid="recipes-page">
      <section className="bg-cream pt-[150px]">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-10 px-6 pb-16 md:px-10 lg:grid-cols-12 lg:px-14 lg:pb-24">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-faint">Recipes</p>
            </Reveal>
            <WordReveal
              as="h1"
              className="mt-6 font-serif text-[44px] font-light leading-[1.04] text-ink sm:text-[58px] lg:text-[66px]"
            >
              Real food,{" "}
              <span className="italic text-moss">planned properly.</span>
            </WordReveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-[520px] text-[16px] leading-[1.7] text-soft sm:text-[17px]">
                Recipes from the plans, written for Indian kitchens and real
                schedules. Use them as starting points, then adjust portions and
                ingredients to your own plan.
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
                <span className="text-[12px] text-faint">
                  Recipes are general guidance, not a personal plan.
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="overflow-hidden rounded-t-[999px] rounded-b-[28px] border border-forest/10 bg-parch">
              <img
                src="/assets/food-flatlay.jpg"
                alt="A flat lay of vegetables, fruit, walnuts and a water bottle"
                width={1024}
                height={890}
                loading="eager"
                className="aspect-[5/4] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-forest/10 bg-parch">
        <div className="mx-auto max-w-[1480px] px-6 py-16 lg:px-12 lg:py-20">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="eyebrow text-faint">Browse by goal</p>
              <h2 className="mt-3 font-serif text-[28px] font-light text-ink sm:text-[34px]">
                Find something for your week.
              </h2>
            </div>
            <p className="max-w-[300px] text-[12px] leading-[1.6] text-faint">
              Nutrition figures are approximate. Images are representative and
              may not show the exact dish.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => setFilter(item.slug)}
                aria-pressed={filter === item.slug}
                data-testid={`recipe-filter-${item.slug}`}
                className={`rounded-full border px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
                  filter === item.slug
                    ? "border-forest bg-forest text-cream"
                    : "border-forest/15 bg-cream text-soft hover:border-moss/30 hover:text-ink"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((recipe, index) => (
              <Reveal
                key={recipe.slug}
                delay={0.04 * (index % 3)}
                className="h-full"
              >
                <RecipeCard recipe={recipe} />
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="mt-10 text-[14px] text-soft">
              No recipes in this category yet. Try another filter.
            </p>
          )}
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-[900px] px-6 py-16 text-center lg:py-20">
          <p className="font-serif text-[27px] font-light italic leading-[1.4] text-ink sm:text-[32px]">
            A recipe is a starting point. Your plan should fit your reports,
            routine and goals.
          </p>
          <a
            href={BOOK_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-moss underline decoration-moss/30 underline-offset-4 hover:text-forest"
          >
            Talk to Mansi
            <ArrowRight size={14} />
          </a>
        </div>
      </section>
    </div>
  );
}
