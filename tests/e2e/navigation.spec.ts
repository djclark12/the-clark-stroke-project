import { expect, test } from "@playwright/test";

test("desktop navigation and resource filtering work", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Find Resources" }).first().click();
  await expect(page).toHaveURL(/\/resources/);
  await page.getByLabel("Search resources").fill("aphasia");
  await expect(page.locator("[data-result-count]")).toContainText("1 resource");
  await expect(
    page.getByRole("link", { name: /Aphasia resources/ }),
  ).toBeVisible();
});

test("mobile navigation opens and closes with keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("banner").getByRole("button", { name: "Menu" }).click();
  await expect(
    page.getByRole("dialog", { name: "Site navigation" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("dialog", { name: "Site navigation" }),
  ).toBeHidden();
});

test("contact form shows validation feedback", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("textbox", { name: "Name" })).toBeFocused();
});
