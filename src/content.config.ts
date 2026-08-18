import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blogCollection = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      pubDate: z.string(),
      description: z.string(),
      author: z.string(),
      draft: z.boolean(),
      tags: z.array(z.string()),
      image: z
        .object({
          cover: image(),
          alt: z.string(),
        })
        .optional(),
    }),
});

export const collections = {
  blog: blogCollection,
};
