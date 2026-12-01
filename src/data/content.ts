import recipesJson from "./recipes.json";
import conditionsJson from "./conditions.json";
import type { Condition, Recipe } from "./types";

export const recipes = recipesJson as Recipe[];
export const conditions = conditionsJson as Condition[];

export function getRecipe(slug: string) {
  return recipes.find((recipe) => recipe.slug === slug);
}

export function getCondition(slug: string) {
  return conditions.find((condition) => condition.slug === slug);
}

export function getRecipesForCondition(slug: string) {
  return recipes.filter((recipe) => recipe.condition === slug);
}

export function getFeaturedRecipes() {
  return recipes.filter((recipe) => recipe.featured).slice(0, 3);
}

export function getRelatedRecipes(recipe: Recipe) {
  return recipes
    .filter(
      (candidate) =>
        candidate.slug !== recipe.slug &&
        candidate.condition === recipe.condition,
    )
    .slice(0, 2);
}
