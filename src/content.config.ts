import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// シリーズ
const series = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/series",
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
    published: z.boolean().default(true),
  }),
});

// 編
const arcs = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/arcs",
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    series: reference("series"),
    order: z.number(),
    published: z.boolean().default(true),
  }),
});

// 物語
const stories = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/stories",
  }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    author: z.string().optional(),
    pubDate: z.coerce.date(),
    arc: reference("arcs").optional(),
    episode: z.number(),
    label: z.string().optional(),
    published: z.boolean().default(true),
  }),
});

export const collections = { series, arcs, stories };