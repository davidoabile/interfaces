# Recurring tasks — approved AOS direction

The first Task Details proposal was approved. The suite covers M1–M7 in light and warm charcoal, on all seven established layouts. Every file is an editable SVG; no live task, call, reminder or preference operation occurs.

The original Call Mum Overview composition is retained for macOS. Desktop schedule editing uses a side panel over Task Details; compact layouts use a bottom sheet. Underlying controls are inert during review. Nothing starts until the final Make recurring or Save action is confirmed. Suggested steps remain distinct from current subtasks.

M1 compares three alternative card states, not three simultaneous records. Its shared card appears in My Tasks, Today and the calendar view. M2 covers eligible, declined, recurring and stopped panels. M3 is an inline post-save card, never a dialog; Not now closes it and keeps the chip, without another question. M4 covers weekly, monthly first-day rent, last-day invoices, daily/yearly choices, editable steps, ordering, removal, invalid/empty steps and saving. M5 includes edit and destructive stop confirmation. M6 distinguishes a recurring definition from its day's member to-do. M7 is a Settings/AI preference; off hides the question and never permits silent recurrence.

All seven families have empty, loading and contextual error/retry screens. Settings remains available when no tasks exist. Save and completion outcomes are finite illustrative review fixtures, not a working scheduling or text-input engine. The field pickers demonstrate example values; they do not simulate arbitrary combinations of edits. Read the current draft before the final confirmation. A rejected save preserves the last accepted task; an unknown result offers checking before another submission.

Date correction: the brief's “Monday 8 December” matches 2025. These examples use 2026, so M6 says **Next: Monday 7 December** after the 30 November occurrence. The stopped example remains 3 December. Times are labelled with the member's selected zone. The 31st-day example explicitly skips months without that day; choosing Last day avoids that gap. This is proposed behaviour for implementation to honour, not evidence of a running scheduler.

Member text does not expose the brief's prohibited internal terms. The existing AOS logo, Satoshi and global semantic feedback are retained. Existing Task Details tab/action surfaces are covered with scoped mockups; no other account access is granted.

Build: `node admin/recurring-tasks/build.cjs`, then `node admin/global-mockups/gallery.cjs`. Checks and source coverage are stored beside this file.

Current suite: **1,102 review states / 15,428 SVGs**, seven layouts and both themes. All seven requested families are reachable from My Tasks and its family shortcuts. [Open the seven-screen set](../global-mockups/index.html#macos/recurring-tasks/light) · [Charcoal schedule editor](../global-mockups/index.html#macos/recurring-create-call-weekly/dark).

Checks pass: **163,104 links**, **125,720 interactive controls**, full scoped reachability and **11,994 semantic checks**. Structural checks cover every SVG; the render report covers every macOS/light scene and representative M1–M7 screens across all fourteen layout/theme combinations, in memory without raster exports. See `source-coverage.json`, `link-verification.json`, `ux-verification.json`, `layout-verification.json` and `render-verification.json`.

Render results: 1,622 initial scene/layout samples and 64 final revised samples decoded without errors. No raster files were written.
