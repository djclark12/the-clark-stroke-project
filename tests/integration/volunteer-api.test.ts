import { POST } from "@/pages/api/volunteer";
import { describe, expect, it } from "vitest";

class FakeStatement {
  values: unknown[] = [];
  constructor(private db: FakeDb) {}
  bind(...values: unknown[]) {
    this.values = values;
    return this;
  }
  async run() {
    this.db.rows.push(this.values);
    return { success: true, meta: { changes: 1 } };
  }
}

class FakeDb {
  rows: unknown[][] = [];
  prepare() {
    return new FakeStatement(this);
  }
}

describe("volunteer API", () => {
  it("inserts a valid volunteer interest into D1", async () => {
    const body = new URLSearchParams({
      name: "Test Person",
      email: "person@example.com",
      location: "National",
      interestAreas: "Translation",
      availability: "Monthly",
      message: "I can help review translated copy.",
      consent: "yes",
      company: "",
    });
    const request = new Request("https://example.com/api/volunteer", {
      method: "POST",
      headers: {
        "content-type": "application/x-www-form-urlencoded",
        origin: "https://example.com",
      },
      body,
    });
    const db = new FakeDb();
    const response = await POST({
      request,
      locals: { runtime: { env: { DB: db as unknown as D1Database } } },
    } as never);
    expect(response.status).toBe(200);
    expect(db.rows).toHaveLength(1);
  });

  it("rejects invalid origins", async () => {
    const request = new Request("https://example.com/api/volunteer", {
      method: "POST",
      headers: {
        "content-type": "application/x-www-form-urlencoded",
        origin: "https://attacker.example",
      },
      body: new URLSearchParams(),
    });
    const response = await POST({
      request,
      locals: {
        runtime: { env: { DB: new FakeDb() as unknown as D1Database } },
      },
    } as never);
    expect(response.status).toBe(403);
  });
});
