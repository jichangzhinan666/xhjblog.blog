import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const faq = z.array(z.object({ q: z.string(), a: z.string() })).default([]);

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string().min(8).max(42),
    description: z.string().min(50).max(140),
    category: z.enum(['rumen', 'dingyue', 'paizhang', 'xuangou', 'xianlu', 'anquan']),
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

// 独立专题页：/{slug}/。list 决定正文之后附哪一张由资料库计算的表。
const topics = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/topics' }),
  schema: z.object({
    title: z.string().min(8).max(40),
    h1: z.string().min(6).max(40),
    description: z.string().min(50).max(150),
    crumb: z.string(),
    lead: z.string(),
    list: z.enum(['none', 'featured', 'cheap', 'zhuanxian', 'big', 'dingyue', 'wending', 'jiedian']),
    listTitle: z.string().optional(),
    listNote: z.string().optional(),
    order: z.number(),
    updated: z.coerce.date(),
    related: z.array(z.object({ href: z.string(), label: z.string() })).default([]),
    faq,
  }),
});

// 下载中心各设备页、Apple ID 核对页、客户端知识中心。route 即 URL 路径（不带首尾斜线）。
const guides = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/guides' }),
  schema: z.object({
    route: z.string().regex(/^[a-z0-9-]+(\/[a-z0-9-]+)*$/),
    title: z.string().min(8).max(40),
    h1: z.string().min(6).max(40),
    description: z.string().min(50).max(150),
    crumbs: z.array(z.object({ name: z.string(), href: z.string() })),
    lead: z.string(),
    device: z.string().optional(),
    updated: z.coerce.date(),
    sources: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    related: z.array(z.object({ href: z.string(), label: z.string() })).default([]),
    faq,
  }),
});

export const collections = { posts, protocols, topics, guides };
