# Incremental V1 implementation plan

Status: accepted by final user approval, 2026-12-04. Incremental implementation is
authorized; qualification gates remain mandatory. References: [design](CONCEPTION-V1.md),
[ADRs](adr/README.md), [validation](TESTS-VALIDATION-V1.md).

## Phase 0 — Review and decisions

Accept/amend ADR-0001–0010; settle settings/request rights, global deletion,
retention convention, degraded mode and partial post-purge duration. Identify HA
installation, hardware, local storage and Apple/Companion versions. Extensibility
does not require implementing V2.

Exit: explicit accepted decisions, blocking questions closed. Partial approval
does not authorize modules still covered by an open ADR.

## Phase 1 — Technical risk qualification

After approval, build a minimal qualification foundation: Config Entry load/unload,
empty local panel/authenticated command, Companion action context, SQLite worker
and backup hooks. Test pre/post on target, then isolated native backup/restore with
concurrent activity/WAL. Do not wait for the full frontend to find backup blockers.

Exit: baseline interfaces demonstrated, initial Apple matrix and viable backup
strategy. Structural failure reopens the relevant ADR; no improvised replacement.

## Phase 2 — Secure foundation and storage

Manifest, UI configuration, one pair, shared permissions guard, schema/migrations,
nonblocking repository, idempotent commands, full lifecycle, admission limits and
degraded mode. Persist configuration/preferences through HA APIs. Python CI,
reproducible locked frontend builds and custom-repository packaging (`hacs.json`,
integration structure, compiled frontend).

Exit: outsiders rejected at every implemented entry, reliable restart, migration/
constraint tests and no false success under full disk/shutdown/saturation. No
sensitive signal on the public bus.

## Phase 3 — Communication and catalogue

Empty initial catalogue with user-created definitions, edits/versions/archive/
categories, pulse/state/request transitions, intensity, deadlines and next-expiration
timer. Implicit routing, per-device fan-out, correlated actions, acknowledgements/
responses and separate technical outcomes. No signal-specific automation.

Exit: A↔B, simultaneous states, requests, repeats/multi-device conflicts, isolated
target failures, transactional history. New signals usable immediately without restart.

## Phase 4 — Complete communication interface

Mobile-first home, favorites, categories, intensity, states/requests, catalogue
previews, settings and persisted/pending/error feedback. Every Companion action has
a panel equivalent. Include reconnect/accessibility from this phase. Follow HA's
UI language in English/French; use English fallback and preserve user content.

Exit: one-press simple signal, no required recipient/text, backend state/preference
permissions, Safari/Companion on all three platforms. No physical-sender collector.

## Phase 5 — Major V1 statistics and retention

One query service for metrics, tables, timeline, histograms, ranking, intensity,
duration, heatmap and known delays. All requested filters, periods/zoom. Bounded
protected CSV/JSON exports. Transactional purge batches, boundary summaries,
historical definitions and actual-availability display.

Exit: hand-calculated fixtures match, API/export filters agree, scales/sample sizes
explicit, DST correct, no double counts/automatic interpretation. Sending remains
responsive during analysis.

## Phase 6 — Final qualification, documentation and delivery

Repeat backup/restore with full actual data/settings, failure/cancellation,
representative load, shutdown and no restored resend. Complete physical Apple/
accessibility matrix. Qualify URL installation/update through the current HACS
route. Document install, setup, use, metrics, notification/persistence limits,
retention/restore. Apply deletion only under the approved policy.

Exit: every §17 criterion linked to evidence, no untested compatibility claims,
mandatory real restore tests, no V2 collectors/psychological features. ADRs stay
current; release documentation exposes limitations.

## Order and limitations

### Revised implementation priority — 2026-12-04

At the user's request, statistics, categories, favorites and preferences precede
persistent states/requests. Phases above describe V1 coverage rather than the next
increment order. Security/mandatory qualification still apply.

1. **Existing pulse statistics:** bounded reads, private API and real-history UI,
   period/direction, unique counts, signal ranking, temporal histogram, per-scale
   intensity/sample size/missing values. Use HA zone/historical definitions. Do not
   wait for states/requests before delivering this first analysis.
2. **Shared categories:** graphical management/versioned assignment, home organization
   and historical statistics filter. Never retroactively reclassify emissions.
3. **Individual favorites/preferences:** HA-native per-participant storage, protected
   commands/settings, home favorites and saved display/filter choices. Define only
   concrete preferences used by delivered screens.
4. **Further pulse statistics:** shared filters, heatmap, timeline, bounded CSV/JSON
   and ADR-0008 retention. One query service for charts/exports, lazy ECharts and
   accessible tables.
5. **Resume states/requests:** lifecycles/Companion actions, then integrate durations,
   responses and delays into statistics.

Every increment includes backend/UI/appropriate validation. Metrics whose model
is unavailable stay explicitly unavailable, never fake zero. Initial pulse
statistics do not finish the V1 dashboard or retention. HAOS/Apple tests remain
required for final delivery.

Phases are verifiable increments, not reduced V1 releases. Deliver only after
statistics and backup guarantees are qualified. No reliable calendar estimate
before risk qualification. Measure before adding caches, another connection or
materialized aggregates.

## Approved qualification baseline

HAOS, Core 2026.11.0 minimum. Test baseline/current stable; record actual HAOS,
Supervisor, Python/SQLite. Container is outside V1 qualification. Backup uses the
Supervisor path; custom-URL distribution now uses HACS (ADR-0001).
