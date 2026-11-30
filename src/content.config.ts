import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    highlight: z.string().optional(),
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    ranking: z.array(z.object({ name: z.string(), score: z.string(), note: z.string().optional() })).default([]),
    rankingTitle: z.string().optional(),
    rankingNote: z.string().optional(),
    domain: z.string(),
    org: z.string(),
    year: z.string().optional(),
    categories: z.array(z.enum(['bio', 'ia', 'sys', 'ux', 'sec'])),
    stack: z.array(z.string()).default([]),
    status: z.enum(['en-cours', 'termine']).default('termine'),
    featured: z.boolean().default(false),
    viewer: z.boolean().default(false),
    order: z.number().default(100),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
  }),
});

export const collections = { projects };
