# ADR-0004 — Business model, versions and idempotence

- Status: accepted
- Date: 2026-12-04
- References: specifications §§3,5–7,9,11; ADR-0003/0006/0008.

Partial approval: Relevant rules in batches 1 and 2 were accepted; remaining technical choices stayed proposed until final approval. See the [approved decisions](../ARBITRAGES-V1.md).

Final approval: user, “Yes, I approve everything”, 2026-12-04. Partial approvals
are retained as history; all remaining choices are accepted, subject to the
planned technical qualification.

## Context and problem

Candidate events mix emission, transition and transport. Cardinality must prevent
double counting and preserve historical meaning.

## Constraints and decision criteria

Entirely data-driven catalogue, no special signals; atomic transitions without an
Event Sourcing framework. Following the 2026-12-05 instruction, initial catalogues
are empty and contain no default suggestions. Existing data is preserved.

## Options considered

1. Journal only with full state reconstruction.
2. Current business tables and transactional journal.
3. HA entities and Recorder history.

## Comparison and tradeoffs

Journal-only requires replay/projections. Recorder lacks the model and independent
retention. Current tables plus journal suffice if updated within one transaction.

## Decision and rationale

Opaque random UUIDs for signals, instances, commands and correlations; HA user IDs
remain strings. Integer catalogue/instance revisions. Immutable versioned definitions
include historical message, type, scale, actions, category and presentation.
Open instances retain their version; edits affect new instances. Archiving blocks
new emissions but permits existing transitions. Renamed categories remain representable
through frozen historical definitions.

At most one open state per `(owner_id, signal_id)`; sending again updates it without
incrementing emissions. Intentional requests with distinct commands are separate.
No arbitrary time deduplication for intentional pulses. Intensity is an integer
within the version's scale, absent when undeclared; explicit clearing is allowed.
No preselection; sending without intensity remains available.

| Accepted command | Events in the same transaction | Effect |
|---|---|---|
| New pulse | `signal.emitted` | One occurrence |
| New state | `signal.emitted` + `state.started` | One occurrence/open instance |
| State update | `state.updated` | Revision/intensity segment, no new emission |
| State end | `state.ended` | Author, explicit end |
| State expiration | `state.expired` | System, end at deadline |
| New request | `signal.emitted` + `request.created` | One occurrence/open request |
| Acknowledgement | `signal.acknowledged` | Once per instance |
| Response | `signal.responded` | One response per permitted revision |
| Request end | `request.resolved` or `request.cancelled` | Terminal with reason; expiration is system cancellation, shown as “expired”, never fulfilled |

Technical outcomes live separately, multiple per device/operation, never counted
as emissions. Events identify the effective actor (nullable for system actions),
with original owner/recipient through the instance. Responses do not reverse the
analytical emission direction.

Store per-actor unique `command_id`, content fingerprint and result. Identical
retries return the result; reused keys with changed content conflict. Expected
revisions prevent overwrites. First valid terminal transition wins; identical
duplicates do nothing, opposite transitions conflict. Never apply start/end/expiration twice.

Expiration is optional and disabled by default, configured per signal. Compute an
absolute creation deadline without implicit extension. Pulse expiration affects
actions only. Acknowledgement ends neither states nor requests. State revisions
may renew actions; reject older ones.

## Positive and negative consequences

Stable counts and readable audit; multiple representations require transactional
invariants. No generic workflow engine.

## Risks and mitigation

Persistent atomicity applies only after commit (ADR-0007). Referenced versions
cannot be deleted. A purged command key may be treated as new; clients must never
replay offline commands beyond the retained window.

## Validation (tests, measurements, criteria)

All legal/illegal transitions, end/expiration races, simultaneous identical commands,
reactivation, type/scale changes, category rename and active-state archiving.

## Reassessment / migration conditions

Semantic/new-event changes require documented migrations and before/after statistics comparisons.
