import { z } from "astro/zod";

export const newsSchema = z.object({
  title: z.string(),
  description: z.string(),
  excerpt: z.string(),

  language: z.enum(["en", "km"]),
  translationKey: z.string(),

  category: z.string(),
  tags: z.array(z.string()).default([]),

  publishedAt: z.date(),
  // Normalize optional dates submitted by Decap CMS.
  eventDate: z.preprocess((value) => {
    if (typeof value !== "string") {
      return value;
    }

    const normalized = value.trim();

    if (normalized === "") {
      return undefined;
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(normalized)) {
      return value;
    }

    const parsed = new Date(
      `${normalized}T00:00:00.000Z`
    );

    if (
      Number.isNaN(parsed.getTime()) ||
      parsed.toISOString().slice(0, 10) !== normalized
    ) {
      return value;
    }

    return parsed;
  }, z.date().optional()),

  sourceName: z.string(),
  sourceUrl: z.url(),

  heroImage: z.string().optional(),

  draft: z.boolean().default(true),
  featured: z.boolean().default(false),

  seo: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
  }).optional(),
});