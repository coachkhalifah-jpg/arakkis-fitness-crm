import { test, expect } from "@playwright/test";
import {
  captureEvidence,
  horizontalOverflow,
  pinSpacerCount,
  scrollToSelector,
  settleMotion,
} from "./helpers";

test.describe("prefers-reduced-motion", () => {
  test.use({
    colorScheme: "light",
    reducedMotion: "reduce",
  });

  test("hero art and brand are visible without pin theatre", async ({ page }, testInfo) => {
    process.env.PLAYWRIGHT_PROJECT_NAME = `${testInfo.project.name}-rm`;
    await page.goto("/");
    await settleMotion(page, 700);

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    // Reduced-motion path clears clip — art container should not stay needle-clipped
    const clip = await page.locator(".hero-art").evaluate((el) => getComputedStyle(el).clipPath);
    expect(clip === "none" || clip.includes("0%") || clip === "auto").toBeTruthy();

    const spacers = await pinSpacerCount(page);
    // Hero/culture pins should not engage under reduced motion
    expect(spacers).toBe(0);

    await captureEvidence(page, "reduced-motion-hero");
  });

  test("culture stack content is readable without scrub", async ({ page }, testInfo) => {
    process.env.PLAYWRIGHT_PROJECT_NAME = `${testInfo.project.name}-rm`;
    await page.goto("/");
    await settleMotion(page, 500);
    await scrollToSelector(page, "#culture");

    const culture = page.locator("#culture");
    await expect(culture.getByText(/Our culture/i).first()).toBeVisible();

    // Stack lines should not remain translated out of view
    const hiddenLines = await culture.evaluate((root) => {
      const lines = Array.from(root.querySelectorAll<HTMLElement>("[data-culture-unit], .line"));
      return lines
        .map((el) => {
          const style = getComputedStyle(el);
          const transform = style.transform;
          const rect = el.getBoundingClientRect();
          return {
            text: el.textContent?.slice(0, 40) || "",
            transform,
            height: rect.height,
            opacity: style.opacity,
          };
        })
        .filter((row) => {
          if (!row.text.trim()) return false;
          // yPercent 110 via matrix roughly moves content down
          if (row.transform && row.transform !== "none" && /matrix/.test(row.transform)) {
            const parts = row.transform.match(/matrix\(([^)]+)\)/);
            if (parts) {
              const nums = parts[1].split(",").map((n) => Number(n.trim()));
              const ty = nums[5] ?? 0;
              return Math.abs(ty) > 40;
            }
          }
          return false;
        });
    });

    await captureEvidence(page, "reduced-motion-culture");
    expect(hiddenLines, JSON.stringify(hiddenLines, null, 2)).toEqual([]);
  });

  test("resilience remains statically visible", async ({ page }, testInfo) => {
    process.env.PLAYWRIGHT_PROJECT_NAME = `${testInfo.project.name}-rm`;
    await page.goto("/");
    await settleMotion(page, 500);
    await scrollToSelector(page, "#challenge");
    await expect(page.getByText(/Resilience/i).first()).toBeVisible();
    const overflow = await horizontalOverflow(page);
    await captureEvidence(page, "reduced-motion-challenge");
    expect(overflow.overflowing).toBe(false);
  });
});
