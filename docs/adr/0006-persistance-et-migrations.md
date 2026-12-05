# ADR-0006 — Dedicated SQLite and migrations

- Status: accepted
- Date: 2026-12-04
- References: specifications §§5,11–13; ADR-0004/0007/0009; [SQLite/HA sources](../SOURCES-TECHNIQUES.md).

Partial approval: Batch 4 approved dedicated SQLite, separation of configuration/preferences and no ORM/external server; detailed schema/migrations remained proposals until final approval. See the [approved decisions](../ARBITRAGES-V1.md).

Final approval: user, “Yes, I approve everything”, 2026-12-04. Partial approvals
are retained as history; all remaining choices are accepted, subject to the
planned technical qualification.

## Context and problem

History, catalogue versions and durations need transactions/analytical queries
independent of Recorder.

## Constraints and decision criteria

Native backup, no external server, parameterized SQL, simple migrations and bounded resources.

## Options considered

1. Dedicated SQLite through standard `sqlite3`.
2. HA `Store` for all data.
3. Recorder or an external database/ORM.

## Comparison and tradeoffs

Store suits small settings but rewrites/reads too much for history. Recorder couples
retention/schema to HA. An external database/ORM adds unnecessary layers at this
volume. SQLite requires an explicit backup protocol.

## Decision and rationale

Use `hass.config.path("telepath", "telepath.db")`, a real local directory with no
symlink outside configuration. Config Entry holds identities/notification targets.
Individual preferences/favorites use `Store` APIs, never direct `.storage` access.
Catalogue, retention, occurrences and transitions live transactionally in SQLite.

Proposed logical schema, not executed DDL:

| Table | Responsibility and constraints |
|---|---|
| `categories` | Stable ID, current presentation, archive and ordering |
| `signal_definitions` | `(signal_id, version)`, immutable history, frozen category |
| `signal_heads` | Current version/archive; definition reference |
| `instances` | Unique correlation UUID, distinct author/recipient, definition/type/start/end/deadline/status/revision; one open state per owner/signal |
| `events` | Ordered ID, unique UUID, UTC milliseconds, instance, effective actor nullable, type, optional intensity, explicit system reason |
| `intensity_segments` | Transactionally derived state intervals; missing differs from zero |
| `commands` | Unique actor/command key, fingerprint/result/correlation, aligned retention |
| `notification_attempts` | Instance/revision/target/operation/outcome, no full sensitive payload |
| `response_tokens` | Token hash, action, recipient, revision, deadline/consumption |
| `retention_metadata` | Actual available boundary and retention settings |

No foreign key to HA internal tables; historical IDs survive account deletion.
Enable internal foreign keys and status/intensity constraints. No cascades deleting
referenced data. Initial indexes: time/ID, signal/time, author/time, recipient/time,
correlation and open deadlines; adjust using `EXPLAIN QUERY PLAN`.

Version migrations using `PRAGMA user_version`, before exposing APIs, in transactions
where SQLite permits. Take consistent snapshots before destructive migrations;
test rollback and reject future schemas without erasure. No automatic downgrade
promise. Following the user's 2026-12-05 change, initialization creates an empty
catalogue and never seeds signal suggestions. Existing definitions remain unchanged.

## Positive and negative consequences

Independent schema/retention and targeted queries. Derived tables need transactional
consistency, without full startup reconstruction.

## Risks and mitigation

Retain referenced versions. Invalidate archived favorites without deleting their
definition. Multi-file consistency requires ADR-0009's shared barrier, not assumption.
Bound catalogue size explicitly in APIs.

## Validation (tests, measurements, criteria)

SQL constraints, every supported migration with data, interruption/disk-full,
future schema, referenced archived definition, segment integrity and restart persistence.

## Reassessment / migration conditions

Measured business/query needs only; no ORM or materialized statistics without evidence.
