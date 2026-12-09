import { test, expect } from "@playwright/test";
import {
  captureEvidence,
  horizontalOverflow,
  scrollToSelector,
  setProgramCount,
  settleMotion,
} from "./helpers";

test.describe("programs 1–3", () => {
  test.beforeEach(async ({ page }, testInfo) => {
    process.env.PLAYWRIGHT_PROJECT_NAME = testInfo.project.name;
    await page.goto("/");
    await settleMotion(page, 600);
    await scrollToSelector(page, "#programs");
  });

  for (const count of [1, 2, 3] as const) {
    test(`renders ${count} program module(s) with CTAs and disclosures`, async ({
      page,
    }) => {
      await setProgramCount(page, count);
      await scrollToSelector(page, "#programs");

      const modules = page.locator("#programs article[data-program-id]");
      await expect(modules).toHaveCount(count);

      await expect(
        page.locator("#programs").getByRole("link", { name: /Book your free trial/i }),
      ).toHaveCount(count);

      // Full-season schedule expand on first program
      const first = modules.first();
      await first.getByRole("button", { name: /Full-season schedule/i }).click();
      await expect(first.getByText(/Regular sessions/i)).toBeVisible();

      // Program details expand
      await first.getByRole("button", { name: /Program details/i }).click();
      await expect(first.getByText(/How to begin/i)).toBeVisible();
      await expect(first.getByText(/How we train/i)).toBeVisible();

      const overflow = await horizontalOverflow(page);
      await captureEvidence(page, `programs-${count}`);

      expect(overflow.overflowing, JSON.stringify(overflow)).toBe(false);
    });
  }

  test("FAQ count stays usable across 1 and 3 program configs", async ({ page }) => {
    await setProgramCount(page, 1);
    await scrollToSelector(page, "#faq");
    const faq1 = page.locator("#faq button[aria-expanded]");
    const count1 = await faq1.count();
    expect(count1).toBeGreaterThanOrEqual(8);

    await setProgramCount(page, 3);
    await scrollToSelector(page, "#faq");
    const count3 = await page.locator("#faq button[aria-expanded]").count();
    expect(count3).toBeGreaterThanOrEqual(count1);

    await page.locator("#faq button[aria-expanded]").first().click();
    await expect(page.locator("#faq [role='region']").first()).toBeVisible();
    await captureEvidence(page, "faq-open-3programs");
  });
});
