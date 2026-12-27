import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      type: 'page',
      source: 'blog/*.md',
      schema: z.object({
        date: z.coerce.date(),
        tags: z.array(z.string()).optional(),
        /* ponytail: plain zod, not @nuxtjs/sitemap's defineSitemapSchema() — its own zod class gets dropped by content's schema walker. Swap back when zod versions align. */
        sitemap: z.object({}).optional(),
      }),
    }),
  },
})
