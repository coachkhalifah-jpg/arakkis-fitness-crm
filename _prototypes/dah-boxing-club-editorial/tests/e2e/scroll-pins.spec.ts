import { test, expect } from "@playwright/test";
import {
  captureEvidence,
  pinSpacerCount,
  scrollBy,
  scrollToSelector,
  settleMotion,
} from "./helpers";

test.describe("scroll pins", () => {
  test.beforeEach(async ({ page }, testInfo) => {
    process.env.PLAYWRIGHT_PROJECT_NAME = testInfo.project.name;
    await page.goto("/");
    await settleMotion(page, 900);
  });

  test("hero pin engages then releases into programs", async ({ page }) => {
    const before = await pinSpacerCount(page);
    expect(before).toBeGreaterThan(0);

    // Scrub through hero pin distance
    for (let i = 0; i < 8; i++) {
      await scrollBy(page, Math.round((page.viewportSize()?.height || 800) * 0.35));
    }

    await expect(page.locator("#programs")).toBeInViewport({ ratio: 0.05 });
    await captureEvidence(page, "after-hero-pin");
  });

  test("culture pin creates spacer and keeps section label readable", async ({ page }) => {
    await scrollToSelector(page, "#culture");
    // Nudge into pin start
    await scrollBy(page, 80);
    await settleMotion(page, 600);

    const culture = page.locator("#culture");
    await expect(culture).toBeVisible();
    await expect(culture.getByText(/Our culture/i).first()).toBeVisible();

    const spacers = await pinSpacerCount(page);
    expect(spacers).toBeGreaterThan(0);
    await captureEvidence(page, "culture-pin");
  });

  test("challenge resilience culmination pin is present", async ({ page }) => {
    await scrollToSelector(page, "#challenge");
    for (let i = 0; i < 10; i++) {
      await scrollBy(page, Math.round((page.viewportSize()?.height || 800) * 0.25));
    }

    await expect(page.getByText(/Resilience/i).first()).toBeAttached();
    await captureEvidence(page, "challenge-resilience");
  });

  test("forward then reverse scroll does not throw", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));

    const step = Math.round((page.viewportSize()?.height || 800) * 0.4);
    for (let i = 0; i < 20; i++) await scrollBy(page, step);
    for (let i = 0; i < 20; i++) await scrollBy(page, -step);

    await settleMotion(page, 500);
    await captureEvidence(page, "reverse-scroll-end");
    expect(errors, errors.join(" | ")).toEqual([]);
  });

  test("expanding program details then scrolling culture stays stable", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));

    await scrollToSelector(page, "#programs");
    await page.getByRole("button", { name: /Program details/i }).first().click();
    await expect(page.getByText(/How to begin/i).first()).toBeVisible();
    await settleMotion(page, 700);

    await scrollToSelector(page, "#culture");
    await scrollBy(page, 120);
    await settleMotion(page, 700);

    await expect(page.locator("#culture")).toBeVisible();
    await captureEvidence(page, "details-then-culture");
    expect(errors, errors.join(" | ")).toEqual([]);
  });
});
