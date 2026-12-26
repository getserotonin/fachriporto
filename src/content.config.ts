import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    category: z.enum(['Build Log', 'Data & Automation', 'Learnings']),
    summary: z.string(),
  }),
});

export const collections = { notes };