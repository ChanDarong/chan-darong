# Repository Guidelines

## Project Overview
Personal portfolio of CHAN Darong. Static site (SSG) built with **Nuxt 4** (`nuxt ^4.7.1`), **Tailwind CSS v4** (Vite plugin) and **@nuxt/content v3** for blog/projects content. Deployed as a static build to Vercel (`https://chan-darong.vercel.app`). No backend, no auth, no environment config beyond `runtimeConfig.public.siteUrl`. Content is plain files in Git; the `nuxt-studio` module enables browser-based editing of `content/` via GitHub.

## Architecture & Data Flow
Chain: `nuxt.config.ts` → `app/app.vue` (`<NuxtLayout><NuxtPage /></NuxtLayout>`, global SEO defaults) → `app/layouts/default.vue` (only layout: AppHeader / slot / AppFooter, centered `max-w-3xl` column) → pages.

Routes:
- `/` — `app/pages/index.vue`: hardcoded bio, Experience, Education; inline JSON-LD `Person` schema.
- `/projects` — `app/pages/projects/index.vue`: `queryCollection('projects').all()` + client-side type filter.
- `/blog` — `app/pages/blog/index.vue`: `queryCollection('blog').order('date', 'DESC').all()` + client-side tag filter.
- `/blog/[slug]` — `app/pages/blog/[slug].vue`: `queryCollection('blog').path(route.path).first()`; missing post → `createError({ statusCode: 404 })`; body rendered by `<ContentRenderer :value="post" />` inside `.post-body`.
- Errors — `app/error.vue`: 404 page linking the latest post; must use `clearError()` (not NuxtLink).

Content collections (single source of truth: `content.config.ts`):
- `blog` — `type: 'page'`, `source: 'blog/*.md'`; schema: `date: z.coerce.date()`, `tags: z.array(z.string()).optional()`, `sitemap` optional (keep as plain zod, not `defineSitemapSchema()` — see ponytail comment: zod version mismatch).
- `projects` — `type: 'data'`, `source: 'projects/*.json'`; schema: `title`, `type: 'personal' | 'client'`, `url`, `description` required; `image`, `logo` optional.

Data flow is build-time only: pages run top-level `await useAsyncData` + `queryCollection` (both auto-imported) against the content database; no runtime APIs, no Pinia, no composables, no `.env` keys. Every page repeats the same SEO pattern: `const siteUrl = useRuntimeConfig().public.siteUrl` → `useSeoMeta` + canonical `useHead` link.

## Key Directories
```
app/
  app.vue               # Root: titleTemplate "· CHAN Darong", og defaults
  error.vue             # 404 page (clearError + latest-post link)
  layouts/default.vue   # Only layout; bodyAttrs, header/footer wrapper
  components/           # app-header.vue (avatar + nav), app-footer.vue
  pages/                # index.vue, projects/index.vue, blog/index.vue, blog/[slug].vue
  assets/css/
    main.css            # Imports tailwindcss, then custom.css
    custom.css          # @theme fonts, ::selection, @utility nav-link, .post-body
content/
  blog/*.md             # Posts; frontmatter: title, date, description, sitemap, tags
  projects/NN-slug.json # One file per project; numeric prefix = display order
content.config.ts       # Collection + schema definitions (Studio reads this too)
public/
  me/darong.jpg         # Header avatar (NuxtImg in app-header.vue)
  images/projects/      # Project image/logo files referenced by project JSON
  favicon.ico, robots.txt
```

## Development Commands
```bash
npm install          # postinstall runs `nuxt prepare` (generates .nuxt/)
npm run dev          # Dev server on localhost:3000
npm run build        # Production build
npm run generate     # Static site generation (deploy artifact: .output/public)
npm run preview      # Preview production build
npx nuxt typecheck   # Strict TS check (vue-tsc); requires .nuxt/ to exist
npx eslint .         # Lint (no lint script wired)
```

## Code Conventions & Common Patterns
- **Pages**: `<script setup lang="ts">` with top-level `await useAsyncData`; SEO block as described above. Multiple root `<section>` elements, no scoped styles.
- **Client filters**: one `ref` (`activeTag`/`activeType`) + one `computed` filter, toggled via `@click`. No watches, no emits, no props anywhere in `app/`.
- **Styling**: Tailwind utilities inline only; zero `<style>` blocks. Custom CSS goes only in `app/assets/css/custom.css` using Tailwind v4 `@utility` + native CSS nesting (`nav-link` active state is CSS-driven via `.router-link-exact-active`). Markdown rendering styles live under `.post-body`.
- **Components**: flat kebab-case files in `app/components/`, auto-imported as PascalCase (`AppHeader`). No directory prefixes.
- **Links**: internal → `NuxtLink` with the `nav-link` utility; external → plain `<a target="_blank" rel="noopener noreferrer">`.
- **Images**: `NuxtImg` (header avatar 160×160 cover, project logos 50px).
- **Auto-imports relied on (never imported)**: `useHead`, `useSeoMeta`, `useAsyncData`, `queryCollection`, `useRuntimeConfig`, `useRoute`, `ref`, `computed`, `createError`, `clearError`; components `NuxtImg`, `NuxtTime`, `ContentRenderer`, `Icon`.
- **TypeScript**: strict; `tsconfig.json` is solution-style (references to `.nuxt/tsconfig.{app,server,shared,node}.json`). Do not add `compilerOptions` to the root file.
- **ESLint**: `eslint.config.mjs` is a bare `withNuxt('./.nuxt/eslint.config.mjs')` — all rules come from the generated config; add no custom rules.

## Important Files
- `nuxt.config.ts` — modules in order: `@nuxtjs/sitemap`, `@nuxt/fonts`, `@nuxt/icon/module`, `@nuxt/image`, `@nuxt/eslint`, `@nuxt/content`, `nuxt-studio`. `site.url` and `runtimeConfig.public.siteUrl` must stay in sync. `sitemap: { zeroRuntime: true }` (prerendered). Tailwind wired via `vite.plugins`.
- `content.config.ts` — schemas are build contracts; malformed frontmatter/JSON fails `npm run generate`.
- `app/assets/css/custom.css` — only place for custom CSS (fonts, `nav-link`, `.post-body`).
- `app/components/app-header.vue` — nav; new routes get a link here.
- `package-lock.json` — `lockfileVersion: 3` (npm).

## Runtime/Tooling Preferences
- **Package manager: npm.** Only lockfile present; no `packageManager` field, no `.npmrc`/`.nvmrc`. Do not add other lockfiles.
- Node not pinned; use a current LTS that runs Nuxt 4.
- All dependencies live in a single `dependencies` block — there is no `devDependencies`; keep new deps there.
- `better-sqlite3` is a direct dep required by @nuxt/content v3's SQLite connector — do not remove.
- Deployment: `npm run generate` output (`.output/public`) to Vercel; pushes to the repo auto-deploy.

## Testing & QA
- **No tests exist**: no runner (vitest/jest/playwright/cypress), no test dirs, no CI (`.github/` absent), no active git hooks.
- QA surface = two commands: `npx eslint .` and `npx nuxt typecheck`. After content/schema changes, `npm run generate` is the real verification — it catches frontmatter/schema mismatches at build.
- If adding tests: prefer Vitest with `@nuxt/test-utils` and add a `test` script — get the user's call before adding the dependency.
