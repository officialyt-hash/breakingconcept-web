import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const CONCEPT_CATEGORIES = [
  'Pharmacology',
  'Drug Classification',
  'WHO GMP & Safety',
  'Body & Reactions',
  'Nutraceuticals',
  'Pharma Industry',
] as const;

const concepts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/concepts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    cover: z.string().optional(),
    practicalType: z.string().optional(),
    category: z.enum(CONCEPT_CATEGORIES),
    pubDate: z.coerce.date(),
    youtubeId: z.string().optional(),
  }),
});

const bpharm = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/bpharm' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    cover: z.string().optional(),
    practicalType: z.string().optional(),
    type: z.enum(['Theory', 'Practical']).default('Theory'),
    semester: z.number().min(1).max(8),
    subjectCode: z.string(),
    subjectName: z.string(),
    pubDate: z.coerce.date(),
  }),
});

export const collections = { concepts, bpharm };
