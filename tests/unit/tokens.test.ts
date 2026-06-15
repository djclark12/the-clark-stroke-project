import { generateToken, hashToken } from "@/lib/forms/tokens";
import { describe, expect, it } from "vitest";

describe("tokens", () => {
  it("generates different tokens", () => {
    expect(generateToken()).not.toBe(generateToken());
  });

  it("hashes tokens deterministically with a secret", async () => {
    await expect(hashToken("token", "secret")).resolves.toBe(
      await hashToken("token", "secret"),
    );
    await expect(hashToken("token", "secret")).resolves.not.toBe(
      await hashToken("token", "other-secret"),
    );
  });
});
