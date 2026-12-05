# Approved functional decisions — Telepath V1

These approvals supplement the specifications. Recording partial approvals did
not authorize implementation. The ADRs are now accepted by the final approval
recorded below. Explicit user approval of batch 1: “1 OK / 2 OK / 3 OK / 4 OK / 5 OK”.

## Batch 1 — Permissions, repetitions and storage failure

1. Each participant activates, updates and ends their own states. The recipient
   acknowledges and responds without disabling the other person's state. The
   author resolves or cancels their requests.
2. Every intentional pulse press is an emission. An active state is updated
   without counting another activation; another notification may be sent. Each
   intentional new request creates a distinct instance. Technical retries are
   deduplicated; active-state buttons indicate an update.
3. Both participants manage catalogue and retention; each manages personal
   preferences and favorites. Accounts and devices are configured administratively
   in HA. Reducing retention announces the data to be purged.
4. “Clear communication data” requires an HA administrator who is also a
   participant, with explicit confirmation. Delete history, states, requests and
   associated technical data; retain catalogue, associations and preferences.
   Existing backups remain unchanged. Invalidate in-flight actions to prevent
   deleted data from being recreated.
5. During storage failure, continue attempting notifications with “History not
   guaranteed”. Use a bounded RAM buffer and catch up without resending. An HA
   failure before persistence can lose data. At capacity, send notifications only
   without claiming a durable state change.

Related ADRs: 0003, 0004, 0007, 0010. This partial approval did not extend to their
other technical details or proposals.

## Batch 2 — Catalogue, responses and expiration

Explicit user approval: “6 OK / 7 OK / 8 OK / 9 OK / 10 OK”.

6. Every signal edit creates a new version. History keeps the original name,
   message and scale; open states and requests retain their definition until closed.
7. Archiving prevents new emissions but allows existing states and requests to
   finish. The signal remains visible in history and statistics.
8. The first valid response wins. Identical duplicates do nothing; a different
   response from another device reports an existing response. Updating a state
   invalidates old notification actions. The panel presents current actions.
9. Expiration is optional, disabled by default and configured per signal. States
   end as “expired”; requests become “expired”, never fulfilled. For pulses, only
   acknowledgement/response eligibility expires, not history. Updating does not
   automatically extend the deadline.
10. No intensity is preselected. A signal can be sent with a chosen level or none.
    Updates can change or clear it. Absence means “not provided”, never zero.

Related ADRs: 0004, 0005. The business meaning and label of expiration were
approved; its technical representation and other choices remained proposals.

## Batch 3 — Statistics and retention

Explicit user approval of items 11–15: “Everything OK”.

11. Average intensity per declaration, without duration weighting, with sample
    size. An unchanged update adds no sample. Exclude absent values and separate scales.
12. Durations use the part of each state inside the filtered period. Open states
    contribute until now and are marked. Overlaps add up; totals may exceed the period.
13. Use HA's configured time zone for display, filtering and grouping, shared by
    both participants even while traveling. Store timestamps in UTC.
14. Retain 12 rolling calendar months by default, configurable in whole months,
    with automatic daily purge. Increasing retention cannot recover deleted data;
    existing backups remain independent.
15. States and requests crossing the retention boundary remain usable with minimal
    information, but old details are deleted. Their start may be marked as earlier
    than the retained period; total duration and old delays may become unknown.
    Never close them artificially for a purge.

Related ADR: 0008. Exact UTC boundaries, purge time/batch size, configuration
limits and other technical choices remained proposals at this stage.

## Batch 4 — Technical foundation

Explicit user approval of items 16–20: “Everything OK”.

16. A Python custom integration configured in HA, containing backend and panel for
    a single pair, without an additional server.
17. A dedicated Lit/TypeScript panel with home, states, statistics, catalogue and
    settings. Ship compiled assets; no Node installation or build on HA.
18. Use HA's authenticated WebSocket connection for commands and changes, without
    polling or another token. Reconnect by loading current state without resending.
19. A dedicated SQLite database independent of Recorder for catalogue, events,
    states, requests and technical outcomes. Store account/device associations in
    integration configuration and small preferences in native HA storage. No ORM
    or database server.
20. A dedicated SQLite worker outside HA's event loop, ordered operations, bounded
    queues and paginated/limited analyses to preserve sending responsiveness.

Related ADRs: 0001, 0002, 0006, 0007. Minimum versions, chart library, SQLite
settings, performance budgets, backup and distribution still required approval.

## Batch 5 — Charts, notifications, durability, backup and distribution

User approval: “21 to 24 OK”; instruction for 25: “I want installation through the
HA Marketplace by adding a custom URL”.

21. Apache ECharts for charts and timeline, loaded when statistics open, with
    accessible tables or details.
22. Companion notifications, independent per-device attempts, actions only after
    platform qualification, and panel responses always available. Call success is
    distinct from delivery or reading.
23. SQLite WAL, synchronous=FULL, foreign keys enabled, local storage. Qualify the
    embedded version and actual behavior before delivery.
24. Native backup after completing transactions, stabilizing and closing the DB
    during copying. Keep notifications running with writes buffered in RAM. Resume
    without resending. Real concurrent tests are mandatory; structural failure
    reopens the ADR.
25. Distribution through HA Marketplace by custom GitHub URL replaces manual
    installation as the primary route. At this design stage, official documentation
    was checked for native Marketplace/custom repositories, a public GitHub
    repository, hacs.json and integration structure. No separate HACS was required
    by that proposed baseline. The proposed 2026.12.0 minimum was not implicitly
    approved and still needed comparison with the installed version.

Related ADRs: 0001, 0002, 0005, 0007, 0009. Recording these decisions alone did not
authorize GitHub publication, visibility changes or implementation. Consolidated
final approval was still pending at this stage. See README for the current HACS route.

## Approved compatibility target

User instruction: “HA 2026.11 minimum and HAOS”. The baseline is Home Assistant
Core 2026.11.0 or later on HAOS, replacing the proposed 2026.12.0. Container is
outside V1 qualification. No minimum HAOS/Supervisor version was established;
record versions actually tested. A support target is not compatibility evidence.

## Final approval

On 2026-12-04 the user approved the full design, ten ADRs and plan: “Yes, I approve
everything”. Incremental V1 implementation is authorized for HAOS, Core 2026.11.0
minimum, with custom-URL distribution. HAOS backup/restore and physical Apple
tests remain delivery gates, not completed results.

## Empty catalogue and language support

On 2026-12-05 the user requested removal of default signal suggestions, English
project text and a frontend following HA's language with English/French only.
New catalogues are empty. Existing user data is preserved. Unsupported UI
languages fall back to English; user-created content is not translated.
