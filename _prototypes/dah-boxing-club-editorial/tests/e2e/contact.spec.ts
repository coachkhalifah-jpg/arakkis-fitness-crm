import { test, expect } from "@playwright/test";
import { captureEvidence, settleMotion } from "./helpers";

test.describe("contact destinations", () => {
  test("footer must not publish placeholder example.com mailto", async ({
    page,
  }, testInfo) => {
    process.env.PLAYWRIGHT_PROJECT_NAME = testInfo.project.name;
    await page.goto("/");
    await settleMotion(page, 400);
    await page.locator("footer").scrollIntoViewIfNeeded();

    const hrefs = await page.locator("footer a").evaluateAll((anchors) =>
      anchors.map((a) => (a as HTMLAnchorElement).href),
    );

    await captureEvidence(page, "footer-contact");

    const placeholder = hrefs.filter((h) => /example\.com/i.test(h));
    expect(placeholder, `placeholder hrefs: ${placeholder.join(", ")}`).toEqual([]);
  });
});
