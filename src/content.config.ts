import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Every collection is a folder of Markdown files in src/content/<name>/.
// The file name becomes the URL, e.g. posts/what-a-noa-means.md -> /posts/what-a-noa-means/

// The kinds of factoring. Each gets a hub page that gathers posts, news and episodes tagged with it.
const types = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/types' }),
  schema: z.object({
    title: z.string(),            // "Freight factoring"
    short: z.string(),            // card label, "Freight"
    order: z.number(),
    summary: z.string(),
    whoUses: z.array(z.string()).default([]),
    // 'open' = has its own page now. 'soon' = listed as Coming soon, no page yet.
    status: z.enum(['open', 'soon']).default('soon'),
  }),
});

// Contributors: the credible people who write and speak here.
const contributors = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/contributors' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),                       // e.g. "Trucking CFO" or "Attorney"
    affiliation: z.string().optional(),     // employer, disclosed on every post
    photo: z.string().optional(),           // path in public/, e.g. /people/jane.jpg
    linkedin: z.string().url().optional(),
    website: z.string().url().optional(),
    founding: z.boolean().default(false),
  }),
});

// Posts written by contributors.
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    author: reference('contributors'),
    types: z.array(reference('types')).default([]),   // which kinds of factoring it's about
    topics: z.array(z.string()).default([]),          // free tags, e.g. "contracts", "cash flow"
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

// News: short items, always linking to the original source.
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    source: z.string(),               // publication name
    sourceUrl: z.string().url(),
    types: z.array(reference('types')).default([]),
  }),
});

// Events: conferences, webinars, meetups. Ours or the industry's.
const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    start: z.coerce.date(),
    end: z.coerce.date().optional(),
    location: z.string(),             // city, or "Online"
    organizer: z.string(),
    url: z.string().url(),
    ours: z.boolean().default(false), // hosted by Factoring 101
  }),
});

// Podcast episodes.
const podcast = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/podcast' }),
  schema: z.object({
    episode: z.number(),
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    guests: z.array(reference('contributors')).default([]),
    types: z.array(reference('types')).default([]),
    audioUrl: z.string().url().optional(),
    youtubeUrl: z.string().url().optional(),
  }),
});

// Factoring basics: the short explainer series that starts from zero.
const learn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/learn' }),
  schema: z.object({
    module: z.number(),
    title: z.string(),
    summary: z.string(),
    takeaways: z.array(z.string()).default([]),
    sources: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
  }),
});

export const collections = { types, contributors, posts, news, events, podcast, learn };
