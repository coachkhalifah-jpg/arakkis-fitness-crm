# DAH content pack export

Frozen website content for the Google Sheets Website Content & Publishing Register.

| Artifact | Purpose |
|----------|---------|
| `DAH_CONTENT_PACK.json` | Structured content + field catalog (approved copy, not rewritten) |
| `sources/` | Exact TypeScript / HTML snapshots from the freeze |
| `DAH_BOXING_CLUB_FROZEN.zip` | Portable application archive (no `node_modules` / secrets) |

## Version alignment

| Ref | Commit | Notes |
|-----|--------|-------|
| Content pack export | `1b6f8c7` | Sources + JSON created |
| Prettier CI fix | `b254ca7` | JSON formatting only |
| Visual DoR tip (default) | `6d0b7e0` | Post–PR #102 soft-launch visual PASS |
| Soft-launch SPA / honesty CTAs | PR #100 | Deployment agent — not in this zip alone |

Authoritative publishing docs: [`../docs/DESIGN_SYSTEM.md`](../docs/DESIGN_SYSTEM.md), [`../docs/CLUB_TEMPLATE_GUIDE.md`](../docs/CLUB_TEMPLATE_GUIDE.md), [`../docs/PUBLISHING_RECONCILIATION.md`](../docs/PUBLISHING_RECONCILIATION.md).

Do not rewrite approved copy. Hosting/DNS: deployment agent docs only.
