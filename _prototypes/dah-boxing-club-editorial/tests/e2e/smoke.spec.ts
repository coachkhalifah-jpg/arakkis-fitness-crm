import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {
  captureEvidence,
  collectConsoleErrors,
  horizontalOverflow,
  settleMotion,
} from "./helpers";

test.describe("editorial smoke", () => {
  test("loads hero brand and primary sections without page errors", async ({
    page,
  }, testInfo) => {
    process.env.PLAYWRIGHT_PROJECT_NAME = testInfo.project.name;
    const errors = await collectConsoleErrors(page);

    await page.goto("/");
    await settleMotion(page, 800);

    await expect(page.getByRole("heading", { level: 1 })).toContainText(/DAH/i);
    await expect(page.locator("#programs")).toBeVisible();
    await expect(page.locator("#culture")).toBeAttached();
    await expect(page.locator("#challenge")).toBeAttached();
    await expect(page.locator("#faq")).toBeAttached();

    const overflow = await horizontalOverflow(page);
    await captureEvidence(page, "smoke-hero");

    expect(errors, `page errors: ${errors.join(" | ")}`).toEqual([]);
    expect(overflow.overflowing, `horizontal overflow ${JSON.stringify(overflow)}`).toBe(
      false,
    );
  });

  test("axe critical/serious on initial viewport", async ({ page }, testInfo) => {
    process.env.PLAYWRIGHT_PROJECT_NAME = testInfo.project.name;
    await page.goto("/");
    await settleMotion(page, 800);

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();

    const serious = results.violations.filter((v) =>
      ["critical", "serious"].includes(v.impact || ""),
    );

    // Persist structured axe output for the defect register (executed evidence).
    const fs = await import("node:fs/promises");
    const path = await import("node:path");
    const outDir = path.resolve(process.cwd(), "qa/evidence", testInfo.project.name);
    await fs.mkdir(outDir, { recursive: true });
    await fs.writeFile(
      path.join(outDir, "axe-initial.json"),
      JSON.stringify(
        {
          url: page.url(),
          project: testInfo.project.name,
          serious: serious.map((v) => ({
            id: v.id,
            impact: v.impact,
            description: v.description,
            nodes: v.nodes.slice(0, 12).map((n) => ({
              target: n.target,
              html: n.html.slice(0, 240),
              failureSummary: n.failureSummary,
            })),
          })),
        },
        null,
        2,
      ),
    );

    if (serious.length) {
      await captureEvidence(page, "axe-initial-fail");
      await page.screenshot({
        path: path.join(outDir, "DEF-A11Y-001-color-contrast.png"),
        fullPage: true,
      });
    }

    // Soft-fail documentation: keep as failing assertion so CI surfaces the known P1.
    expect(
      serious.map((v) => `${v.id}:${v.impact}:${v.nodes.length}`),
      JSON.stringify(serious, null, 2),
    ).toEqual([]);
  });
});
