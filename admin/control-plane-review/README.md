# Administration dashboard: first screen

Dashboard visual approved on 21 December 2026, with the required correction that navigation must match the existing admin menus and avoid duplicate destinations. The corrected desktop web SVG is 1600 × 1080.

[Open corrected screen](01-admin-dashboard-web-light-v2.svg). The original v1 remains as history. Editable generator: `build.cjs`, run with `node admin/control-plane-review/build.cjs` from the repository root. It writes only v2 and makes no network or operational requests. Original logo paths and embedded Satoshi Regular/Medium are retained.

## Scope and evidence

- [PR #1831](https://github.com/davidoabile/apcce/pull/1831), head `a877403f0c80bd2b064f0a1f8a75060fec96417a`: revision 4 is approved for implementation; it does not claim implementation or release evidence is complete.
- [Approved scope §4.5](https://github.com/davidoabile/apcce/blob/a877403f0c80bd2b064f0a1f8a75060fec96417a/docs/architecture/phase-c/remove-pass-routes-scope.md): process registry, independent states, scoped manual commands, telemetry, logs, traces, lifecycle controls and reconciliation.
- All six discussion/review entries were read, including the two earlier architecture reviews and the rev3/rev4 superseding instructions. [Revision 4 approval comment](https://github.com/davidoabile/apcce/pull/1831#issuecomment-7901420231) takes precedence over contradictory earlier proposals.
- [Sponsor's Rust-only clarification](https://github.com/davidoabile/apcce/pull/1831#issuecomment-7902191580): all future operational CP, cell, MCP and telemetry implementations must be Rust, reusing existing contracts. This local CommonJS SVG authoring utility is not an operational implementation or adapter.
- User clarification, 21 December 2026: admin dashboards with manual command runs; show the first screen before doing the rest. Requirements §16 and approved Discover v3 supply the visual system. The relocated shared brand source is `docs/website/sigmar-branding-topology.md`; its control border correction `#7B8594` is used.

## First-screen behaviour

Use the same Sigmar Portal shell and the exact eight platform admin menus from [approved admin navigation, §§3–5](https://github.com/davidoabile/apcce/blob/8b2a7412ef9ca67dca753548c9011df0d54e5239/docs/website/site-worker/admin-portal.md). The dashboard belongs to **Platform Infrastructure → Control plane**. Platform Monitoring owns operational metrics, logs and execution/trace evidence; Platform Governance owns platform policy, approvals and audit evidence. Contextual links reuse those destinations. The earlier proposed standalone Dashboard / Processes / Executions / Logs & traces / MCP observability / Audit history sidebar is superseded. These are contextual views or existing-menu destinations, not new top-level products. Workspace Audit Logs remain tenant-scoped and distinct from platform evidence.

Common product menus remain visible and collapsed. The top bar retains the original logo, workspace selector, permission-scoped global search, appearance, notifications and profile. An HTQLDB project selector is not applicable to this platform-wide infrastructure context. This is the shared portal in authorised platform context, not a separate staff product. The current global neutral palette supersedes the admin document's older warm light treatment. The dashboard combines environment selection, observation freshness, process totals, a bounded process preview, attention items and a manual command panel. Browser app content has no native macOS traffic lights.

The command builder selects an approved command, a registered process and bounded arguments. The first example is `FETCH LOGS <process_id> LIMIT 10`. The placeholder represents the resolved CP-assigned GID, not a new ID format or name-based authority. Command preview, environment, read-only scope, runtime permission check, audit access and an example result are visible. The two visible log rows are a preview of ten returned entries. Nothing executes from the SVG; every value is illustrative. The selected production environment is an example, not a connected deployment.

Process runtime, health and availability remain distinct. Idle workers are healthy; a sleeping container has unknown historical health. Stale observations do not become healthy or zero. Cell readiness degradation withdraws new work; it does not automatically restart a process. HTQL-IO continues to own scheduling.

## Authorised subsequent screen coverage

| Area | Required admin views and manual operations |
| --- | --- |
| Processes | Scoped/paginated workers, cells, instances, stable process versus runtime instance, registration and version |
| Inspection | STATUS, HEALTH, DESCRIBE, FUNCTIONS, DEPENDENCIES, CONNECTIONS, VERSION, CAPACITY, DIAGNOSE; approved descriptors only |
| Manual commands | Full fixed catalogue with typed arguments, target and environment, capability checks, loading, completion and failure; malformed arguments never become arbitrary queries |
| Registration and credentials | Trusted registration and auth/fresh/revoke/rotate status; no token or secret disclosure; infrastructure identity separate from SSO execution authority |
| Telemetry | Resource use, samples/window/source/observed time, missing or unsupported measurements; PostgreSQL and HTQL replication/outbox remain distinct |
| Executions | Request/trace correlation, latency, active/pending work, cross-process history and HTQL-IO task status |
| Logs and trace | Latest ten, level/time/previous-instance filters, cursor pagination, bounded cancellable follow, offline history without waking containers |
| MCP observability | MCP-scoped execution, delegation and error/trace evidence using the shared observability contracts; exact MCP-specific metrics need existing Rust evidence |
| Lifecycle | Drain/resume/quarantine/restart/stop/wake only when supported and authorised; consequence review, idempotent receipt, pending/observed outcome, recovery and audit |
| Reconciliation and audit | Desired versus observed, generation/revision, drift, policy/approval, bounded recovery, action receipts and scoped access history |

No arbitrary shell, SQL editor, direct database connection, cell-selectable execution tunnel, route-pass issuance, secret viewer, duplicated scheduler, unapproved autoscaling or destructive recovery is introduced. Operational access and public exposure decisions remain governed by the PR. This proposal grants no new privileges.

Visual QA: rendered at 1600 × 1080; inspected typography, layout, source artwork, text fit and state semantics. Temporary raster images are QA-only outside this project; deliverable is SVG only. The sample is static and does not claim keyboard interaction or operational integration. The approved direction and corrected menus are extended in [the complete administration review set](../control-plane-mockups/README.md).
