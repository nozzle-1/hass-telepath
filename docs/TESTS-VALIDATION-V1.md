# V1 test and validation strategy

Approved 2026-12-04. Implementation evidence is recorded in
[progress](AVANCEMENT-V1.md). Qualify the following scenarios incrementally.

## 1. Proposed levels and tools

- Python unit tests with pytest for transitions, permissions, time/calculations;
  controlled clock, no unnecessary real waits.
- Repository tests with real temporary SQLite files, matching PRAGMA and recorded
  version. In-memory DBs do not represent WAL.
- HA integration fixtures aligned to baseline; real WebSocket/service handlers,
  targeted fake notify transport for fault injection.
- TypeScript/Vitest for meaningful frontend behavior; Playwright browser journeys,
  including WebKit. These do not replace Safari, Companion WebViews or physical devices.
- Isolated native HA/Apple qualification with exact versions, outcomes, limits and
  reproducible scenarios.

Do not create a generic test framework. Test invariants, boundaries/failures rather
than mirroring implementation line by line.

## 2. Business invariants

One emission counts once regardless of devices. Instances retain definitions.
Participants cannot edit the other's states. Acknowledgement, response and
resolution are independent. Durable instance/event changes share a transaction.

Test all legal/illegal type transitions, simultaneous states, open-state repeat,
intentional identical requests, absent/cleared/out-of-scale intensity and catalogue
edits/archive while instances are open. Test concurrent command keys, reused keys
with different content, stale revisions, simultaneous end/expiration and terminal
commands. No catalogue name has hardcoded behavior. Fresh installation has no
signals; repeated initialization/restart preserves user-created signals without seeding.

## 3. Security at every entry point

For each command/service/read/subscription/export/response: A, B, outsider,
outsider admin, missing/disabled user and absent context. Inject `sender`,
`recipient`, fake `user_id`, foreign correlations and expired tokens. Revoke accounts
during subscriptions/exports; the next page must fail.

Same-named bus event without valid context: reject. Valid token/wrong user: reject.
Forged `device_id`: no privilege. Test label/message XSS, hostile SQL filters,
payload limits, CSV formulas and no sensitive logs/errors. Server administrators
remain outside file protection.

## 4. Storage, concurrency and shutdown

Interrupted transactions, full/read-only disk, BUSY, SQL timeout, worker error,
reopen, each supported migration and future-schema refusal without alteration.
Check `integrity_check`, `foreign_key_check`, segment/instance/event consistency
and absence of duplicates.

Simulate admission saturation, long analyses and backup while sending. Late commits
must not cause duplicate insert/send. Test refused admission, nondurable notifications
and visible state feedback. Demonstrate possible RAM loss on crash without reporting
it persisted. Never relaunch historical attempts on restart.

Repeated reload/unload, partial setup errors, cancellation during close: no orphan
task/connection/listener/timer or cross-thread connection access. Enable HA's
blocking-operation detector, including exports/large serialization.

## 5. Independent statistical oracle

Version a small timestamped fixture with hand-calculated expectations. For
`[10:00,11:00)` UTC: state A 09:50–10:20 contributes 20 min; B 10:10–11:10 contributes
50 min. Total 70 min, mean portions 35 min, never unique elapsed time. Exclude an
11:00 emission; a 10:30 response adds no emission.

Add open states, purged/anchored starts, post-shutdown expiration, intensity 2→4→
absent, unresolved requests, separate scales, renamed categories and archived signals.
Verify declaration means/sample sizes, missing ≠ zero, unknown post-purge delays
and frequency distinct from updates.

Test Europe/Paris March/October DST, UTC and fractional-offset zones; midnight
windows, ambiguous/nonexistent hours, ISO weeks crossing years, leap years and
12 rolling months. Cross filters, especially intensity/duration and direction/response.

API/table/CSV/JSON must agree, showing bounds/actual retained period. Concurrent
export/mutation/purge must produce a consistent result or explicit restart, never
a silent mixture.

## 6. Performance and resources

Measure on target hardware; record CPU/RAM/disk, HA/Python/SQLite and DB/WAL size.
Use illustrative 65,700 events/year, then 657,000 for headroom, with realistic
signals, long states, intensity changes, multiple targets and retained history.

