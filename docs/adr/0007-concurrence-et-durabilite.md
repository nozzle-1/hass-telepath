# ADR-0007 — Concurrency, durability and explicit degradation

- Status: accepted
- Date: 2026-12-04
- References: specifications §§7,11,13; ADR-0004/0006/0009; [blocking operations/PRAGMA](../SOURCES-TECHNIQUES.md).

Partial approval: Batch 1 approved relevant failure rules; batch 4 approved the dedicated worker, bounded queues and limited analyses; batch 5 approved WAL/FULL/foreign keys/local storage, subject to real qualification. See the [approved decisions](../ARBITRAGES-V1.md).

Final approval: user, “Yes, I approve everything”, 2026-12-04. Partial approvals
are retained as history; all remaining choices are accepted, subject to the
planned technical qualification.

## Context and problem

SQLite/disk must not block HA. Notifications must remain possible when history
cannot be written, but RAM cannot guarantee survival of failures.

## Constraints and decision criteria

Ordered writes, bounded queues, no silent loss, communication priority and on-demand statistics.

## Options considered

1. `sqlite3` in a dedicated single-thread worker.
2. `aiosqlite` with one connection.
3. Per-task connections in HA's general executor, or event-loop SQL.

## Comparison and tradeoffs

`aiosqlite` still uses a thread; limited benefit for a narrow repository. The general
executor complicates affinity. Direct SQL is excluded. A dedicated worker needs
explicit admission/shutdown but avoids a runtime dependency.

## Decision and rationale

Create/use/close one `sqlite3` connection on the same thread. Bound admission
**before** executor submission; its internal queue is not assumed bounded. Serialize
writes, keep reads short/paginated and prioritize mutations between pages. No HA
calls from the worker. Do not assume running SQL can be cancelled; observe its
result before releasing the operation.

WAL, `synchronous=FULL`, `foreign_keys=ON`, `busy_timeout=5000`; read back actual
settings. Require local storage, record SQLite/WAL fix version. A single connection
reduces races but does not replace qualification; fsync cannot fix failed hardware.

Initial budgets to measure: 256 deferred commands, 2 MiB total payload, 2 admitted
analytical queries, 200 history events/page, 500 export rows/page, 2-second analytical
SQL deadline. These are validation hypotheses, not benchmarks.

Nominal flow: validate, transact, publish confirmed state, attempt notifications.
Proposed bounded commit wait: 500 ms. A late outcome becomes “persistence pending”
and communication may proceed from the validated command. Keep the same operation
ID until definitive completion; never submit a second transaction on timeout.

Disk failure/backup: maintain provisional state/ordered commands in RAM, attempt
notifications and clearly show nondurability. Retry persistence without renotifying,
with bounded increasing waits only while work is pending. At buffer capacity,
new emissions may be notification-only without claiming a durable state. Refuse
state mutations/responses/settings requiring consistency if admission fails.
This limit requires approval and is never silent loss.

The validated in-memory catalogue supports degraded mode after successful startup.
If the database is unreadable from startup, report unavailability rather than inventing
catalogue/state. No notification guarantee if HA or its notify service is unavailable.

## Positive and negative consequences

Low complexity and normally prompt persistence. A degraded-mode crash can lose
RAM data and leave incomplete statistics. No exactly-once promise across network/SQLite.

## Risks and mitigation

Acceptance time differs from durable time. On shutdown stop admission, drain within
a timeout, wait for the worker to finish before closing. Report unpersisted counts
without personal content. No unbounded queue or periodic VACUUM.

## Validation (tests, measurements, criteria)

Slow/full disk, BUSY, long reads, saturation, timeout followed by late commit,
shutdown/crash. No catch-up duplicates; all degraded outcomes visible. Measure
HA latency/memory at 65,700 and 657,000 events.

## Reassessment / migration conditions

Add a second read connection only for measured contention after reviewing WAL/backup.
If degraded mode is rejected, resolve conflicting requirements before implementation.
