import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// An entry with body text gets its own page at /work/<filename>/.
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    kind: z.enum(['app', 'affiliation']),
    label: z.string(), // status for apps, role for affiliations
    order: z.number(),
    url: z.url().optional(),
    linkLabel: z.string().optional(),
  }),
});

const publications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    year: z.number(),
    venue: z.string(),
    topic: z.enum(['Economics', 'Energy', 'Education', 'Methods']),
    url: z.url().optional(),
    note: z.string().optional(),
  }),
});

export const collections = { work, publications };
