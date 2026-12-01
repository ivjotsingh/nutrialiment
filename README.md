# NutriAliment by Mansi

A fully static website for NutriAliment, the practice of Mansi Chadha, Clinical &
Sports Nutritionist. It includes the main one-page site, standalone legal pages,
condition pages and a recipe library. Built with React 19, TypeScript, Vite and
Tailwind CSS. No backend, no database, no paid infrastructure.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS 3
- framer-motion (scroll reveals, micro-interactions)
- lenis (smooth momentum scrolling)
- lucide-react (icons)

## Develop

```bash
yarn install   # or: npm install
yarn dev       # or: npm run dev
```

## Build for production

```bash
npm run build   # generates content pages, then outputs a static site to dist/
npm run pages   # regenerate recipe, programme and legal pages only
```

## Deploy on Cloudflare Pages (free tier)

1. Push the repository root to GitHub.
2. In Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Build settings:
   - Framework preset: **Vite**
   - Build command: **npm run build**
   - Build output directory: **dist**
4. Deploy. Then attach `nutrialiment.in` as a custom domain (DNS + SSL are free).

No root-directory setting, backend service, database, environment variable, Worker,
or Pages Function is required. The application is built entirely from the repository
root and the generated `dist/` directory can also be uploaded directly.

The canonical URLs, sitemap.xml and structured data already point to
https://nutrialiment.in/. Update them in `index.html`, `public/robots.txt`
and `public/sitemap.xml` if the final domain differs.

## Static integrations

- No third-party booking widget is embedded; "Book a free consultation" buttons open
  WhatsApp with a pre-filled booking message (see `BOOK_LINK` in `src/lib/constants.ts`).
- WhatsApp, Instagram, and email actions use normal external links.
- The contact form opens WhatsApp with the visitor's details and stores nothing locally.
- Privacy, terms, refunds and medical-disclaimer pages are standalone URLs:
  `/privacy/`, `/terms/`, `/refunds/` and `/disclaimer/`.
- Recipes live at `/recipes/` with individual pages at `/recipes/<slug>/`.
- Condition pages live at `/programmes/<slug>/`.
- `scripts/generate-pages.mjs` builds the static HTML shells and `sitemap.xml` from
  `src/data/recipes.json` and `src/data/conditions.json`; it runs automatically before
  `dev`, `build` and `start`.

## Replacing the portrait

Swap `public/assets/mansi-hero.jpg` with Mansi's original photo (keep the same
file name, ideally a portrait crop around 880×1170 px), then regenerate the WebP
derivatives used by the responsive `<picture>` element:
`mansi-hero-620.webp`, `mansi-hero-880.webp` and `mansi-avatar.jpg`. Also refresh
`public/assets/og-image.jpg` so social previews match the new portrait, and
redeploy. If the WebP files are not regenerated, the site will keep serving the
previous portrait (the JPG is only the fallback for browsers without WebP).
