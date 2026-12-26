# AOS Usage

**132 states / 1,848 SVGs**, across seven layouts and both themes. [Open light Usage](../global-mockups/index.html#macos/usage/light) · [Open charcoal Usage](../global-mockups/index.html#macos/usage/dark).

The user approved the first macOS Usage sample on 28 November 2026. The suite extends that single scrolling page to seven layouts and light/approved charcoal themes, with linked allowance history, credit consent, purchases, spending caps, auto-reload and recovery states. Settings, General and Account & security include Usage & credits entry points.

Values, payment methods and billing capabilities remain illustrative; visual approval does not establish pricing, quota or payment policy. SVGs do not perform live purchases, settings changes or provider operations. Complete current offer terms and tax treatment are required before a real checkout can be implemented. Each outcome is a finite review snapshot, not a persistence engine.

Credit use, credit purchases and automatic reload payments are separate permissions. The monthly usage cap limits consumption, not credit purchases or provider bills. The reload example additionally has its own monthly payment budget and stops when credit use is off, the usage cap is reached, or the reload budget is exhausted. No consent is preselected. Pending or interrupted payments do not permit a direct duplicate retry.

The approved macOS/light layout is retained. Compact variants reflow text and meters into the same single scrolling page; the side menu preserves AOS navigation without bottom application menus. All user-account/provider billing remains separate. Satoshi and the original logo vectors are embedded. No raster exports.

Build: `node admin/usage-mockups/build.cjs`, then `node admin/global-mockups/gallery.cjs`.

Verification passes: 11,096 links, 6,504 controls, scoped graph reachability, 871 semantic checks and in-memory decoding of all 1,848 SVGs. See `link-verification.json`, `ux-verification.json`, `render-verification.json` and `layout-verification.json`. No raster companions are written. The main weekly example uses the reset-aligned 24–30 November period; the original first sample remains unchanged.
