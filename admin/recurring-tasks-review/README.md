# Recurring tasks — first macOS sample

[Open Task Details / Overview](01-task-details-macos-light-v1.svg).

This first proposal covers M2's “Can repeat” state. It retains the existing AOS frame and Flutter Task Details hierarchy: Overview, Subtasks, Files and Activity. The repeat suggestion sits below the description and above activity. It uses the approved neutral light design, original Sigmar vector and embedded Satoshi. Two suggested steps use bell and phone icons. The task remains one-time until the member reviews the separate schedule sheet and confirms its final action.

The requested brief contains seven screen families, with multiple states in each:

- M1: eligible / plain / recurring task cards in My Tasks, Today and calendar.
- M2: eligible / previously declined / recurring / stopped Overview panels.
- M3: one-time post-save question, Not now dismissal and entry to schedule review.
- M4: schedule sheet, day and time/timezone choices, editable/reorderable steps, monthly and month-end examples, unsupported-step validation and saving lock.
- M5: current-schedule edit and destructive stop confirmation.
- M6: today's due/completed occurrence, next date and a single recurring definition in My Tasks.
- M7: optional AI setting, on/off. Off suppresses the one-time question; it must not silently schedule a task.

The completed batch will include the requested empty, loading and contextual retry states and light/charcoal adaptations after first-sample approval. A missing task is a task-view empty state; a settings load failure uses settings recovery rather than pretending there are no tasks.

Scope notes: repeated suggestions must not nag after Not now; the Task Details panel stays available. Suggested steps are not already-created subtasks. Saving a draft or opening the sheet does not start recurrence. Stopping affects future repeats; already-started work finishes. Every due occurrence that needs the member becomes a to-do without duplicating the recurring definition.

Member copy excludes the implementation vocabulary prohibited by the brief. The older Flutter footer's inapplicable action is removed; Delegate and Update status remain. Schedule copy comes from the supplied brief. The short task description and saved event are illustrative. Source source: tasks/presentation/task_details_page.dart and tasks_home_page.dart in the existing Flutter checkout; their old sample finance content is not applied to Call Mum.

Date check for the later M6 sample: “Monday 8 December” matches 2025, while 8 December 2026 is Tuesday. Keep the intended Monday and use 7 December if the batch uses the current 2026 calendar; record the chosen illustrative timeline consistently with the stopped date.

Controls in this first sample are route annotations, except the existing primary AOS navigation links. All other destinations will be covered after approval; no missing-file links are invented. This SVG performs no task, schedule, call or reminder operation. No raster exports. Build with `node admin/recurring-tasks-review/build.cjs`.

The user approved this first sample. The full [M1–M7 suite](../recurring-tasks/README.md) now covers the requested states and light/charcoal device variants. The original approval SVG is retained as history.
