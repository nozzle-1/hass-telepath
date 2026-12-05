# ADR-0008 — Statistics semantics and retention boundary

- Status: accepted
- Date: 2026-12-04
- References: specifications §§9,12; ADR-0004/0006/0007/0009.

Partial approval: Functional conventions in items 11–15 were accepted; remaining technical details stayed proposed until final approval. See the [approved decisions](../ARBITRAGES-V1.md).

Final approval: user, “Yes, I approve everything”, 2026-12-04. Partial approvals
are retained as history; all remaining choices are accepted, subject to the
planned technical qualification.

## Context and problem

Calculations must handle open states, period boundaries, declared intensity and
local time without inventing missing measurements. Naively purging start events
breaks durations.

## Constraints and decision criteria

On-demand analysis, shared filters, no psychological interpretation/advanced
correlation, Recorder-independent retention.

## Options considered

1. Bounded SQL and local interval splitting.
2. Whole-history browser loading.
3. Materialized aggregates/external analytics engine.

## Comparison and tradeoffs

The browser must neither receive all history nor define different export semantics.
Premature aggregates complicate corrections/filters. Bounded SQL and backend local
calendar calculations cover expected volumes.

## Decision and rationale

UTC milliseconds, half-open `[start, end)` intervals, one `as_of` reference for all
cards in a response. Use HA's IANA zone for display, selection/grouping; ISO weeks
start Monday, months are local calendar months. Calculate UTC local-bin boundaries
using time-zone tools, not SQLite host `localtime`. Reject nonexistent selected
times explicitly; repeated times require offset choice. Heatmaps add repeated
local hours into one cell; physical durations use UTC. Expose zone/conventions.

| Metric | Definition |
|---|---|
| Emissions/frequency | One `signal.emitted` per occurrence; no responses/attempts/updates |
| Direction | Original author/recipient relative to the current account, even for responses |
| Activations | New state instance starts in the period, distinct from updates |
| Intensity min/max/mean | Emission/explicit-change declarations; unweighted arithmetic mean; unchanged updates add no sample; show `n`, scale/missing values; separate scales |
| State duration | `max(0, min(end or as_of, filter_end) - max(retained_start, filter_start))` |
| Average duration | Mean retained portions of intersecting instances; show `n`/open count, never claim complete lifetimes |
| Total duration | Sum per instance including overlaps, never unique wellbeing time |
| Acknowledgement/resolution delay | First explicit acknowledgement/resolution minus original emission, only if both retained; show known/unknown, no implicit zero |
| Timeline | Pulse points, state intervals, stepped intensity only in declared segments, correlated requests/responses and visible retention gaps |

Server-defined filters are shared with exports. Category/signal use historical
versions; referenced archived signals remain selectable. Type filters use instances.
Weekday/time filters split intervals into local windows. Intensity filters split
state segments and declarations; never extend a value past the next declaration.
Missing values are excluded from numeric filters, not zero. Instances may partially
contribute to several bins, but counts use distinct IDs. Emissions/intensity
use their own timestamps, not nearby update timestamps.

Proposed retention: whole calendar months, default **12 rolling UTC months**, UI
bounds 1–120 months subject to validation. Subtract months from UTC now and clamp
to the last valid day (February 29 → February 28). The effective boundary advances
and never retreats when retention increases. Deleted data is never recreated.

Proposed purge: daily at 03:15 HA time and startup/restore, batches of 500 yielding
to other work. One rescheduled timer, no polling. For nonexistent times use the
next valid time; repeated times run once. Delete expired events/attempts/commands/
tokens without breaking references.

For boundary-crossing instances, retain a minimal boundary-anchored summary:
definition, owner, status, intensity and an “earlier start” flag. Delete earlier
journal/segments and truncate crossing segments. Keep future deadlines needed for
active instances. Open requests retain current data/version, not detailed old
responses indefinitely. Uncomputable delays become unknown. Exact old starts are
not required for retained statistics and are not kept forever. Total lifetime may
therefore become unknown; explicitly show retained duration. Summarized old
emissions are not recounted. Collect definitions only when no current/history reference remains.

## Positive and negative consequences

Reproducible semantics and actual deletion of old events. Complete lifetimes and
old delays may become unknown: an explicit retention cost accepted in batch 3.

## Risks and mitigation

Freeze event upper bound and data revision across pages. Require export restart
if purge/revision invalidates its snapshot. Do not keep a read transaction open
through an entire download. Display actual available period and known gaps.

## Validation (tests, measurements, criteria)

Hand-calculated overlap, pre-period/open/expired states, absent/cleared intensity,
midnight crossing, repeated/missing hours, leap years and very old open requests.
Identical API/table/CSV/JSON results; no psychological formula.

## Reassessment / migration conditions

Different aggregation/calendar conventions require versioned definitions and
agreement. No materialized aggregates before measurement.
