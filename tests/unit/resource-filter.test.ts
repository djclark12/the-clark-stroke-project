import {
  filterResources,
  parseResourceQuery,
  reviewStatus,
  sortResources,
  type ResourceLike,
} from "@/lib/resources/filter";
import { describe, expect, it } from "vitest";

const resources: ResourceLike[] = [
  {
    title: "Aphasia Help",
    slug: "aphasia-help",
    summary: "Communication support",
    topics: ["Aphasia and communication"],
    audiences: ["Caregivers"],
    resourceTypes: ["Education"],
    geography: { scope: "national" },
    delivery: ["online"],
    cost: "free",
    languages: ["English"],
    featured: false,
    status: "published",
    lastReviewed: new Date("2026-06-01"),
    nextReviewDue: new Date("2026-12-01"),
  },
  {
    title: "Transportation Directory",
    slug: "transportation-directory",
    summary: "Local ride support",
    topics: ["Transportation"],
    audiences: ["Stroke survivors"],
    resourceTypes: ["Directory"],
    geography: { scope: "local" },
    delivery: ["phone"],
    cost: "varies",
    languages: ["English", "Spanish"],
    featured: true,
    status: "published",
    lastReviewed: new Date("2026-06-15"),
    nextReviewDue: new Date("2026-12-15"),
  },
];

describe("resource filtering", () => {
  it("filters by topic, audience, and language", () => {
    const result = filterResources(resources, {
      topic: ["Transportation"],
      audience: ["Stroke survivors"],
      language: "Spanish",
    });
    expect(result).toHaveLength(1);
    expect(result[0]?.title).toBe("Transportation Directory");
  });

  it("sorts featured resources first by relevance", () => {
    expect(sortResources(resources)[0]?.title).toBe("Transportation Directory");
  });

  it("parses URL parameters", () => {
    const query = parseResourceQuery(
      new URLSearchParams("q=ride&topic=Transportation&sort=reviewed"),
    );
    expect(query.q).toBe("ride");
    expect(query.topic).toEqual(["Transportation"]);
    expect(query.sort).toBe("reviewed");
  });

  it("detects overdue reviews", () => {
    expect(reviewStatus(resources[0]!, new Date("2027-01-01"))).toBe(
      "Review overdue",
    );
  });
});
