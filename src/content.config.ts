import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const services = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/services" }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    metaTitle: z.string(),
    metaDescription: z.string(),
    heroHeading: z.string(),
    heroSubheading: z.string(),
    shortDescription: z.string(),
    longDescription: z.string(),
    benefits: z.array(z.string()),
    process: z.array(
      z.object({
        step: z.number(),
        title: z.string(),
        description: z.string(),
      }),
    ),
    faqs: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      }),
    ),
    featuredImage: z.string(),
    featuredImageAlt: z.string(),
    relatedServices: z.array(z.string()).optional(),
  }),
});

const locations = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/locations" }),
  schema: z.object({
    city: z.string(),
    state: z.string(),
    slug: z.string(),
    metaTitle: z.string(),
    metaDescription: z.string(),
    heroHeading: z.string(),
    intro: z.string(),
    servicesOffered: z.array(z.string()),
    coverageAreas: z.array(z.string()).optional(),
    localTestimonials: z
      .array(
        z.object({
          name: z.string(),
          quote: z.string(),
          service: z.string().optional(),
        }),
      )
      .optional(),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        }),
      )
      .optional(),
    featuredImage: z.string(),
    featuredImageAlt: z.string(),
  }),
});

export const collections = { services, locations };
