import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const httpsUrl = z
  .string()
  .url()
  .refine((value) => value.startsWith("https://"), {
    message:
      "External URLs must use HTTPS unless a documented exception exists.",
  });

const resources = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/resources" }),
  schema: z
    .object({
      title: z.string().min(3),
      slug: z.string().min(3),
      organization: z.string().min(2),
      summary: z.string().min(20).max(280),
      description: z.string().optional(),
      officialUrl: httpsUrl,
      phone: z.string().optional(),
      email: z.string().email().optional(),
      topics: z.array(z.string()).min(1),
      audiences: z.array(z.string()).min(1),
      resourceTypes: z.array(z.string()).min(1),
      geography: z.object({
        scope: z.enum([
          "national",
          "state",
          "regional",
          "local",
          "international",
        ]),
        states: z.array(z.string()).optional(),
        regions: z.array(z.string()).optional(),
      }),
      delivery: z
        .array(z.enum(["online", "phone", "in-person", "hybrid"]))
        .min(1),
      cost: z.enum(["free", "paid", "sliding-scale", "varies", "unknown"]),
      languages: z.array(z.string()).optional(),
      accessibilityNotes: z.string().optional(),
      eligibilityNotes: z.string().optional(),
      featured: z.boolean().default(false),
      status: z.enum(["draft", "published", "archived"]),
      lastReviewed: z.coerce.date(),
      nextReviewDue: z.coerce.date(),
      sourceNotes: z.string().optional(),
    })
    .superRefine((resource, context) => {
      if (resource.status === "published") {
        if (!resource.officialUrl) {
          context.addIssue({
            code: "custom",
            message: "Published resources require a valid official URL.",
            path: ["officialUrl"],
          });
        }
        if (!resource.lastReviewed) {
          context.addIssue({
            code: "custom",
            message: "Published resources require lastReviewed.",
            path: ["lastReviewed"],
          });
        }
        if (!resource.nextReviewDue) {
          context.addIssue({
            code: "custom",
            message: "Published resources require nextReviewDue.",
            path: ["nextReviewDue"],
          });
        }
      }
    }),
});

const guides = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/guides" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    topic: z.string(),
    audience: z.string(),
    publishedDate: z.coerce.date(),
    updatedDate: z.coerce.date(),
    medicalReviewDate: z.coerce.date().optional(),
    reviewer: z.string(),
    status: z.enum(["draft", "published", "archived"]),
    readingTime: z.string(),
    sources: z.array(
      z.object({
        label: z.string(),
        url: httpsUrl,
      }),
    ),
    emergencyRelevance: z.boolean().default(false),
    printFriendly: z.boolean().default(true),
  }),
});

const stories = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/stories" }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    displayName: z.string(),
    anonymous: z.boolean(),
    role: z.enum(["survivor", "caregiver", "family", "professional"]),
    summary: z.string(),
    publicationDate: z.coerce.date(),
    contentWarnings: z.array(z.string()).default([]),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    consentRecordId: z.string(),
    publicationStatus: z.enum(["draft", "review", "published", "archived"]),
    featured: z.boolean().default(false),
  }),
});

const updates = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/updates" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(true),
    featuredImage: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

export const collections = {
  resources,
  guides,
  stories,
  updates,
};
