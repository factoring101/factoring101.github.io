import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Learn: the numbered course modules. File name = URL, e.g. what-is-factoring.md -> /learn/what-is-factoring/
const learn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/learn' }),
  schema: z.object({
    module: z.number(),            // 1, 2, 3 ... sets the order
    title: z.string(),
    summary: z.string(),           // one sentence, shown on cards and as the meta description
    takeaways: z.array(z.string()).default([]),
    sources: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
  }),
});

// Articles: dated posts.
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// Podcast: one file per episode.
const podcast = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/podcast' }),
  schema: z.object({
    episode: z.number(),
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    audioUrl: z.string().url().optional(),
    youtubeUrl: z.string().url().optional(),
    guests: z.array(z.string()).default([]),
  }),
});

export const collections = { learn, articles, podcast };
