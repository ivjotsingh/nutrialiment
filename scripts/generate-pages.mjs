import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const SITE = "https://nutrialiment.in";
const TODAY = new Date().toISOString().slice(0, 10);

for (const dir of ["privacy", "terms", "refunds", "disclaimer", "recipes", "programmes"]) {
  rmSync(dir, { recursive: true, force: true });
}

const recipes = JSON.parse(readFileSync("src/data/recipes.json", "utf8"));
const conditions = JSON.parse(readFileSync("src/data/conditions.json", "utf8"));

const legalPages = [
  {
    path: "/privacy/",
    title: "Privacy Notice | NutriAliment by Mansi",
    description:
      "How NutriAliment by Mansi collects, uses and protects your information.",
  },
  {
    path: "/terms/",
    title: "Terms & Conditions | NutriAliment by Mansi",
    description:
      "The terms that apply to NutriAliment by Mansi consultations and programmes.",
  },
  {
    path: "/refunds/",
    title: "Payment, Refunds & Pause | NutriAliment by Mansi",
    description:
      "Payment, refund, plan validity and pause terms for NutriAliment programmes.",
  },
  {
    path: "/disclaimer/",
    title: "Medical Disclaimer | NutriAliment by Mansi",
    description:
      "Important information about the limits of nutrition guidance on this website.",
  },
];

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function head({
  title,
  description,
  canonical,
  image,
  jsonLd,
  ogType = "website",
  robots = "index, follow",
}) {
  const ogImage = image
    ? image.startsWith("http")
      ? image
      : `${SITE}${image}`
    : `${SITE}/assets/og-image.jpg`;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="robots" content="${robots}" />
    ${canonical ? `<link rel="canonical" href="${SITE}${canonical}" />` : ""}
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" />
    <meta name="theme-color" content="#1d2c1a" />
    <meta property="og:type" content="${ogType}" />
    <meta property="og:site_name" content="NutriAliment by Mansi" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    ${canonical ? `<meta property="og:url" content="${SITE}${canonical}" />` : ""}
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:locale" content="en_IN" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${ogImage}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;1,9..144,300;1,9..144,400&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
    ${
      jsonLd
        ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
        : ""
    }
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`;
}

function writePage(path, content) {
  const file = join(process.cwd(), path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
}

function recipeJsonLd(recipe) {
  const minutes = Number.parseInt(recipe.time, 10) || 20;
  return {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title,
    description: recipe.summary,
    image: [`${SITE}${recipe.image}`],
    author: {
      "@type": "Person",
      name: "Mansi Chadha",
      url: SITE,
    },
    publisher: {
      "@type": "Organization",
      name: "NutriAliment by Mansi",
      url: SITE,
    },
    datePublished: TODAY,
    recipeCategory: recipe.conditionLabel,
    recipeCuisine: "Indian",
    keywords: recipe.tags.join(", "),
    recipeYield: `${recipe.servings} servings`,
    totalTime: `PT${minutes}M`,
    recipeIngredient: recipe.ingredients,
    recipeInstructions: recipe.steps.map((step) => ({
      "@type": "HowToStep",
      text: step,
    })),
    nutrition: {
      "@type": "NutritionInformation",
      calories: `${recipe.calories} calories`,
      proteinContent: `${recipe.protein} g`,
      carbohydrateContent: `${recipe.carbs} g`,
      fatContent: `${recipe.fat} g`,
      fiberContent: `${recipe.fiber} g`,
      servingSize: "1 serving",
    },
  };
}

function conditionJsonLd(condition) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: condition.title,
      description: condition.metaDescription,
      url: `${SITE}/programmes/${condition.slug}/`,
      isPartOf: { "@type": "WebSite", name: "NutriAliment by Mansi", url: SITE },
      about: condition.label,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: condition.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: condition.label,
          item: `${SITE}/programmes/${condition.slug}/`,
        },
      ],
    },
  ];
}

function recipeHubJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Recipes | NutriAliment by Mansi",
    description:
      "Practical recipes from NutriAliment plans, written for Indian kitchens.",
    url: `${SITE}/recipes/`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: recipes.map((recipe, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: recipe.title,
        url: `${SITE}/recipes/${recipe.slug}/`,
      })),
    },
  };
}

function legalJsonLd(page) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.title,
    description: page.description,
    url: `${SITE}${page.path}`,
    isPartOf: { "@type": "WebSite", name: "NutriAliment by Mansi", url: SITE },
  };
}

// Legal pages
for (const page of legalPages) {
  writePage(
    page.path.replace(/^\/|\/$/g, ""),
    head({
      title: page.title,
      description: page.description,
      canonical: page.path,
      jsonLd: legalJsonLd(page),
    }),
  );
}

// Recipes hub
writePage(
  "recipes",
  head({
    title: "Recipes | NutriAliment by Mansi",
    description:
      "Practical, dietitian-style recipes for PCOS, gut health, weight management, pregnancy, sports and everyday wellbeing.",
    canonical: "/recipes/",
    jsonLd: recipeHubJsonLd(),
    ogType: "website",
  }),
);

// Recipe detail pages
for (const recipe of recipes) {
  writePage(
    `recipes/${recipe.slug}`,
    head({
      title: `${recipe.title} | NutriAliment by Mansi`,
      description: recipe.summary,
      canonical: `/recipes/${recipe.slug}/`,
      image: recipe.image,
      jsonLd: recipeJsonLd(recipe),
      ogType: "article",
    }),
  );
}

// Condition pages
for (const condition of conditions) {
  writePage(
    `programmes/${condition.slug}`,
    head({
      title: condition.metaTitle,
      description: condition.metaDescription,
      canonical: `/programmes/${condition.slug}/`,
      jsonLd: conditionJsonLd(condition),
      ogType: "article",
    }),
  );
}

// Cloudflare Pages serves this top-level file with a 404 status for unmatched
// routes, which stops it from falling back to the home-page HTML.
writeFileSync(
  "404.html",
  head({
    title: "Page not found | NutriAliment by Mansi",
    description: "The page you were looking for could not be found.",
    robots: "noindex, follow",
  }),
);

// Sitemap
const urls = [
  { loc: "/", priority: "1.0", changefreq: "monthly" },
  { loc: "/recipes/", priority: "0.9", changefreq: "weekly" },
  ...conditions.map((condition) => ({
    loc: `/programmes/${condition.slug}/`,
    priority: "0.8",
    changefreq: "monthly",
  })),
  ...recipes.map((recipe) => ({
    loc: `/recipes/${recipe.slug}/`,
    priority: "0.7",
    changefreq: "monthly",
  })),
  ...legalPages.map((page) => ({
    loc: page.path,
    priority: "0.3",
    changefreq: "yearly",
  })),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${SITE}${url.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
writeFileSync("public/sitemap.xml", sitemap);

console.log(
  `Generated ${legalPages.length} legal pages, 1 recipe hub, ${recipes.length} recipes, ${conditions.length} condition pages, 404.html and sitemap.xml.`,
);