Proposed targets, adjustable through documented measurement:

| Metric | Initial target |
|---|---|
| Nominal durable acceptance excluding transport | p95 ≤500 ms |
| First history page | p95 ≤500 ms |
| One-year statistics | p95 ≤2 s on nominal data |
| Telepath event-loop blocking | No blocking disk/SQL; no observed CPU callback ≥50 ms |
| Queues/exports | Always respect ADR-0007 bounds; no memory growth across pages |

Measure notify call and physical receipt separately; network/Apple is not a backend
SLA. Inspect SQL plans, WAL size, send latency under analysis/purge and RSS overhead.
If targets fail, fix/reopen ADR with measurements; do not hide failure using preemptive caches.

## 7. Apple and UX matrix

Record exact model/OS/Companion for iPhone, iPad and Mac. Test simple notification,
intensity, actions/context identity, replacement/removal, old actions after update,
concurrent devices, foreground/background/closed app, locked screen, offline,
multiple servers, removed services and revoked notification permission. Qualify
each platform rather than assuming iOS parity.

Full panel journey, one-press sending, individual favorites, network errors,
reconnect and degraded feedback. Keyboard, VoiceOver, focus, light/dark contrast,
zoom, touch targets, rotation, safe areas and reduced motion. Accessible tables
for important visualizations. Verify English/French, live HA language changes,
English fallback, translated accessibility/feedback/charts and unchanged user content.

## 8. Real backup/restore — delivery gate

Use isolated HA with dedicated accounts/data for every supported installation.
Never restore this test onto the active household instance.

1. Prepare edited/archived catalogue, preferences/favorites, history/intensity,
   open states/requests, multiple targets and nonempty WAL.
2. Create native configuration backup while sending/responding. Record freeze
   point and RAM-only data. Test excluding Recorder and inspect Telepath inclusion.
3. Inspect code, bundle, HA associations, Store and DB in archive. File presence
   alone does not prove validity.
4. Restore to a new environment; compare frozen data/statistics, integrity,
   versions, identity, expiration and purge.
5. No historical resend/accepted old action; controlled reassociation for invalid targets.
6. Inject failures/cancellation before/during/after copy, pre/post errors, restart
   and saturation. Demonstrate recovery without writing during active copying.

Retain reports/evidence without real sensitive data. Consistency/recovery failure
blocks V1 approval. Documentation alone is insufficient.

## 9. Specification traceability

| §17 criterion | Expected evidence |
|---|---|
| A↔B/outsider denial | API/service/auth tests and real use |
| Quick wording/dynamic catalogue | Apple UI, create/edit/archive without restart |
| Intensity/states/requests/expiration | Transition/conflict/restart tests |
| Three OS/multiple devices | Physical per-OS report, backend idempotence |
| Shared visibility/individual preferences | Permission matrix/UI journeys |
| Complete dashboard/filters | Statistical oracle, export, timeline, UX |
| Historical meaning/retention | Frozen versions, boundary/purge tests |
| Approved ADRs/verified APIs | Explicit approval register/version matrix |
| Nonblocking/storage/migration/pagination | HA detector, real SQLite, target measurements |
| Errors/saturation/security/time/DST | Fault injection and dedicated fixtures |
| Backup/restore without resend | Mandatory real concurrent WAL report |
| No context collector/documentation | Scope review/inspected release archive |

This strategy originally preceded implementation. Scripts/tests follow architectural
approval; document consistency approval alone does not prove runtime behavior.

## 10. Custom repository distribution

Verify repository packaging, GitHub URL addition using the current HACS route,
backend/compiled frontend installation and data-preserving update. Record HA
version, requested restart and no host compilation. Separately test repository
removal, configuration removal and uninstall without implicit history deletion.

## Approved qualification baseline

HAOS/Core 2026.11.0 minimum; test baseline/current stable and record actual HAOS,
Supervisor, Python/SQLite. Container is outside V1 qualification. Backups target
Supervisor; current custom-URL distribution uses HACS (ADR-0001).
