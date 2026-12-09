import { expect, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

export const EVIDENCE_DIR = path.resolve(
  process.cwd(),
  "qa/evidence",
  process.env.PLAYWRIGHT_PROJECT_NAME || "shared",
);

export async function ensureEvidenceDir() {
  await fs.promises.mkdir(EVIDENCE_DIR, { recursive: true });
}

export async function captureEvidence(page: Page, name: string) {
  await ensureEvidenceDir();
  const file = path.join(EVIDENCE_DIR, `${name}.png`);
  await page.screenshot({ path: file, fullPage: false });
  return file;
}

/** Stable wait after navigation / layout mutation for GSAP + fonts. */
export async function settleMotion(page: Page, ms = 500) {
  await page.waitForTimeout(ms);
  await page.evaluate(async () => {
    const win = window as unknown as {
      ScrollTrigger?: { refresh: () => void };
      gsap?: { ScrollTrigger?: { refresh: () => void } };
    };
    win.ScrollTrigger?.refresh?.();
    win.gsap?.ScrollTrigger?.refresh?.();
    if (document.fonts?.ready) {
      try {
        await document.fonts.ready;
      } catch {
        /* ignore */
      }
    }
  });
}

export async function setProgramCount(page: Page, count: 1 | 2 | 3) {
  const chrome = page.locator("[data-prototype-chrome]");
  await expect(chrome).toBeVisible();
  await chrome.getByRole("button", { name: String(count), exact: true }).click();
  await settleMotion(page, 700);
}

export async function scrollBy(page: Page, deltaY: number) {
  await page.evaluate((dy) => {
    window.scrollBy(0, dy);
  }, deltaY);
  await settleMotion(page, 350);
}

export async function scrollToSelector(page: Page, selector: string) {
  await page.locator(selector).scrollIntoViewIfNeeded();
  await settleMotion(page, 500);
}

export async function getScrollY(page: Page) {
  return page.evaluate(() => window.scrollY || window.pageYOffset);
}

export async function pinSpacerCount(page: Page) {
  return page.locator(".pin-spacer").count();
}

export async function horizontalOverflow(page: Page) {
  return page.evaluate(() => {
    const doc = document.documentElement;
    return {
      scrollWidth: doc.scrollWidth,
      clientWidth: doc.clientWidth,
      overflowing: doc.scrollWidth > doc.clientWidth + 1,
    };
  });
}

export async function collectConsoleErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  return errors;
}
