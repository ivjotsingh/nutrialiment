# Agent guide for NutriAliment

This is the operating guide for coding agents working on this repository. Read
`README.md` for product details and this file before changing, committing, or
deploying anything. Infrastructure facts were verified on 2026-12-26; re-check
them if the setup may have changed.

## Project and ownership

- NutriAliment by Mansi is a static marketing site built with React 19,
  TypeScript, Vite 6, and Tailwind CSS 3.
- Production: <https://nutrialiment.in>
- GitHub: `ivjotsingh/nutrialiment` (public). `origin` is the only remote.
- `main` is the default and production branch.
- There is no backend, database, API, auth, server runtime, or required
  environment variable. The contact form creates a WhatsApp message; it does
  not submit to an API.
- Keep the architecture static unless the user explicitly asks for a different
  design. Do not reintroduce the backend, database, or booking widget mentioned
  in older notes.

## Rules for agents

1. **Do not commit, push, or deploy unless the user asks.** A push to `main` is
   a production deployment.
2. **Start from the latest `origin/main`.** Never assume the existing checkout
   or an old feature branch is current.
3. **Never discard someone else's work.** Do not run `git reset --hard`,
   `git clean -fd`, or checkout over uncommitted changes. If the worktree is
   dirty, preserve it and use a separate worktree or ask the user.
4. Never force-push, rewrite pushed history, or amend a shared commit. If
   another agent pushed while you worked, fetch and integrate rather than
   overwriting their work.
5. Do not print, copy, commit, or upload SSH private keys, tokens, or other
   credentials. No credential or Cloudflare token belongs in this repository.
6. Do not invent health claims, client results, testimonials, prices, or legal
   wording. Preserve existing copy unless the requested change requires an
   edit; get user confirmation for uncertain medical, legal, or pricing claims.
7. Do not commit generated output: `dist/`, `node_modules/`, or the ignored
   root-level generated pages listed below. Only `public/sitemap.xml` is a
   tracked generated file.
8. Do not change DNS, domain, Cloudflare project settings, Git remotes, or
   authentication without explicit user approval.

The files in `memory/` are historical planning notes, not the source of truth.
They mention removed technology such as Calendly, FastAPI, and MongoDB. Trust
the current code, `package.json`, and this guide instead.

## Get the latest code

Run this before starting work:

```bash
git status --short --branch
git fetch origin --prune
git switch main
git pull --ff-only origin main
git log -1 --oneline --decorate
```

If `git status` shows changes, stop and inspect them. Do not stash, reset, or
clean another agent's work without permission. A separate checkout can be made
from the freshly fetched ref:

```bash
git worktree add ../nutrialiment-<task> -b fix/<short-slug> origin/main
```

For a normal change, create a short-lived branch from the fetched production
tip:

```bash
git switch -c fix/<short-slug> origin/main
```

Use `feat/<short-slug>` for a feature. History has mostly gone directly to
`main`; there is no mandated PR workflow or CI check. Follow any explicit
branch/PR instructions from the user.

At the time this guide was written, `origin/main` was `88e73da` (`hero fix`).
The only other remote branch was `origin/feat/motion-upgrade` at `9993fdc`,
which was already contained in `main`. Do not branch from that stale feature
branch. Always fetch instead of relying on these SHAs.

Before integrating or pushing, fetch again. If `origin/main` moved, bring the
local work up to date, resolve any conflicts, and rerun verification before
pushing. Prefer fast-forward integration; never overwrite a newer remote.

## Toolchain and local development

Use **npm**; `package-lock.json` and `"packageManager": "npm@10.9.9"` are
authoritative. Ignore the older yarn suggestion in `README.md`; there is no
`yarn.lock`. Use a current Node LTS. Vite 6.2 declares Node
`^18.0.0 || ^20.0.0 || >=22.0.0`; Node 22 or newer is the practical target.
No Node version is pinned in the repository.

The build was verified on 2026-12-26 with official Node 26.15.1, and the
TypeScript check passed. On this Mac, some agent shells do not have `node` on
their default PATH. If it is missing, locate a user-installed or official Node
LTS and put it first on PATH. The DSH-bundled Node may fail to load Rollup's
signed macOS native module; do not work around that by modifying system or
application signatures.

```bash
npm ci                 # clean install from package-lock.json
npm run dev            # Vite dev server at http://localhost:3000
npm run build          # generate pages, then build to dist/
npm run preview        # preview the production build
npm run pages          # only regenerate pages and public/sitemap.xml
```

There are no lint, unit-test, or end-to-end test scripts. Explicit TypeScript
checking is separate from Vite's transpilation:

```bash
./node_modules/.bin/tsc --noEmit
```

## Where to make changes

