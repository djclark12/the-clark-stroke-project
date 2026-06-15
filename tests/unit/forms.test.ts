import {
  contactSchema,
  formDataToObject,
  newsletterSchema,
} from "@/lib/forms/validation";
import { describe, expect, it } from "vitest";

describe("form validation", () => {
  it("normalizes newsletter email", () => {
    const parsed = newsletterSchema.parse({
      email: " PERSON@EXAMPLE.COM ",
      consent: "yes",
      company: "",
    });
    expect(parsed.email).toBe("person@example.com");
  });

  it("rejects medical-help topic by schema", () => {
    const parsed = contactSchema.safeParse({
      name: "Person",
      email: "person@example.com",
      topic: "Medical help",
      message: "Can you diagnose these symptoms?",
      consent: "yes",
      company: "",
    });
    expect(parsed.success).toBe(false);
  });

  it("collects repeated form values into arrays", () => {
    const data = new FormData();
    data.append("interestAreas", "Translation");
    data.append("interestAreas", "Accessibility review");
    const object = formDataToObject(data);
    expect(object.interestAreas).toEqual([
      "Translation",
      "Accessibility review",
    ]);
  });
});
