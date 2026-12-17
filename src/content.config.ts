import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const faq = z.array(z.object({ q: z.string(), a: z.string() })).default([]);

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string().min(8).max(42),
    description: z.string().min(50).max(140),
    category: z.enum(['rumen', 'dingyue', 'paizhang', 'xuangou', 'anquan']),
    intent: z.string(),
    published: z.coerce.date(),
    updated: z.coerce.date(),
    order: z.number().default(50),
    faq,
  }),
});

const protocols = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/protocols' }),
  schema: z.object({
    title: z.string().min(8).max(42),
    name: z.string(),
    dataName: z.string().nullable(),
    scheme: z.string(),
    oneLine: z.string(),
    description: z.string().min(50).max(140),
    order: z.number(),
    updated: z.coerce.date(),
    faq,
  }),
});

export const collections = { posts, protocols };
