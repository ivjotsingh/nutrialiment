import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { WordReveal } from "./motion/WordReveal";
import { RecipeCard } from "./RecipeCard";
import { getFeaturedRecipes } from "../data/content";

export function RecipeStrip() {
  const featured = getFeaturedRecipes();

  return (
    <section
      id="recipes"
      data-testid="recipe-strip"
      className="border-y border-forest/10 bg-cream"
    >
      <div className="mx-auto max-w-[1480px] px-6 py-20 lg:px-12 lg:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal>
              <p className="eyebrow text-faint">From the kitchen</p>
            </Reveal>
            <WordReveal
              as="h2"
              className="mt-5 font-serif text-[38px] font-light leading-[1.08] text-ink sm:text-[48px]"
            >
              Food you will{" "}
              <span className="italic text-moss">actually repeat.</span>
            </WordReveal>
          </div>
          <Reveal delay={0.1}>
            <a
              href="/recipes/"
              className="group inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-moss transition-colors hover:text-forest"
            >
              All recipes
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </a>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((recipe, index) => (
            <Reveal
              key={recipe.slug}
              delay={0.06 * index}
              className={`h-full ${index === 2 ? "hidden sm:block" : ""}`}
            >
              <RecipeCard recipe={recipe} compact />
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-[12px] text-faint">
          Practical recipes from the plans, not a separate diet.{" "}
          <a
            href="/recipes/"
            className="font-semibold text-moss underline decoration-moss/30 underline-offset-2 hover:text-forest"
          >
            Browse the recipe library
          </a>
          .
        </p>
      </div>
    </section>
  );
}
