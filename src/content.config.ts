import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const marginalia = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/marginalia" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.string(),
    excerpt: z.string(),
    fragment: z.string().optional(),
    sigil: z.string().optional(),
  }),
});

export const collections = {
  marginalia,
};