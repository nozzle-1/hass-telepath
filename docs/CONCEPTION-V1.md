# Telepath V1 — Analysis and architecture proposal

Date: 2026-12-04. Status: **accepted by final user approval on 2026-12-04**.
Normative reference: [SPECIFICATIONS.md](../SPECIFICATIONS.md), read in full,
sections 1–19. Decisions do not alter it without explicit agreement.

All five [batch 1](ARBITRAGES-V1.md) decisions are approved: personal/shared rights,
repeated emissions, communication deletion and notification priority during storage
failure. Batch 2 approved historical versions, archive, concurrent responses,
expiration and no implicit intensity. Items 11–15 approved per-declaration means,
filtered duration portions, shared HA time zone, 12 calendar months and minimal
open-instance preservation. Items 16–20 approved one Python integration, compiled
Lit/TypeScript panel, HA WebSocket, dedicated SQLite and a bounded worker. Items
21–24 are approved. Item 25 originally requested native Marketplace by custom
GitHub URL; the current route is HACS (ADR-0001). All ten ADRs received final approval;
incremental implementation is authorized.

## 1. Repository and constraints

At initial inspection the repository had `SPECIFICATIONS.md`, a name-only README
and one initial commit; no code, manifest, dependencies, tests, CI or ADR convention.
No applicable `AGENTS.md` was found in the repository/ancestors. Specifications
were initially untracked and preserved. There was no existing stack to retain.

Approved target: **HA Core 2026.11.0 minimum on HAOS**. Record actual installation,
hardware, filesystem and Companion/Apple versions during qualification. Structural
interfaces were rechecked against tag 2026.11.0. Container is outside V1 qualification.
Record tested HAOS/Supervisor versions without inventing another minimum. This
design phase involved no production access, physical test or real backup.

## 2. Functional reading

Quick sending, automatic history and retrospective analysis are equally important.
Statistics are a major V1 delivery, not optional. Two HA accounts, one pair and
one shared data-driven catalogue, with no recipient choice or required text.

Distinguish emission, persistent state/request instance, transitions, responses
and per-device technical attempts. Acknowledgement does not resolve a request or
end a personal boundary. Historical definitions remain intelligible after edits.

Reliability levels: validated command, persisted data, notification attempt, call
outcome and explicit human response. None proves delivery, reading or boundary compliance.

Include specifications §§3–14; exclude §15, including disabled collectors and V2
context tables. No per-signal HA business sensor, broker, ORM, Event Sourcing
framework, remote service or extra Apple app.

## 3. Ambiguities, tensions and decisions

| Reference | Issue | Proposed resolution, subsequently approved |
|---|---|---|
| §§11,13 | Notifications during disk failure/backup cannot guarantee automatic history | Explicit degraded mode, bounded RAM, no pre-commit durability; ADR-0007/0009 |
| §§4,7,14 | Companion/automation without reliable identity | Reject unattributable context; HA context plus opaque response token; panel fallback; ADR-0003/0005 |
| §14 | Shared settings/deletion/other person's states | ADR-0003/0010 matrix; no implicit destructive approval |
| §§6,7 | Repeated active state/identical requests | One open owner/signal state, repeat updates; distinct intentional requests/correlations |
| §§5,6 | Change type/scale/actions while open | Frozen instance definition, new versions for new instances |
| §§5,6 | Optional/cleared/initial intensity | Explicit value or absence, no implicit default or retained cleared value |
| §§6,7 | Resolution ownership/conflicting devices | Recipient responds/acknowledges; author resolves/cancels; first valid response per revision wins |
| §§5,12 | Expiration/update deadlines | Pulse actions only; state ends; request system-cancelled as expired; creation-based deadline, explicit changes only |
| §§9,12 | Rolling year/local time/duration filters | 12 UTC calendar months; HA zone for display/grouping; ADR-0008 |
| §§9,12 | Different scales/category changes | Historical definitions, no mixed-scale global mean, historical filters |
| §§13,14 | Deleted accounts/restored associations | No name matching; suspend invalid pair and require explicit admin reconfiguration without history reassignment |
| §§2,18 | Version/deployment unknown | Approved baseline above; actual-target qualification required |

