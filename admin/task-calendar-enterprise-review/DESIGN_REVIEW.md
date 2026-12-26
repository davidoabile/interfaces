# Task, recurring history and Calendar redesign

Reviewed 29 November 2026. This is a revision of the information architecture and interaction design, following the user's rejection of the earlier shallow Calendar/history coverage. The existing files are retained as an earlier iteration. Passing SVG link checks is not evidence of a complete product experience.

## What the audit found

1. The old Calendar mockup reduced the feature to a dated card. Flutter already supplies Day, Week and Month layouts, hour grids, date navigation, a month/year picker, event creation and owner labels. The mockup regressed the supplied experience.
2. There was no recurring-task register, workspace history, date-by-date record, or schedule-change history. An Activity card saying “Task saved” cannot answer what happened each time.
3. The old examples did not distinguish a future preview, a persisted dated to-do, a recurring definition and a calendar event. They need separate identifiers, statuses and actions.
4. Some static editor paths returned to a default fixture instead of carrying the edited schedule/steps. A build must preserve one draft across every picker, cancellation, validation failure and save acknowledgement.
5. The Calendar lacked collision handling, unscheduled work, all-day/date-only items, display-timezone control, meaningful owner/project filtering and read-only shared items.
6. Enterprise context was underspecified: workspace boundaries, permitted calendars, ownership, export scope, actor/time/reason in history and the effect of editing one date versus future dates were not designed.

Inspected sources: `sigmar-investment-app/lib/src/feature/tasks/presentation/task_calendar_page.dart`, `tasks_home_page.dart`, `task_details_page.dart`, and `domain/task_item.dart`; the prior `admin/recurring-tasks/render.cjs` and coverage inventory. Flutter Calendar is sample-backed; its `CalEvent` has a title, owner, local date/start hour/duration. It does not establish a recurring-history backend, timezone contract or enterprise permission model. Those are explicit proposed contracts below.

## Product research and decisions

These are behavioural references, not a request to copy another product's brand, pricing, permission model or data-loss behaviour.

