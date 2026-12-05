# V1 implementation progress

This log records historical increments and their evidence at the time. Later
entries supersede earlier implementation limits and test counts. Default signal
seeding described in historical entries was removed on 2026-12-05.

## Current priorities

On 2026-12-04 the user prioritized statistics, categories, favorites and preferences
before states/requests. The [revised plan](PLAN-IMPLEMENTATION-V1.md#revised-implementation-priority--2026-12-04)
starts with existing pulse statistics, then shared categories and individual
settings. Initial pulse statistics, shared categories and initial favorites/
preferences are implemented; this changes implementation order, not V1 scope.

## Design approval

2026-12-04: final explicit approval, “Yes, I approve everything”. Ten accepted ADRs,
HA Core 2026.11.0/HAOS baseline, originally Marketplace custom-URL distribution
(later replaced by HACS). This authorizes work, not runtime compatibility claims.

## First increment — local SQLite qualification

Added `custom_components/telepath/storage.py`: single-thread worker, thread-owned
connection, admission bounded before executor, atomic transactions, errors observed
even after caller cancellation, WAL/FULL/foreign keys, close-for-copy barrier and
idempotent resume. No event-loop disk/SQL.

Backup/saturation refusals raise typed errors. At this stage the future coordinator's
approved degraded mode/RAM buffer were not implemented. The worker provides neither
notifications nor delivery guarantees.

Executed `python3 -m unittest discover -s tests -v`: real temporary SQLite files,
rollback, thread affinity, bounded admission, cancellation mid-transaction, backup
barrier, restored copy/integrity and idempotent resume/close. Local Python was
3.15.2; baseline HA requires ≥3.14.2. Repeat in HA qualification environment.

## Second increment — local authorization policy

Added `auth.py` following ADR-0003: distinct stable pair IDs, implicit routing,
outsider denial including admins, separate personal/recipient rights. Deletion
requires participant administrator and explicit Boolean confirmation; deletion
itself was not implemented.

Resolve/check both accounts on every call without caching. Missing/inactive accounts
suspend the pair. Future export pages/subscription publications must recheck the
guard; reconfiguration must replace it. HA authentication supplies identity;
repository supplies instance owner/recipient. Companion tokens/revisions remain
additional checks.

Local validation: **14 tests passed**, 8 authorization/6 storage. Both directions,
permissions, outsider admins, invalid confirmations, deleted/disabled accounts and
inconsistent resolver. These were HA-independent policy tests, not end-to-end
security evidence; no HA handler exposed the policy yet.

## Third increment — configuration and HA wiring

Added development manifest, FR/EN forms/translations, one Config Entry/runtime.
Select active nonsystem accounts and actually registered `notify.mobile_app_*`
services. Require distinct accounts and ≥1 target each. Admin reconfiguration changes
targets, but rejects identity reassociation until a historical procedure exists.
Administrative permissions come from native HA configuration endpoints.

Registered strict-schema `telepath/bootstrap` derives connection identity and uses
the shared guard, rejecting extra fields. At this stage it returned current identity,
implicit routing and technical foundation status, not catalogue/communications.
WebSocket dispatchers remain registered after unload and refuse calls without
capturing the previous pair's runtime.

Setup opens the worker before publishing runtime and closes it on failure.
Unload/HA stop preserve the DB. `backup.py` drains/closes/resumes SQLite. A shared
barrier serializes setup/unload/backup and prevents configuration/reopen even if
backup began without a loaded runtime. Cancelled pre-hook after close undoes pause;
failed post-hook exits backup mode with storage failed. No preference Store,
business RAM buffer or notifications existed in this increment.

Local qualification: HA **2026.11.0** in `.venv`, Python **3.14.8**, SQLite **3.54.1**,
macOS. Real HA auth manager, accounts, services, Config Entries, schemas and handlers;
recording WebSocket transport, no HTTP server/Supervisor. Conditional HA suite,
pinned `requirements-test.txt`, added CI (not yet run on GitHub).

Coverage: valid/invalid forms, single pair, target edits, reassociation refusal,
A/B/outsider admin, injected identity, revocation, setup failure, reload/stop,
backup without runtime, pre-hook cancellation/post-hook failure, concurrent setup
and shutdown during backup.

Result: **31 tests passed** (17 HA, 8 authorization, 6 storage). Without HA under
Python 3.15.2, 14 run/17 explicitly skipped. Four manifest/translation JSON files
parsed; `git diff --check` passed.

## Remaining work at that stage

Development manifest existed, no release/published Marketplace route. Next:
compiled Lit rendering, Companion context, real isolated HAOS/Supervisor backup/
restore, then further business/notification/UI/statistics/retention qualification.
Future mutation handlers/services/subscriptions must share the guard.

The initial six local tests never replace mandatory real concurrent HAOS backup/
restore. No household production, native backup/restore, Apple device or GitHub
publication was tested. This foundation was not a delivered/qualified V1.

## Fourth increment — local qualification panel

Vite-built Lit/TypeScript `telepath-panel`, local bundle included. Register static
route once, remove panel on unload, restore on reload. Wiring failure closes worker
before runtime publication. Declare HA `http`, `frontend`, `panel_custom` dependencies.

Use only `hass.callWS` bootstrap, no token/polling. Distinguish connecting, denied,
integration unavailable and backup. Ignore stale responses after disconnect,
account change/reconnect. Navigation remains visible to outsiders, but server guard
protects data. No personal IDs displayed; HA menu, accessible status/native theme.

**33 Python tests passed**, including panel load/reload, one static route and failed
registration. HTTP boundary was a collector, not actual HTTP/browser/Apple evidence.
Rebuild with `npm ci --prefix frontend` then `npm run build --prefix frontend`;
CI checks committed bundle/source agreement.

Next: actual rendering, Companion context and isolated Supervisor restore before
closing phase 1. Verified Lit 3.3.1, TypeScript 5.9.3, Vite 7.3.8, exact lockfile;
bundle approximately 23 KB (8 KB gzip). TypeScript/build passed; npm audit reported
no vulnerability at build time. Sources: [Lit properties](https://lit.dev/docs/components/properties/),
[Vite build](https://vite.dev/guide/build.html), locally installed HA 2026.11.0
`panel_custom`/`frontend`/`http` interfaces.

## Fifth increment — panel behavior tests

Added pinned Vitest/happy-dom suite. Eleven cases: authenticated bootstrap,
unauthorized/unavailable/transient errors/retry, backup/storage errors, late
responses on account/disconnect/reconnect/removal/reattachment, no request on ordinary
HA updates. Never display raw server error messages.

CI now runs frontend tests before build. **11 frontend/33 Python tests passed**,
TypeScript/build/diff checks passed, compiled bundle unchanged. Node 24.21.0,
Vitest 5.1.2, happy-dom 21.0.4.

Simulated DOM does not qualify Safari/WebKit, real WebSocket or Companion. Phase 1
remained open for those and isolated Supervisor backup/restore. No signal/notification sent.

## Sixth increment — Companion action qualification guard

Added `companion.py`, no active listener/send: opaque 256-bit random tokens,
SHA-256 server binding, recipient guard, revision/closed/deadline checks after
account resolution. Deny missing context, sender, outsider admin, invalid token
and revoked accounts. Errors contain no token/communication metadata.

Validation is deliberately nonconsuming. Future repository must load bindings and
commit transitions under serialization with transactional duplicates/conflicts.
This does not prove business idempotence, persistent bindings or real Companion
identity. No HA bus action was handled yet.

**40 Python tests passed**, including seven new guard tests. Local Docker was
running but browser tooling unavailable; no additional visual evidence. Physical
Apple and Supervisor restore still required to close phase 1.

## Seventh increment — panel pulse sending

User priority: defer Companion-response qualification and advance sends to configured
notify targets. User confirmed local Docker panel operation; this does not cover
physical Apple or Supervisor backup.

At that time six initial pulses were seeded with persistent UUIDs/versioned
definitions. State/request examples were not converted to pulses. Atomic SQLite
0→1 migration, future-schema refusal, foreign keys, separate business journal/
per-target attempts, no public Telepath data event. Lifecycle/editor work remained.
**Default seeding was removed on 2026-12-05; new catalogues now start empty.**

`telepath/send`/`telepath/command` use connection identity/shared guard. Clients
supply only UUID command key, signal ID/version. Implicit routing and server
messages; reject identity/content/target injection. Per-actor identical keys return
the same result across reloads; changed content conflicts. No automatic startup/
restore resend; interrupted attempts remain unknown. Call success is not delivery/reading.

Existing Companion services, Apple sound disabled, opaque per-instance tag,
maximum four concurrent calls and ten-second timeout. Isolate missing/failing/
timed-out targets. RAM admission/ledger bounded to 256. Admitted commands survive
client disconnect. After 500 ms commit wait, sending can proceed as history pending;
retry recoverable writes with increasing delay, never notifications. Shutdown
drains within bounds, cancels remaining waits and reports nondurable counts without content.

**Increment limit:** keys absent from RAM require successful disk idempotency lookup
before admission. Already unavailable/backup-paused DB therefore rejects new sends
explicitly. This temporary behavior does not complete ADR-0007 degraded mode; it
avoids repeating an old command whose result cannot be read. Admitted commands
retain catch-up. Editing/intensity/states/requests/preferences/statistics/retention
were outside this increment; no deliverable V1 claim.

Panel then showed six buttons/message previews, no required text/recipient,
per-signal feedback with separate persistence/call outcomes. Block in-flight double
clicks, explicit same-key recovery, status-only durability checks, no offline replay.
UUIDs use `crypto.getRandomValues` on local HTTP. Late results do not cross sessions.

**57 Python tests** (13 new real-SQLite repository/coordinator and four HA API
journeys), **18 frontend tests**, TypeScript/build passed. Simulated sends only;
compiled assets included, no physical notification qualification.

Restarted local Docker after build; updated bundle containing `telepath/send`
served HTTP 200 (29,456 bytes). This proves asset serving, not visual rendering or receipt.

## Eighth increment — optional pulse intensity

SQLite schema 2; transactional 1→2/0→2 without rewriting historical commands.
Definitions can declare integer scales within 1–5. Then-initial six pulses had no
scale; configuration awaited catalogue editor, with no manual setup requirement.

WebSocket intensity is optional and checked against version before admission and
again transactionally. Absence is NULL, never zero. Store in command/event and add
to notification. Recovery keeps original intensity; key reuse with another value
conflicts. Old no-intensity fingerprints remain compatible.

Panel selector appears only for scaled definitions, initially “No intensity”.
Reset after success, retain on uncertain recovery and clear at session change.
Then-initial catalogue therefore showed no new selector.

**60 Python/21 frontend tests passed**, TypeScript/build passed. Actual schema-1
history migration, key compatibility, missing/value distinction, Boolean/fraction/
out-of-scale rejection, HA API roundtrip and coordinator reset recovery. Simulated
notifications only. States/requests/editor/statistics remained pending.

## Ninth increment — pulse catalogue editing

Private participant-only `telepath/catalogue/edit`: create/edit/archive, configurable
name/message/MDI icon/optional scale, bounded server validation, no notification.
Categories/colors/editable order/favorites/archive restore/state/request remained pending.

Every edit adds an immutable definition and checks displayed version transactionally.
Archive retains history/commands. Old commands can be queried/retried without
renotification; new sends with stale/archived definitions fail. Admitted commands
keep frozen definitions. No schema-2 migration needed.

Editing/admission share serialization; protect commit/cache publication from client
cancellation. Bound edit tasks and await unload. Backup blocks new writes. Apply
returned catalogue after success, discard old-session responses. Other sessions
refresh manually; no invalidation subscription. Ambiguous save requires refresh
before retry, especially creation to avoid duplicates.

**65 Python/24 frontend tests passed**, TypeScript/build/diff passed. Coverage:
immutable history, archive/old command, scaled creation, invalid fields, concurrent
conflicts, backup, cancellation, A/B/outsider/revocation, forms and no raw error leak.
No browser/physical/Supervisor qualification or physical notification.

## Tenth increment — restoring archived signals

Private catalogue now includes `archived`. Panel separates active/archive; archives
have no send/edit controls, only explicit restoration. Server rejects new archived sends.

`restore: true` requires ID/version under existing participant guard, serialization,
backup/session checks. Transaction copies immutable definition to a new version,
retaining position/scale/history and sending nothing. Old versions stay invalid;
historical command lookup remains. No schema-2 migration.

**66 Python/25 frontend tests passed**, TypeScript/build passed. Active-signal restore
refusal, revision conflicts, contradictory operations, retained definition,
SQLite reload, old-version refusal, new send and archive UI. Compiled bundle included.
No extra Apple/Supervisor test. Categories/favorites/states/requests/statistics remained.

## Eleventh increment — pulse ordering

“Move up/down” under signal management swaps adjacent active signals, skipping
archives. Shared order persists without migration. Both definitions gain immutable
versions atomically, rejecting stale edits. No notifications; existing guard,
serialization/backup barrier apply.

**68 Python/26 frontend tests passed**, TypeScript/build passed. Durable order,
neighbor versions, conflicts, bounds/direction validation, API/UI commands. No
extra browser/physical test; categories/favorites/states/requests/statistics remained.

## Twelfth increment — drag-and-drop ordering

Pointer Events “Move” handle supports mouse/touch to another signal's position.
Highlight targets; cancelled/outside drops do nothing. Keyboard move buttons remain.
Session changes cancel gestures. No notifications.

`move_to` checks source/target revisions, atomically rotates/version-updates all
shifted signals. Archives retain positions and are skipped. Errors preserve displayed
order and request refresh; no chain of partial mutations.

**69 Python/27 frontend tests passed**, TypeScript/build passed. Both directions,
invalid/stale-target rollback, cancelled gesture and single command. Actual
Safari/Companion/touch still requires physical qualification.

## Initial pulse statistics — 2026-12-04

Worker-based `statistics.py`, private `telepath/statistics`; guard supplies identity/
other participant and rechecks after reading. UTC seconds `[start,end)`, ≤366 days,
≤10,000 events, reject overflow without partial totals. Convert stored milliseconds
to HA local days including DST. No migration/purge.

Panel: 7/30/90/366 rolling days, sent/received/both. Count persisted emissions once
regardless of device fan-out. Rank historical signal/version definitions; mean only
provided intensities, sample/missing count and explicit scale; no mixed-scale mean.
Daily histogram/accessible table includes zero days. Load on demand, clear on session change.

**74 Python tests passed**, including HA handlers and four SQLite statistical tests
(bounds/fan-out/direction/limit/versions/missing values/spring DST), **29 frontend**,
TypeScript/Vite passed. No additional physical browser/Companion/HAOS evidence.

Not the complete V1 dashboard: custom periods, shared filters/categories, lazy
ECharts, heatmap/timeline/export/retention remained. States/requests/durations/delays
explicitly unavailable. Exclude unpersisted history.

## Panel tabs — 2026-12-04

Three tabs: Send (sending/intensity), Catalogue (create/edit/order/archive), Statistics
(filters/counts/tables/histogram). No management actions on sending cards. Inactive
panels use `hidden`; drafts/filters/results survive navigation. Uncertain-command
safeguards remain; session change resets initial tab.

Responsive HA-themed cards/empty states/metrics/horizontally scrolling tables.
ARIA tabs with single selection, roving focus and arrows/Home/End. No tab-change
network request; statistics remain on demand.

**32 frontend tests/build passed**. Automated browser unavailable; no real visual/
Apple qualification.

### Mobile-first bottom navigation

Three tabs beneath content with icons above labels, ≥60 px touch targets and iOS
safe areas. Bounded-height column, only central content scrolls; navigation remains
visible without covering final items or HA sidebar. Keyboard/drafts unchanged.
**32 frontend tests**, TypeScript/Vite/diff passed; physical rendering unqualified.

### Navigation/overflow correction

After user feedback, replaced parent-relative height with explicit `100dvh`
(`100vh` fallback) and three-row header/shrinkable scrolling center/bottom grid.
Statistics cannot enlarge the center row. Inline SVG navigation avoids lazy MDI loading.

Mobile defaults, improved spacing/filters above 700 px, width constraints, shrinkable
metrics, keyboard-scrollable table regions, lateral safe areas. **33 frontend tests**,
TypeScript/Vite passed. Safari access was rejected by approval control; no real visual claim.

## Shared categories — 2026-12-05

Transactional SQLite schema 3 from 0/1/2. Existing definitions stay uncategorized.
Create/rename/archive/restore categories in Catalogue, optional assignment in pulse
editor, home/statistics filters (all/uncategorized/stable ID, including archives).

Immutable definitions retain category ID/label. Rename versions associated current
definitions atomically; past emissions keep historical labels. Reassignment never
reclassifies history. Archived categories reject new assignments while existing
signals remain usable/editable. Sort by name; no custom category order.

Private version-checked mutation uses participant guard, bounded admission,
serialization/cancellation protection/backup barrier. No notification. Other sessions refresh.

**77 Python/35 frontend tests passed**, TypeScript/Vite, bundle included. 1→3/2→3
migrations with history, historical rename/reassignment isolation, archive/conflicts,
API rights/cache publication, forms/filters and session clearing. No extra physical/
Companion/HAOS backup evidence.

## Personal favorites and preferences — 2026-12-05

Stable-ID favorites from home cards, “My favorites only” filter and remembered
category filter. Native HA Store per participant, loaded before runtime publication.
Archived favorites remain remembered but unsendable. Shared catalogue/order unchanged.

Private `telepath/preferences`, no client owner ID, both-account guard/reference
validation. Writes serialized with backup/unload; success awaits actual `Store`
save, no deferred persistence. Discard late session responses and clear private
panel data. Concurrent sessions refresh manually; last received preference write wins.

**78 Python/36 frontend tests passed**, TypeScript/Vite, bundle included. HA outsider
refusal, deduplication, A/B isolation, invalid references, reload/backup freeze.
Frontend restoration/removal/account change. No extra real visual/HAOS restore.
Statistical preferences/dedicated Settings remain pending.

## Pulse heatmap and timeline — 2026-12-05

Statistics returns 168 ISO weekday/local-hour cells and latest 200 selected emissions
in chronological order. Overall 10,000 limit remains, no partial overflow totals.
Counts/grid/timeline share one read and period/direction/historical-category filters.
Add repeated local hours together in grid; expose offsets in timeline. Historical
labels/versions/scales. Keyboard-accessible numeric colored grid/tabular timeline.

**80 Python/37 frontend tests passed**, TypeScript/Vite, bundle included. New
hand-calculated repeated Paris hour, half-open bounds and direction/count/grid/
timeline agreement. No Apple/HAOS visual evidence. ECharts, export, more filters/
retention remained pending.

## Interactive pulse charts — 2026-12-05

User priority: charts before exports. Three ECharts 6.1.0 charts: daily histogram
with zoom, horizontal historical-definition ranking (scroll beyond eight versions),
weekday/hour heatmap. Existing filters feed charts/tables from one response; no
extra API or divergent client aggregate. Keep zero days/separate definitions.

Separate local lazy SVG engine loaded with statistics results, then approximately
242 KB extra gzip and 18 KB main panel gzip. No CDN. ResizeObserver, no animations,
non-HTML tooltips. Dispose on data replacement/tab close/session change. Accessible
numeric tables remain, including renderer failure.

**40 frontend tests passed**, TypeScript/Vite, bundle included; npm audit clean at
that time. Zero values, historical versions, heatmap coordinates, replacement,
disposal and failure fallback. No extra visual browser/Apple/HAOS tests. Export
still deferred; graphical intensity/additional filters/retention remained.

## Chart initialization correction — 2026-12-05

After reported empty containers, defer until a frame where all three containers
have visible widths. Observe each and resize on reveal; explicit initial SVG
sizes. Added loading/retry states.

**45 frontend tests passed**, including actual ECharts/SVG in simulated DOM,
panel→statistics→three SVGs and hidden→revealed container. TypeScript/build passed.
Previous module was served HTTP 200 locally. Browser access denied; exact user
browser symptom/corrected visual rendering therefore unqualified.

## Confirmed chart engine failure cause — 2026-12-05

Dimensions alone were insufficient. Vite library builds retained ECharts/zrender
`process.env.NODE_ENV`; browsers have no `process`, so imports failed before rendering.
Reproduced from shipped bundle with that global removed in isolation: zrender class
initialization failed. Prior Node tests masked the dependency.

Build now replaces `process.env.NODE_ENV` with the production constant. Mandatory
post-build verification imports the compiled engine without `process` and requires
three data-rendered SVGs. Old bundle fails, new passes. **45 frontend tests** and
TypeScript passed. No browser visual access acquired.

## Empty catalogue and English/French frontend — 2026-12-05

Removed default signal definitions and production seeding. A fresh setup/bootstrap
returns an empty catalogue. Initialization never adds suggestions; existing signals,
versions and history are preserved. Tests create explicit fixtures instead.

Project README, specifications, design, ADRs and development/validation/progress
files are now English. System source text uses English. French remains in separate
HA/frontend translation dictionaries and deliberate user-content test fixtures.

Frontend follows HA's locale/interface language: French (including regional variants)
or English, with English fallback. Localized navigation, empty states, editors,
validation, status/toasts, accessibility text, statistics and charts. Language
changes update without reloading server data or translating participant content.
A separate shared localization chunk avoids coupling lazy chart imports to panel
registration. Compiled frontend included.

Validation: **82 Python and 58 frontend tests passed**, plus TypeScript/Vite and compiled browser chart verification.
Tests cover empty fresh setup, preservation through migrations/reloads, dictionary
parity/interpolation, live language switching/fallback, historical labels and chart
language/disposal. Local tests do not qualify physical Apple or HAOS backup/restore.
