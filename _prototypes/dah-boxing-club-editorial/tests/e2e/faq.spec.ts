import { test, expect } from "@playwright/test";
import { captureEvidence, scrollToSelector, settleMotion } from "./helpers";

test.describe("FAQ accordion", () => {
  test.beforeEach(async ({ page }, testInfo) => {
    process.env.PLAYWRIGHT_PROJECT_NAME = testInfo.project.name;
    await page.goto("/");
    await settleMotion(page, 600);
    await scrollToSelector(page, "#faq");
  });

  test("opens and closes a question; only one panel open at a time", async ({ page }) => {
    const buttons = page.locator("#faq button[aria-expanded]");
    await expect(buttons.first()).toBeVisible();

    await buttons.nth(0).click();
    await expect(buttons.nth(0)).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#faq [role='region']:not([hidden])")).toHaveCount(1);

    await buttons.nth(1).click();
    await expect(buttons.nth(1)).toHaveAttribute("aria-expanded", "true");
    await expect(buttons.nth(0)).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("#faq [role='region']:not([hidden])")).toHaveCount(1);

    await captureEvidence(page, "faq-single-open");
  });

  test("keyboard activates accordion buttons", async ({ page }) => {
    const first = page.locator("#faq button[aria-expanded]").first();
    await first.focus();
    await page.keyboard.press("Enter");
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Space");
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await captureEvidence(page, "faq-keyboard");
  });
});
