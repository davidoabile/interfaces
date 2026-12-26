# Control plane administration interfaces

[Open review gallery](index.html) · [Corrected dashboard](web/light/dashboard.svg) · [Manual command catalogue](web/light/commands.svg)

165 screen states, 660 SVGs: desktop web and macOS, light and the approved Sigmar charcoal dark theme. SVG files embed Satoshi Regular/Medium and preserve the original theme-appropriate vector logo. The gallery is a review navigator; it makes no operational calls. No new mobile batch or raster deliverables are included.

## Approval and existing menus

The user approved the first dashboard on 21 December 2026 and required that menus match existing admin menus to avoid duplicates. The first-screen gate is satisfied for this authorised scope. [V2 of that screen](../control-plane-review/01-admin-dashboard-web-light-v2.svg) applies the navigation correction; v1 remains history.

The shell uses the eight exact platform administration labels and order in [Sigmar Portal administration design §5](https://github.com/davidoabile/apcce/blob/8b2a7412ef9ca67dca753548c9011df0d54e5239/docs/website/site-worker/admin-portal.md), together with the existing collapsed product sections and shared portal header. This is the same portal in authorised platform context, not a new administration product. Global requirements §16 supersede the admin document's historical warm light styling.

| Existing menu owner | Views in this set |
| --- | --- |
| Platform Infrastructure | Dashboard, registered processes, instances, identity and registration, fixed command catalogue, manual command review/submission/results, lifecycle controls, reconciliation |
| Platform Monitoring | Worker and cell metrics, database activity, runtime resources, HTQL replication/outbox and recovery evidence, HTQL-IO workloads, logs, execution history, distributed trace, MCP evidence |
| Platform Governance | Platform operational audit evidence and policy-required recovery approval |

These destinations are contextual views under their existing owners. There are no additional top-level Processes, Executions, Logs, MCP or Audit menus. Tenant HTQLDB → Infrastructure and Workspace management → Audit Logs retain their different scope. Product sections outside this request remain collapsed context; this batch does not recreate their screens. The global review gallery links here in its footer without changing its existing inventory or regenerating other modules.

## Source contracts

- [PR #1831](https://github.com/davidoabile/apcce/pull/1831), approved revision 4 at `a877403f0c80bd2b064f0a1f8a75060fec96417a`, particularly [§4.5](https://github.com/davidoabile/apcce/blob/a877403f0c80bd2b064f0a1f8a75060fec96417a/docs/architecture/phase-c/remove-pass-routes-scope.md).
- All six PR discussion/review entries were read. Revision 4 supersedes contradictory earlier architecture proposals.
- [Sponsor's Rust-only requirement](https://github.com/davidoabile/apcce/pull/1831#issuecomment-7902191580) governs future CP/cell/MCP/telemetry implementation. These CommonJS files are local SVG authoring and verification utilities, not operational implementations, adapters or duplicated service logic.
- Project requirements §16 and approved Discover v3 establish typography, neutral light surfaces, controls and brand. Approved global charcoal assets and shared feedback colours establish dark mode; no slate/blue palette is introduced.

## Manual command coverage

The catalogue includes all 36 approved fixed command shapes: LIST and its workers/cells/instances forms; STATUS, HEALTH, DESCRIBE, FUNCTIONS, METRICS, DEPENDENCIES, CONNECTIONS, TASKS, EVENTS, VERSION, CAPACITY, FETCH LOGS, TRACE and DIAGNOSE; worker/cell registration, auth, freshness, revocation and rotation; GREETING and REPORT; DRAIN, RESUME, QUARANTINE, RESTART, STOP and WAKE.

Read-only commands have matching command, waiting and result-context states leading to their evidence view. Mutating commands have matching scope/consequence review, explicit final confirmation, submission and receipt states. The selected command, target, arguments and environment survive those review links. A receipt is distinct from observed convergence; neither acceptance nor a missing response implies a completed lifecycle change. Refusal, unsupported capability, dependency failure and unknown-outcome recovery are separate states. Stop/revoke/quarantine confirmation uses outlined danger styling.

GREETING and REPORT are authenticated process self-reporting contracts. Their pages do not offer an operator submission action that impersonates a process. A registered name or declared capability is not authority. Tokens, database passwords, raw keys and private destination addresses never appear. IDs in grammar are templates for existing CP-assigned GIDs; labels in fixtures do not invent a new ID format or grant name-based authority. Registration requires trusted provisioning evidence and no revoked/quarantined silent re-enrolment.

Command fields and results are finite SVG review snapshots. They do not implement input editing, permission checks, submission, storage, command parsing, infrastructure access or authentication. Typed payload details remain the existing shared Rust contracts, not grammar invented by this design.

## Observation and evidence semantics

Registration, runtime, health and availability remain separate. Stable process IDs are distinct from runtime instance IDs and request/trace correlation. Desired/observed state and generation fencing are shown separately. Idle workers remain healthy; sleeping containers are not failed; stale or unsupported observations remain unknown/unavailable. Readiness failure withdraws new work without implying a restart. HTQL-IO continues to own scheduling.

Telemetry includes source, measurement window and observation time; CPU and wall time, p50/p95/p99 and sample counts, unavailable worker memory/GC, cell storage/growth/headroom, connections/transactions/rollbacks/locks/deadlocks, HTQL throughput/failures, cache/memory, runtime CPU/disk/network/restarts, HTQL replication/outbox and backup/restore evidence, and existing HTQL-IO workload/queue/retry/capacity measurements. All numbers are illustrative, not live performance claims or approved thresholds. PostgreSQL diagnostics are collected within the cell through authorised contracts; the portal never connects to PostgreSQL.

Log views cover latest ten, level/error filtering, `SINCE "1h"`, cursor history, previous instance, bounded/cancellable follow, stopped follow, offline history and missing evidence. Empty successful results are distinct from missing/expired telemetry. Historical retrieval does not wake a sleeping container. Traces retain CP/SSO/gateway/engine correlation without showing sensitive bodies or private addresses. MCP evidence uses the approved delegation/describe/trace boundaries; additional MCP-specific counters are explicitly unspecified.

## Build and verification

Run from the project root:

```sh
node admin/control-plane-review/build.cjs
node admin/control-plane-mockups/build.cjs
python3 admin/control-plane-mockups/verify.py
node admin/control-plane-mockups/render-check.cjs
```

`manifest.json` is the exact state/variant inventory. `verification.json` checks every SVG, embedded fonts, canonical menu order, command context, matching review/operation targets, self-reporting restrictions, text bounds and same-baseline collisions, gallery coverage and every SVG link's platform/theme scope. `render-verification.json` records rasterisation of every SVG into memory, with no raster file exports. Representative dashboard, catalogue, command/review, metrics and logs compositions were also visually inspected at full size in both themes/native chrome.

These checks validate static review assets, not a production interface, accessibility implementation, command execution, security enforcement, Rust integration or release evidence. Actual permission, token/revocation, transport, retention and performance policy remains governed by the PR and existing implementation.
