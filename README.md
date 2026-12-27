# chan-darong

Personal portfolio of CHAN Darong. Static site built with [Nuxt 4](https://nuxt.com) + Tailwind CSS v4 + [Nuxt Content](https://content.nuxt.com).

## Setup

```bash
npm install
```

## Development

```bash
npm run dev
```

Dev server on `localhost:3000`.

## Production

```bash
npm run build    # server build
npm run generate # static site (.output/public)
npm run preview  # preview build
```

## Content

Pages `/blog` and `/projects` render from content collections defined in `content.config.ts`:

- Blog posts: `content/blog/*.md` (frontmatter: `title`, `date`, `description`, `tags`, `sitemap`)
- Projects: `content/projects/*.json` — one file per project; numeric filename prefix sets display order

Homepage content (`app/pages/index.vue`) is hardcoded markup. Blog and project content can also be edited in the browser via [Nuxt Studio](https://nuxt.studio) (module already wired in `nuxt.config.ts`).

## Checks

```bash
npx eslint .        # lint
npx nuxt typecheck  # type check
npm run generate    # verifies content against schemas at build
```
