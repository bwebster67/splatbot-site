import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const common = {
  title: z.string().min(1),
  description: z.string().min(1),
  draft: z.boolean().default(false),
};

export const collections = {
  docs: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/docs' }),
    schema: z.object({ ...common, section: z.string().min(1), order: z.number().default(100) }),
  }),
  progress: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/progress' }),
    schema: z.object({ ...common, date: z.coerce.date() }),
  }),
};
