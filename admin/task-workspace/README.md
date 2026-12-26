# Sigmar AOS · Tasks, recurring history and Calendar

**362 review states / 5,068 SVGs**, including exact-date calendar destinations, across seven layouts and both themes. Current researched revision. Open the **Tasks & Calendar** group in [the global gallery](../global-mockups/index.html#macos/work-calendar-week/light). The former `Recurring tasks` group is retained as the earlier iteration, not the current design.

The user explicitly requested reviewing the whole module without stopping for another first-screen preview. This delivery follows that instruction.

## Review entry points

- [Calendar · macOS light](macos/light/work-calendar-week.svg) and [charcoal](macos/dark/work-calendar-week.svg)
- [Month calendar](macos/light/work-calendar-month.svg), [day](macos/light/work-calendar-day.svg), [agenda](macos/light/work-calendar-agenda.svg)
- [Recurring history](macos/light/work-history.svg), [dated result](macos/light/work-record-cash-2026-11-18.svg), [schedule changes](macos/light/work-series-changes.svg)
- [Personal Task Details](macos/light/personal-detail.svg), [repeat editor](macos/light/personal-repeat-weekly.svg), [Today](macos/light/personal-due.svg), [preferences](macos/light/personal-settings-on.svg)
- [Phone week agenda](ios/light/work-calendar-week.svg), [phone repeat sheet](ios/dark/personal-repeat-weekly.svg)

## What changed

Calendar has real hourly Day/Week grids, a six-week Month grid, grouped Agenda, visible calendar permissions, account scope, date navigation, all-day spans, date-only task deadlines, overnight items, overlapping meetings, unscheduled work, overdue work, and a scheduling-conflict review. Phones reflow the week into an agenda. Time blocks and deadlines remain distinct. Event attendance is separate from task completion. Private events show Busy without leaking names, projects, guests or notes.

Recurring history has scoped filters, full dated records, completed/late/skipped/overdue outcomes, recorded deadlines, actors, reasons, steps and schedule versions. Its past snapshots remain unchanged after future schedule edits. Export has scope review, preparing/ready states, a native save-dialog mockup and acknowledgement.

The seven personal families include card treatments, persistent suggestions, the inline once-only question, frequency/time/zone and ordered-step editors, monthly rent and last-day invoices, invalid/saving/retry states, stop/restart, one dated member task and the AI preference. The November 2026 example correctly advances from Monday 30 November to Monday **7 December**; the supplied brief's 8 December example does not match this year.

Pending, confirmed failure, unknown result, empty, filtered-empty, loading, stale and permission-limited screens use different consequences and recovery actions. No generic “Review before continuing” copy is used.

## Design and implementation boundaries

These are editable SVGs with embedded Satoshi and unchanged vector logos, in the global cool-neutral light and warm charcoal/toned-ivory themes, across macOS, desktop/narrow web, iPhone/iPad and Android phone/tablet. They are static navigable review states, not a calendar engine. No schedule, reminder, call, guest notification, task or export is executed. Data, permissions and records are illustrative. Native save dialogs and drag/resize affordances describe intended behavior.

`model.cjs` is a pure fixture/view-model contract, not a production backend. `personalAtDue` explicitly composes an example in which yesterday's task was already completed; scheduling itself never completes it. Runtime authorisation, persistence, event invitation delivery and an authoritative recurring history API still need implementation. Do not claim Flutter already supplies those contracts.

[Research and existing Flutter audit](../task-calendar-enterprise-review/DESIGN_REVIEW.md) records primary Apple, Microsoft, Todoist and Asana sources and the design decisions. Existing Flutter already had Day/Week/Month layout, but its sample event model did not supply recurrence history or permissions.

## Rebuild and verification

Run `node admin/task-workspace/build.cjs`, then `node admin/global-mockups/gallery.cjs`. The global build includes this module after the earlier recurring set so current entry links stay current.

Run `node admin/task-workspace/verify.cjs` for domain invariants, exact link destinations and text bounds across all output layouts/themes. `render-check.cjs` rasterises internally in memory without exporting or showing previews. Verification files record results; a successful renderer pass is not a substitute for production usability testing.