| Official source | Observed pattern | AOS design decision |
| --- | --- | --- |
| [Apple Calendar: views and calendar visibility](https://support.apple.com/en-is/guide/calendar/icl28064/mac) | Select calendars and adjust the visible days/hours. | Real Day/Week/Month/Agenda views, date navigation, working-hours display and permission-scoped calendar filters. On compact devices use an agenda/day composition, not a squeezed seven-column desktop. |
| [Apple Calendar: events and direct manipulation](https://support.apple.com/en-ca/guide/calendar/icalwr13-events/27.0/mac/27) | Create time ranges, move events and adjust duration on the grid. | Empty-slot creation, drag/resize previews, keyboard scheduling alternatives and a clear review before committing a recurring or policy-governed change. |
| [Apple Calendar: timezones](https://support.apple.com/en-mide/guide/calendar/icl1035/mac) | Calendar display zone and an event's own zone are separate concepts. | Display-zone selection changes the rendered instants. Editing a recurring schedule's zone is a separate reviewed change. Date-only deadlines retain their civil date. |
| [Outlook: changing an event or recurring series](https://support.microsoft.com/en-us/outlook/calendar/change-an-appointment-meeting-or-event-in-outlook) | Choose a single instance, the series, or that date and following dates; editing authority depends on ownership. | Plain-language change scope: “This date” / “This and future dates”. Keep past evidence and unaffected dates unchanged. Show viewer/owner limitations, recheck existing project policy before a save. |
| [Todoist: calendar layout](https://www.todoist.com/help/todoist/features/use-the-calendar-layout-in-todoist-lPHRQTu0o) | Time blocking, undated work and visibility of future/completed recurring dates are calendar concerns. | A planning tray for overdue/unscheduled tasks, an explicit future-preview setting and visible historical outcomes. A projected date is not a completed or already-created task. |
| [Todoist: Reporting](https://www.todoist.com/help/todoist/features/view-reporting-in-todoist-oOra6D) | Date-based records support workspace, person and action filters; reporting entries are read-only. | First-class recurring history with date/status/owner/project filters, record inspection and permission-scoped export. Keep schedule edits in a separate change log. |
| [Asana: recurring dates](https://help.asana.com/s/article/scheduling-tasks-using-start-dates-due-dates-and-times?language=en_US) | Recurring creation can depend on completion; repeating parent and child tasks can multiply instances. | Retain the AOS brief's fixed weekly/monthly dates. Generate each required member to-do once. A completion-relative mode would require an explicit member choice, not an invisible change to weekday/time. |

## One connected workspace

AOS navigation stays **New conversation → Search conversations → Discover → Projects**, with workspace/account context. Within Tasks: **Today, My Tasks, Calendar, Recurring**.

- **Today:** dated member work, overdue attention and completed work; every generated to-do links to its recurring definition and specific date.
- **My Tasks:** search, owner/project/status filters and useful list/board views; date, deadline and planned work time are distinct.
- **Calendar:** Day, Week, Month and Agenda; previous/next, Today, jump-to-date, timezone, permitted sources, all-day lane, timed grid, overlapping items, overdue and unscheduled planning trays. Selecting an item opens an inspector without resetting date range or filters.
- **Recurring:** a register with name, project, owner, repeat rule, next date, last outcome and attention state. Each row opens Schedule, History and Changes. History is also available across the permitted workspace.

The right inspector carries **Overview / Schedule / History**. History lists dated records with scheduled time, due time, actual completion, actor, status and a reason where provided. “View full history” opens a filtered table; returning restores the exact calendar selection. “Show in calendar” explicitly changes the calendar date; simply inspecting an old history record does not jump the grid.

## Data and state contract for the build

- A **recurring definition** has a stable ID, workspace/project, owner, rule, schedule zone, effective version, lifecycle and applicable permissions.
- A **future preview** is computed for planning. It has no completion checkbox and must not be presented as a persisted member task. The sample selects the projected 2 December cash review.
- A **dated occurrence** has a stable key tied to the definition/version and scheduled instant. It can link to a member to-do. Creation, notification delivery and member completion are separate outcomes.
- A **calendar event** has start/end, source/owner and its own access rules. It is not completed with a task checkbox. External calendar connections, invitations and provider sync are not claimed by this sample.
- Keep planned start/end, a task deadline and actual completion separate. Moving a time block does not silently move its deadline. A move past a deadline produces a review warning.
- History is sourced from dated records, not reconstructed from the definition's current status. Skipped, cancelled, open/overdue, completed, completed late and not-created outcomes are distinct. Missing data is not evidence of failure or completion.
- Completion lateness uses the recorded due instant, not planned start. In this sample 18 November completed at 10:10 against a 9:30 deadline, so it is 40 minutes late. The summary's two completions include that late completion.
- Keep the submitted draft and its origin context while editing. Unknown results offer status checking before another submission. Occurrence keys must prevent duplicate creation or member to-dos.
- Existing workspace/project access and approval policy applies to reads, edits and export. No personal tasks appear in the business view. Availability-only information is shown only where granted; a private title must not be leaked.
- History export previews the active query, columns, date range and permissions. A read-only or retention-limited view explains its scope without promising permanent retention or compliance certification.

Navigation state: account/workspace, filters, view, anchor date, display zone, selected item, recurring definition/date, inspector tab and scroll position. Preserve it on every return. A full history page and individual record details are not generic links back to the unfiltered task root.

## Curated next-screen inventory

After approval of the first revised sample, extend these distinct product experiences, not a Cartesian multiplication of field-value screenshots:

1. Week calendar with selected recurring-history inspector (first sample).
2. Day, Month and Agenda views, including dense dates and overflow.
3. Calendar/source, owner/project, timezone and display filters.
4. Unscheduled and overdue planning trays; conflict review.
5. Task time-block and event creation/editing, with permissions and source boundaries.
6. Recurring register, full recurring history, dated record detail and schedule-change history.
7. Recurring schedule editor with next-date preview, start/end boundary, local zone and explicit short-month/DST treatment.
8. Single-date reschedule/skip and future-series changes, with effects and policy review.
9. Stop/restart and recovery for acknowledged failure or unknown result, keeping historical evidence.
10. Scoped export and appropriate empty, filtered-empty, loading, partial/stale, permission-limited and retry states.

The earlier M1–M7 requirements remain covered within this architecture: eligible chip, persistent suggestion after decline, once-only question, schedule review, edit/stop, one dated member to-do and the AI preference. The next batch should demonstrate realistic end-to-end journeys and measured responsive layouts before claiming completeness.

## Delivery instruction updated by the user

The user explicitly said not to stop for a preview: “there is no point showing me a preview ... faults are in the screens i haven't seen”. This overrides the earlier first-screen gate for this revision. Deliver and audit the complete revised task, recurring-history and Calendar module before handback. Use curated screen assemblies and meaningful journeys rather than multiplying superficial field screenshots. Light, charcoal and device adaptations are included in the complete delivery.
