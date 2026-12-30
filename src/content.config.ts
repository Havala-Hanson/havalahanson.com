import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Apps with body text, and resources with body text or an embed, get their own page at /apps/<filename>/ or /resources/<filename>/.
const apps = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/apps' }),
  schema: z.object({
    title: z.string(),
    task: z.string(), // what a visitor wants to do; the card heading
    summary: z.string(),
    label: z.string(), // status, such as In development
    order: z.number(),
    url: z.url().optional(),
    linkLabel: z.string().optional(),
  }),
});

const affiliations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/affiliations' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    label: z.string(), // role
    order: z.number(),
    url: z.url(),
    linkLabel: z.string().optional(),
  }),
});

const resources = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/resources' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    type: z.enum(['Data', 'Maps and visualizations', 'Guides']),
    embed: z.url().optional(), // web app shown on the resource's own page
    order: z.number(),
    url: z.url().optional(),
    linkLabel: z.string().optional(),
  }),
});

const references = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/references' }),
  schema: z.object({
    quote: z.string(),
    name: z.string(),
    role: z.string(),
    order: z.number(),
  }),
});

const publications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    year: z.number(),
    venue: z.string(),
    sectors: z.array(z.enum(['Economics', 'Energy', 'Education', 'Methods'])).min(1), // one or more; the filter on /publications/ uses these
    url: z.url().optional(),
    note: z.string().optional(),
  }),
});

export const collections = { apps, affiliations, resources, references, publications };
