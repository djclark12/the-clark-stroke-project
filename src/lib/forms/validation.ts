import {
  consentVersion,
  contactTopics,
  volunteerInterestOptions,
} from "@/config/site";
import { z } from "zod";

const requiredConsent = z.literal("yes", {
  message: "Consent is required.",
});

const email = z
  .string()
  .trim()
  .email()
  .max(254)
  .transform((value) => value.toLowerCase());

const optionalEmail = z
  .string()
  .trim()
  .max(254)
  .optional()
  .transform((value) => (value ? value.toLowerCase() : undefined))
  .pipe(z.string().email().optional());

const honeypot = z.string().optional();

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email,
  topic: z.enum(contactTopics),
  message: z.string().trim().min(5).max(2400),
  consent: requiredConsent,
  company: honeypot,
});

export const newsletterSchema = z.object({
  email,
  consent: requiredConsent,
  company: honeypot,
});

export const volunteerSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email,
  location: z.string().trim().max(120).optional(),
  interestAreas: z
    .array(z.enum(volunteerInterestOptions))
    .min(1, "Choose at least one interest area."),
  availability: z.string().trim().max(180).optional(),
  message: z.string().trim().max(1600).optional(),
  consent: requiredConsent,
  company: honeypot,
});

export const resourceSuggestionSchema = z.object({
  submitterName: z.string().trim().max(120).optional(),
  submitterEmail: optionalEmail,
  organizationName: z.string().trim().min(2).max(180),
  resourceUrl: z.string().trim().url().max(500),
  resourceScope: z.enum([
    "national",
    "state",
    "regional",
    "local",
    "international",
  ]),
  reason: z.string().trim().min(10).max(1200),
  relationshipDisclosure: z.string().trim().max(800).optional(),
  consent: requiredConsent,
  company: honeypot,
});

export const brokenLinkSchema = z.object({
  resourceSlug: z.string().trim().min(1).max(160),
  reportType: z.enum([
    "broken-link",
    "outdated-information",
    "accessibility",
    "other",
  ]),
  notes: z.string().trim().max(1000).optional(),
  reporterEmail: optionalEmail,
  company: honeypot,
});

export function formDataToObject(formData: FormData) {
  const output: Record<string, FormDataEntryValue | FormDataEntryValue[]> = {};
  for (const [key, value] of formData.entries()) {
    if (key in output) {
      const current = output[key];
      if (current === undefined) {
        output[key] = value;
      } else {
        output[key] = Array.isArray(current)
          ? [...current, value]
          : [current, value];
      }
    } else {
      output[key] = value;
    }
  }
  if (!Array.isArray(output.interestAreas)) {
    output.interestAreas = output.interestAreas ? [output.interestAreas] : [];
  }
  return output;
}

export function isSpamHoneypot(value?: string) {
  return Boolean(value && value.trim().length > 0);
}

export { consentVersion };