- UI and routing live under `src/` (`App.tsx`, `pages/`, `components/`).
- Recipe content lives in `src/data/recipes.json`; programme/condition content
  lives in `src/data/conditions.json`. Their shapes are in
  `src/data/types.ts`.
- Global contact and business details are in `src/lib/constants.ts`. Legal copy
  is in `src/components/Legal.tsx`.
- Files in `public/` are copied to the site root. Keep existing asset paths
  unless the change deliberately updates every reference. Media files are
  large; optimize new images/video rather than adding unnecessarily huge files.
- `scripts/generate-pages.mjs` creates the root-level page shells and
  `public/sitemap.xml` from the data. `npm run build` runs it automatically.
- `vite.config.ts` discovers the generated root-level `index.html` files and
  builds them as multiple static entries. There is no SPA fallback; unknown
  paths are meant to return 404. Do not add a catch-all rewrite without an
  explicit routing requirement.

### Generated files: do not edit by hand

`scripts/generate-pages.mjs` deletes and recreates these repository-root
directories on every `npm run dev`, `npm run build`, or `npm run pages`:

```text
privacy/  terms/  refunds/  disclaimer/  recipes/  programmes/
```

They are ignored by Git. Edit the generator or the JSON/content sources
instead, then run the build. To add a recipe or programme, add its complete
record to the appropriate JSON file and let the generator create its route and
sitemap entry. Do not edit `dist/` at all; it is disposable build output.

`public/sitemap.xml` is also generated and is tracked, so a build updates every
`<lastmod>` to the current UTC date. If that date-only change is incidental to
verification, restore it after the build:

```bash
git diff -- public/sitemap.xml
git restore -- public/sitemap.xml   # only when the sitemap change is unintended
```

Keep the regenerated file when URLs or content intentionally changed. Never
hand-edit it, because the next build overwrites it.

## Verify before committing

Run from the repository root after `npm ci`:

```bash
./node_modules/.bin/tsc --noEmit
npm run build
git diff --check
git status --short
```

`npm run build` includes page generation and the Vite production build. The
build command does not type-check, so run `tsc` too. Because there is no test
suite, manually check the affected pages in the dev/preview server at desktop
and mobile widths: navigation, links, generated routes, images, forms/WhatsApp
actions, and console errors. Do not claim a test or lint command ran if it does
not exist.

Check that generated route directories, `dist/`, and `node_modules/` are not
staged. `git status` should show only intended source changes (and an
intentional sitemap update).

## Commit and integrate

Review the complete diff and stage explicit paths rather than blindly adding
everything:

```bash
git diff
git status --short
git add AGENTS.md src/path/to/changed-file.ts
git diff --cached --check
git commit -m "fix(scope): describe the change"
```

Use the conventional prefixes already present in history (`feat:`, `fix:`,
`chore:`, and scoped forms such as `fix(stories):`). Keep commits focused and
the message factual about the reason for the change.

This repository's existing commits use the author identity
`Ivjot Singh <ivjotofficial@gmail.com>`. The repo-local `user.name` and
`user.email` were not set initially, so Git fell back to an unhelpful
`@Mansis-MacBook-Neo.local` address. Check with `git config --get user.email`;
if blank, set the project identity locally before committing (or use the
identity the repository owner specifies):

```bash
git config user.name "Ivjot Singh"
git config user.email "ivjotofficial@gmail.com"
```

After committing, re-fetch `origin/main`, update/rebase your unpushed branch if
needed, resolve conflicts, and rerun both checks. Then integrate onto the
latest `main` and push only if the user authorized it. Do not push a branch
that still builds on an older `main`.

## Deployments

The production site is on **Cloudflare Pages**. The README specifies a
Git-connected Pages project with these build settings:

| Setting | Value |
| --- | --- |
| Root directory | repository root (not a subdirectory) |
| Framework preset | Vite |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Production branch | `main` |

There are no required environment variables, Worker, Pages Function, backend,
or database.

Live hosts verified on 2026-12-26:

- Production/custom domain: <https://nutrialiment.in>
- Cloudflare Pages project hostname: <https://nutrialiment.pages.dev>
- DNS and response headers are served by Cloudflare, and the live production
  JS/CSS asset hashes matched a local build of `main`.

Deployment settings live in the Cloudflare dashboard, not in this repo. There
is no `wrangler.toml`/Wrangler config, deployment script, `.github/workflows`,
GitHub Actions deployment, GitHub Pages site, or recorded GitHub deployment.
The repo alone cannot prove whether a specific push triggered a deployment or
which preview settings are enabled. The dashboard is authoritative.

### Normal deploy

1. Get user approval for the production release.
2. Commit and push the verified change to latest `main`:

   ```bash
   git fetch origin --prune
   git push origin main
   ```

   Before pushing, confirm your branch contains the latest `origin/main` and
   the checks passed on that integrated result.
