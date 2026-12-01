import { ArrowUpRight } from "lucide-react";
import type { Recipe } from "../data/types";

export function RecipeCard({
  recipe,
  compact = false,
}: {
  recipe: Recipe;
  compact?: boolean;
}) {
  return (
    <a
      href={`/recipes/${recipe.slug}/`}
      data-testid={`recipe-card-${recipe.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-forest/10 bg-paper shadow-[0_18px_46px_-36px_rgba(29,44,26,0.35)] transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-moss/25 hover:shadow-[0_28px_58px_-34px_rgba(29,44,26,0.42)]"
    >
      <span className="relative block overflow-hidden bg-parch">
        <img
          src={recipe.image}
          alt={recipe.imageAlt}
          width={1400}
          height={1050}
          loading="lazy"
          decoding="async"
          className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.035] ${
            compact ? "aspect-[16/10]" : "aspect-[4/3]"
          }`}
        />
        <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-moss backdrop-blur">
          {recipe.conditionLabel}
        </span>
      </span>

      <span className={`flex flex-1 flex-col ${compact ? "p-5" : "p-6"}`}>
        <span className="flex flex-wrap gap-1.5">
          {recipe.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-sagebg px-2.5 py-1 text-[9px] font-semibold text-soft"
            >
              {tag}
            </span>
          ))}
        </span>
        <span className={`mt-3 font-serif font-light leading-[1.2] text-ink ${
          compact ? "text-[21px]" : "text-[25px]"
        }`}>
          {recipe.title}
        </span>
        {!compact && (
          <span className="mt-2 text-[13px] leading-[1.6] text-soft">
            {recipe.summary}
          </span>
        )}
        <span className="mt-auto flex items-center justify-between gap-3 pt-5 text-[10px] font-bold uppercase tracking-[0.14em] text-faint">
          <span>
            {recipe.time} · {recipe.servings} servings
          </span>
          <ArrowUpRight
            size={14}
            className="text-moss transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      </span>
    </a>
  );
}
