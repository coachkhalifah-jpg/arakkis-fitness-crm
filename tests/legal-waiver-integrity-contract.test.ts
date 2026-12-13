import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  legalDocumentBySlug,
  legalDocumentPresentedText,
} from "@/lib/legal/documents";
import {
  EOKE_PARTICIPATION_WAIVER_EFFECTIVE_AT,
  EOKE_PARTICIPATION_WAIVER_EFFECTIVE_DATE_LABEL,
  EOKE_PARTICIPATION_WAIVER_EXACT_TEXT,
  EOKE_PARTICIPATION_WAIVER_VERSION_ID,
  EOKE_PARTICIPATION_WAIVER_VERSION_LABEL,
} from "@/lib/legal/eoke-participation-waiver";

const MIGRATION_0064 = resolve(
  process.cwd(),
  "supabase/migrations/0064_pilot_single_waiver_legal_package.sql",
);

describe("Liability waiver presentation ↔ acceptance integrity", () => {
  it("publishes the acceptance-recorded exact_text for the current required waiver", () => {
    const document = legalDocumentBySlug("liability-waiver");
    expect(document).not.toBeNull();
    expect(document?.type).toBe("EOKE_PARTICIPATION_WAIVER");
    expect(document?.versionId).toBe(EOKE_PARTICIPATION_WAIVER_VERSION_ID);
    expect(document?.version).toBe(EOKE_PARTICIPATION_WAIVER_VERSION_LABEL);
    expect(document?.effectiveDate).toBe(EOKE_PARTICIPATION_WAIVER_EFFECTIVE_DATE_LABEL);
    expect(document?.required).toBe("EVERY_BOOKING");
    expect(document?.bodyText).toBe(EOKE_PARTICIPATION_WAIVER_EXACT_TEXT);
    expect(legalDocumentPresentedText(document!)).toBe(EOKE_PARTICIPATION_WAIVER_EXACT_TEXT);
  });

  it("keeps the published body identical to migration 0064 exact_text", () => {
    const sql = readFileSync(MIGRATION_0064, "utf8");
    expect(sql).toContain(EOKE_PARTICIPATION_WAIVER_VERSION_ID);
    expect(sql).toContain(EOKE_PARTICIPATION_WAIVER_EFFECTIVE_AT);
    expect(sql).toContain(EOKE_PARTICIPATION_WAIVER_EXACT_TEXT);
  });

  it("does not mark Cancellation as EVERY_BOOKING under the pilot single-waiver package", () => {
    const cancellation = legalDocumentBySlug("cancellation");
    expect(cancellation?.required).toBe("INFORMATIONAL");
  });
});
