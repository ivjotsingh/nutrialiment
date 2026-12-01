export type Recipe = {
  slug: string;
  title: string;
  summary: string;
  condition: string;
  conditionLabel: string;
  tags: string[];
  time: string;
  servings: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  image: string;
  imageAlt: string;
  featured?: boolean;
  ingredients: string[];
  steps: string[];
  note: string;
};

export type Condition = {
  slug: string;
  label: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  intro: string;
  whoFor: string[];
  whatWeLookAt: string[];
  howItWorks: { title: string; body: string }[];
  included: string[];
  sampleDay: { meal: string; idea: string }[];
  faqs: { q: string; a: string }[];
  relatedRecipes: string[];
};

export type LegalKind = "privacy" | "terms" | "refund" | "disclaimer";
