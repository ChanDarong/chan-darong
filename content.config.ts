import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    about: defineCollection({
      type: 'page',
      source: 'about/*.md',
      schema: z.object({
        my_name: z.string(),
        my_position: z.string(),
        image: z.string().optional(),
      }),
    }),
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
    projects: defineCollection({
      type: 'data',
      source: 'projects/*.json',
      schema: z.object({
        title: z.string(),
        type: z.enum(['personal', 'client']),
        url: z.string(),
        description: z.string(),
        image: z.string().optional(),
        logo: z.string().optional(),
      }),
    }),
  },
})