Update of 2026-12-05: do not seed an initial catalogue or offer default signal
suggestions. Preserve existing signals and historical definitions.

## 4. Proposed architecture

```mermaid
flowchart TD
  P[HA panel: Lit / TypeScript] --> W[Authenticated WebSocket commands]
  S[telepath.send with context] --> A[Authorization and validation]
  W --> A
  C[Companion action event] --> A
  A --> M[Business transitions and idempotence]
  M --> D[SQLite worker: transactions and bounded queries]
  M --> N[Per-device notifications]
  N --> H[Existing notify.mobile_app services]
  D --> B[Dedicated DB in HA configuration]
  M --> U[Private Telepath subscriptions]
  U --> P
  K[HA backup hooks] --> D
```

An async Python monolith in `custom_components/telepath/`, one Config Entry and
`runtime_data`. Reasonable modules: `__init__`, `config_flow`, `api`, `model`,
`repository`, `notifications`, `statistics`, `backup`, `const`, translations.
Split further only when responsibilities justify it. Frontend sources in
`frontend/`, bundles in the integration; all data outside code via `hass.config.path(...)`.

The coordinator orders transitions, holds bounded open-instance state and never
runs SQL in the event loop. Repository owns one worker connection. Config Entry
stores accounts/targets, `Store` individual preferences, SQLite business data and
retention. There is no distributed transaction across these stores; crossing
operations are prohibited or use an explicit reconfiguration protocol.

Frontend uses HA's connection without storing tokens. Proposed command families:
initial read, catalogue, emissions/transitions, preferences, statistics, exports,
subscriptions. These are application contracts to implement, not existing HA APIs.
Subscriptions carry revisions/minimal invalidations; reconnect means fresh snapshot
and paginated reread. Never publish complete business events on HA's public bus,
avoiding Recorder/generic subscribers.

Mutations receive a command key and expected instance revision. Responses distinguish
`persisted`, `pending_persistence`, `storage_failed`, then transport outcomes.
After connection loss following commit, repeat the same key without another emission
or automatic resend. Degraded UI explicitly says “notification attempted, history
not guaranteed”; never report false overall success.

Detailed choices/alternatives are in the [ADR index](adr/README.md), all **accepted**.

## 5. Official API constraints

Verified observations, pinned sources and reservations are in
[SOURCES-TECHNIQUES.md](SOURCES-TECHNIQUES.md). HA internals remain version dependent
even when documented. Reading documentation does not qualify device behavior.

Official `async_pre_backup`/`async_post_backup` hooks exist. Stabilize and close
before copying, resume in a controlled way. Checkpointing while writes continue
is insufficient. Verify Core and Supervisor paths separately; Core exclusions do
not provide universal guarantees.

SQLite documents a corrected WAL defect; record/qualify the embedded version.
A dedicated database isolates schema/retention, not HA's disk load.

## 6. Required approval before implementation

Review/accept/amend all ten ADRs, especially permissions, degraded persistence,
state/request behavior, statistics, retention and backup. Confirm HA deployment
and all three Apple platform versions to organize qualification.

Batch 1 approved deletion by an HA admin participant with explicit confirmation,
preserving catalogue/settings. Accept configuration freeze and no restart resend
with their limitations. Final approval is now obtained; technical qualification
criteria remain. Planned technical code is qualification work, not automatic ADR approval.

## 7. Next references

- [Incremental plan and gates](PLAN-IMPLEMENTATION-V1.md)
- [Test/qualification strategy](TESTS-VALIDATION-V1.md)
- [Ten ADRs](adr/README.md)
- [Official sources and evidence](SOURCES-TECHNIQUES.md)
