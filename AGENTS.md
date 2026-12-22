# Repository Guidelines

## Project Overview
Personal portfolio site for CHAN Darong. Static single-page résumé built with **Nuxt 4** (`nuxt ^4.7.1`) + **Tailwind CSS v4** via the Vite plugin. No backend, no database, no environment config — all content is hardcoded in templates.

## Architecture & Data Flow
`nuxt.config.ts` → `app/app.vue` (`<NuxtLayout><NuxtPage /></NuxtLayout>`) → `app/layouts/default.vue` (header/footer wrapper, centered `max-w-3xl` column) → `app/pages/index.vue` (the only route, `/`).

- Header/footer live in the **layout**, not in pages. Pages contain only page content.
- Four official modules: `@nuxt/fonts`, `@nuxt/icon/module`, `@nuxt/image`, `@nuxt/eslint` (see `nuxt.config.ts`).
- Tailwind v4 is wired through `vite.plugins: [tailwindcss()]` — there is **no `tailwind.config` and no PostCSS block**. CSS entry is `app/assets/css/main.css`.
- Data flow: none. Zero `<script>` blocks, no `useAsyncData`/`useFetch`, no `useState`, no Pinia, no composables directory, no `runtimeConfig`, no `.env` keys. Content changes = template edits only.

## Key Directories
```
app/
  app.vue              # Root component: NuxtLayout + NuxtPage only
  layouts/default.vue  # Single layout: useHead bodyAttrs, AppHeader, slot, AppFooter
  components/          # app-header.vue (avatar + nav), app-footer.vue
  pages/index.vue      # Only route `/`: bio, Experience, Education sections
  assets/css/          # main.css (Tailwind import), custom.css (custom utilities)
public/
  me/darong.jpg        # Header avatar, consumed by app-header.vue via NuxtImg
  favicon.ico          # Served by Nuxt convention, not referenced in code
  robots.txt           # Permissive crawl-all
```

## Development Commands
```bash
npm install          # postinstall runs `nuxt prepare` (generates .nuxt/)
npm run dev          # Dev server on localhost:3000
npm run build        # Production build (nuxt build)
npm run generate     # Static site generation (SSG)
npm run preview      # Preview production build
```

## Code Conventions & Common Patterns
- **Components**: flat files in `app/components/`, kebab-case filenames (`app-header.vue`), auto-imported as PascalCase (`AppHeader`). No directory prefixes.
- **Styling**: Tailwind utility classes only; no scoped styles, no `<style>` blocks in any component. Custom utilities go in `app/assets/css/custom.css` using Tailwind v4 `@utility` syntax + native CSS nesting (see `@utility nav-link` — underline animation, `.active` state).
- **Pages**: plain template markup, multiple root `<section>` elements, no script block. Nav links use `NuxtLink` with the `nav-link` custom utility; `active` class is currently hardcoded (no `exact-active-class` wiring).
- **TypeScript**: `strict: true` via Nuxt-generated configs. `tsconfig.json` is solution-style (project references to `.nuxt/tsconfig.{app,server,shared,node}.json`); no compilerOptions in the root file.
- **ESLint**: `eslint.config.mjs` is a 6-line default export of `withNuxt()` — all rules come from the generated `.nuxt/eslint.config.mjs` (created by `@nuxt/eslint` on `nuxt prepare`). No custom rules.
- **Dependencies**: single `dependencies` block; there is no `devDependencies` — eslint and build modules are declared as regular deps.

## Important Files
- `nuxt.config.ts` — module list, `compatibilityDate: '2025-07-15'`, CSS entry, Tailwind Vite plugin. 17 lines; no `runtimeConfig`.
- `app/assets/css/main.css` — imports `tailwindcss` then `custom.css`. Add new custom utilities to `custom.css`.
- `app/components/app-header.vue` — sticky nav; only `NuxtImg` usage (`/me/darong.jpg`, 160×160 cover). Links to `/projects` and `/blog` are placeholders — those routes do not exist yet.
- `package-lock.json` — lockfileVersion 3 (npm).

## Runtime/Tooling Preferences
- **Package manager: npm.** No `packageManager` field, no `.npmrc`/`.nvmrc`; the npm lockfile is the only lockfile. Do not add yarn/pnpm/bun lockfiles.
- Node version not pinned; use a current LTS that runs Nuxt 4.
- No lint script, no typecheck script. Lint runs via the `@nuxt/eslint` module integration (editor); typecheck is `npx nuxt typecheck` if needed — neither is wired into npm scripts.

## Testing & QA
- For website testing need to use chrome-devtools-axi if available
- **No tests exist.** No test runner (vitest/jest/playwright/cypress), no test directories, no CI workflows (`.github/` absent), no git hooks beyond samples.
- QA today = ESLint (via module) and TypeScript strict mode. If adding tests, prefer Vitest with `@nuxt/test-utils` and add a `test` script — get the user's call before adding the dependency.