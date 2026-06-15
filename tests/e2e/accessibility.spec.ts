import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const paths = [
  "/",
  "/learn",
  "/learn/warning-signs",
  "/recovery",
  "/caregivers",
  "/resources",
  "/resources/american-stroke-association-warning-signs",
  "/contact",
  "/privacy",
  "/404",
];

for (const path of paths) {
  test(`no serious or critical axe violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    const severe = results.violations.filter((violation) =>
      ["serious", "critical"].includes(violation.impact || ""),
    );
    expect(severe).toEqual([]);
  });
}