3. Open Cloudflare Dashboard → Workers & Pages → Pages project
   `nutrialiment` → Deployments. Confirm a production deployment for the new
   commit exists and succeeded. If no deployment appears, ask the project owner
   to check/retry the Git integration in the dashboard; do not assume the push
   alone updated production.
4. Smoke-test the live site.

Pushes to other branches may create preview deployments if Git previews are
enabled in Cloudflare. Use the exact preview URL shown in the dashboard and do
not describe it as production. Merge/promote only after review and approval.

The repo has no Wrangler CLI or Cloudflare credentials. Do not install new
deployment tooling, create tokens, or call the Cloudflare API as a shortcut. If
dashboard/Git deployment is unavailable, the owner can upload the verified
`dist/` from the dashboard as a manual fallback after confirming that it will
not disrupt the existing Git integration. Do not commit `dist/`.

### Post-deploy smoke check

```bash
curl -sSIL https://nutrialiment.in/ | sed -n '1,25p'
curl -sS -o /dev/null -w '%{http_code} %{url_effective}\n' \
  https://nutrialiment.in/
curl -sS -o /dev/null -w '%{http_code} %{url_effective}\n' \
  https://nutrialiment.in/recipes/
curl -sS -o /dev/null -w '%{http_code} %{url_effective}\n' \
  https://nutrialiment.in/not-a-real-page/
```

Expect 200 for real pages and 404 for unknown routes (there is no SPA fallback).
Check the affected page(s), not just the home page. Cache headers come from
`public/_headers`; HTML and root responses must revalidate, while hashed
JS/CSS can be cached immutably. If the live bundle still has old asset hashes,
look for a failed/in-progress deployment or caching issue before retrying.

### Rollback

Use Cloudflare Dashboard → Pages project `nutrialiment` → Deployments → select
a known-good production deployment → Roll back. Do not force-push `main`,
delete history, or use `git reset --hard` as a rollback mechanism. After a
rollback, fix forward with a normal verified commit so Git and production do
not drift.

## SSH, Git auth, and credentials

**No SSH deployment host or target path is configured or documented for this
project.** This is a static Cloudflare Pages site, not a VPS deployment. SSH is
used only for GitHub. Do not invent or guess a server, hostname, or remote path.

- Current remote: `https://github.com/ivjotsingh/nutrialiment.git` (HTTPS,
  using the macOS keychain credential helper).
- SSH URL: `git@github.com:ivjotsingh/nutrialiment.git`
- On this Mac's `mansi` account, the GitHub key pair is at
  `~/.ssh/id_ed25519` and `~/.ssh/id_ed25519.pub` (public-key comment
  `mansi-github-ssh`). There is no `~/.ssh/config` host alias, and
  `~/.ssh/known_hosts` has only `github.com` host keys.
- GitHub SSH authentication worked as the `ivjotsingh` account on 2026-12-26:

  ```bash
  ssh -T git@github.com
  ```

- Fetching this public repo over HTTPS works anonymously, but on 2026-12-26 an
  HTTPS push from this agent environment failed with `could not read Username
  for 'https://github.com': Device not configured`. SSH push worked. Do not
  change the configured remote without the owner's approval; for an authorized
  push, use the SSH URL directly and then refresh the tracking ref:

  ```bash
  git push git@github.com:ivjotsingh/nutrialiment.git main:main
  git fetch origin --prune
  ```

  If the owner explicitly approves switching the remote to SSH, the equivalent
  configuration change is:

  ```bash
  git remote set-url origin git@github.com:ivjotsingh/nutrialiment.git
  ```

Never cat, copy, upload, or commit the private key. If authentication fails,
ask the user to fix access; do not generate new keys, change account settings,
or expose credential contents in logs.

Cloudflare access is through the project owner's authenticated dashboard/
browser session. No Cloudflare credentials were found in the repo or a standard
local Wrangler config, and none are required for ordinary source changes.
Never put a token in `.env`, source, `AGENTS.md`, or a commit. If a deployment
or dashboard action needs credentials you do not have, stop and ask the owner.

## Finished-change checklist

- [ ] Started from freshly fetched `origin/main`, not the stale feature branch.
- [ ] Only intended source/data files changed; generated pages, `dist/`, and
      dependencies are not staged.
- [ ] TypeScript check and production build pass; affected pages reviewed at
      mobile and desktop sizes.
- [ ] Sitemap date churn is intentional or restored.
- [ ] Commit message is descriptive; no secrets or unrelated edits included.
- [ ] Production deployment only happened with user approval, in Cloudflare,
      and the live pages were smoke-tested.
- [ ] Report anything left uncommitted, undeployed, or unverified.
