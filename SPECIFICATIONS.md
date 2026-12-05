# Telepath — V1 functional and technical specifications

**Status:** design reference for Codex, originally written before implementation.
The [approved decisions](docs/ARBITRAGES-V1.md) record subsequent approvals and changes.

## 1. Purpose

Telepath is a custom Home Assistant (HA) integration allowing two people to
silently communicate emotions, feelings, needs, information and personal
boundaries when they cannot or do not want to speak.

Three pillars: **communicate instantly, record automatically, review visually**.
Statistics support personal analysis and notes kept outside Telepath. The app
must not become a psychological tracking tool.

Priorities: easy use under stress or cognitive overload, reliable transmission,
an extensible catalogue, low HA overhead and native backup compatibility.

## 2. Approved decisions and open choices

| Subject | Decision |
|---|---|
| Name | Telepath |
| Proposed HA domain | `telepath` |
| Participants | Two existing HA accounts |
| Authentication | Native HA, no additional account |
| Routing | Implicit A to B and B to A |
| Catalogue | Shared, dynamic, editable in the UI; empty on first installation |
| Platforms | iOS, iPadOS, macOS |
| Notifications | HA Companion, multiple devices per person |
| History and statistics | Available to both participants |
| Retention | One rolling year by default, configurable |
| Backups | Native HA compatibility required |
| Preferred storage | Dedicated SQLite, independent of Recorder, subject to approval |
| Technical stack | Define and justify through ADRs before implementation |
| Device context collection | Outside V1, deferred to V2 |
| UI languages | Follow HA language: English/French; otherwise English |

Architecture choices below originated as proposals to verify, not tested APIs or
implementations. Do not treat unresolved choices as approved decisions. Consult
the ADRs for their subsequent approval status.

## 3. Telepathic communication

Notifications sound like perceptions by the recipient's phone rather than direct
messages from the sender: “I feel…”, “I detect…”, “I sense…”. Both participants
understand and accept this convention; these are not actual detections. The
system still retains the sender's identity for routing and history.

### No default signal suggestions

The catalogue starts empty. Participants create their own names, messages,
categories and signal definitions. No business logic depends on a particular
signal. Updates preserve existing signals and their history. User-created content
is not translated when the UI language changes.

## 4. Authentication, participants and routing

- Reuse two existing HA accounts. Initially associate stable HA IDs and notification targets.
- Derive the sender from the authenticated server context; never trust a client-supplied sender ID.
- Automatically select the other participant as recipient. No recipient selector.
- Reject unknown or unauthorized users, including reads, subscriptions and exports.
- Verify authentication context at every entry point. Do not assume automation actions
  or Companion callbacks always carry a trustworthy `user_id`.

Conceptual example (API to be defined):

```yaml
action: telepath.send
data:
  signal: user_defined_signal_id
  intensity: 3
```

No `sender` or `recipient` field is needed.

## 5. Dynamic catalogue

Create, edit, archive and organize signals and categories graphically. Adding a
signal must require no code, new automation, dashboard edit, HA restart or
signal-specific statistics query.

Properties: stable ID, name, category, icon (MDI considered), color, message, type,
optional intensity, optional acknowledgement, optional predefined responses,
optional expiration, display order, active/archived status and definition version.
Preview the button and notification. Categories and ordering are configurable;
favorites are individual.

Illustrative data shape only, never seeded as a suggestion:

```yaml
id: user_defined_signal_id
label: User-defined name
category: user_defined_category
icon: mdi:signal-variant
color: orange
message: "User-defined message"
type: state
intensity:
  enabled: true
  min: 1
  max: 5
acknowledgement: true
actions:
  - id: understood
    label: "Understood"
expiration: null
```

Retain historical versions or an equivalent mechanism. Editing or archiving a
signal must not change the meaning of past events.

## 6. Business model

| Type | Lifecycle |
|---|---|
| `pulse` | One-time emission without persistent state |
| `state` | Activation, update, deactivation or expiration |
| `request` | Creation, optional response/acknowledgement, resolution or cancellation |

Intensity is optional for every type, initially on a 1–5 scale. Record changes;
do not equate intensity with urgency. Several states may coexist, such as verbal
unavailability and wanting proximity. A personal boundary does not require the
recipient's approval.

## 7. Apple notifications and multiple devices

Use HA Companion on iOS, iPadOS and macOS without an additional native app. Allow
selection of available targets (`notify.mobile_app_*` services where appropriate).

- Send to the recipient's configured devices without choosing on every emission.
- Give each business signal one stable correlation ID regardless of device count.
- Record per-device technical outcomes without inflating business statistics.
- Failure on one device must not prevent other attempts.
- Support actionable notifications, contextual responses and acknowledgements
  according to the definition.
- Correlate responses with the original signal; handle duplicates, stale responses
  and conflicts between devices idempotently.
- Update/remove state notifications where supported, while always synchronizing
  server business state.
- Verify capabilities separately on all three platforms. Provide panel responses
  wherever Companion functionality is unavailable.

Distinguish acceptance, event persistence, notification call success/failure,
explicit acknowledgement, response and resolution. A successful call proves
neither delivery nor reading. Acknowledgement does not prove a boundary was respected.

Notifications can include a user-defined title, message, intensity and configured
actions. They are data driven, with no built-in signal suggestions.

## 8. User interface

A dedicated HA panel, responsive, mobile first, compatible with light/dark themes
and target Apple platforms. Select the technology through an ADR.

A simple signal takes one press, with an additional intensity interaction only
when needed. No recipient selection, required text or systematic send confirmation.
Use readable accessible buttons and reliable feedback. Statistics and configuration
must not add friction to sending. Localize system text, forms, feedback, accessible
labels and charts using HA's UI language. Support English and French only, with
English fallback. Project documentation uses English.

| Area | Features |
|---|---|
| Telepath home | Individual favorites, categories, quick sending, intensity |
| States | Both participants' states, intensity, start/duration, update/end, open requests |
| Statistics | Metrics, charts, timeline, event details, filters, exports |
| Catalogue | Create, edit, archive, categories, preview |
| Settings | Participants, devices, preferences, favorites, retention, privacy |

Check business permissions for state mutations. Shared visibility does not grant
the other participant permission to edit a personal state.

## 9. Statistics dashboard — a major V1 feature

Trace events and states, identify temporal patterns and provide data for external
personal notes. Do not build a diary or situation-tracking system.

### Metrics and visualizations

- Sent/received counts, frequency by signal/category and state activation counts.
- Daily, weekly or monthly frequency histograms and signal ranking.
- Declared intensity minimum, maximum, average and evolution; explain aggregation
  and sample size.
- Individual, average and cumulative state durations, marking still-active states.
- Weekday/hour heatmap.
- Explicit acknowledgement and request resolution delays when known.
- Multi-signal timeline: pulse markers, state segments, stepped intensity curves,
  correlated requests/responses, period selection, zoom and event details.
- CSV/JSON exports for external use; no PDF reports.

### Shared filters

Preset/custom periods, direction (sent/received/all relative to the user), category,
signal multiselect, type, intensity, weekday and time window. New signals appear
automatically in filters and analyses.

### Calculation rules

- Count each business emission once. Device fan-out, responses and updates are not new emissions.
- Missing intensity is not zero. Declared levels are not continuous measurements.
- Define averages explicitly: per declaration, or duration weighted if chosen.
- Intersect state intervals with the filtered period, including states starting
  before it and still active. Distinguish explicit endings and expiration.
- States can overlap; summed durations are not unique elapsed time.
- Store UTC; display and group in the configured local time zone, handling DST.
- Emission frequency does not directly measure wellbeing; sequence does not prove causation.
- No automatic psychological interpretation. Advanced correlations are outside V1.

## 10. Architecture and technology

Preferred architecture: modular, event-driven custom HA monolith, integrated
panel, WebSocket API and proposed state-change subscriptions. No microservices,
broker or external database server is needed.

Codex must choose and justify the actual stack: HA-conventional backend, SQLite
access, frontend, chart library, packaging and distribution. Consider HA/Apple
compatibility, simplicity, maintenance, resources, security, backups and durable dependencies.

Suggested modules under `custom_components/telepath/`: configuration, catalogue,
routing, notifications, states, repository/database, statistics, migrations,
backup, API, translations and frontend. Avoid excessive decomposition.

## 11. Persistence and protecting HA

### Preferred storage

A dedicated SQLite database, independent of Recorder, for versioned catalogue,
events and open states/requests. HA Storage (`homeassistant.helpers.storage.Store`)
was considered for participants/preferences; validate the split through ADRs.

```text
/config/
├── custom_components/telepath/   # code and frontend
├── .storage/                     # HA/Telepath configuration
├── telepath/telepath.db           # business data
└── home-assistant_v2.db           # HA Recorder, untouched
```

Resolve paths through appropriate HA mechanisms. Keep persistent data in HA's
backed-up configuration, outside the code directory. Do not alter Recorder or
systematically duplicate events there.

### Illustrative model

Tables: historical `signal_definitions`, `categories`, `events`, `active_states`
(and open requests), schema version (`PRAGMA user_version` or equivalent).
Participant identifiers must remain stable and consistent after restoration.

```sql
CREATE TABLE events (
    id              INTEGER PRIMARY KEY,
    timestamp       INTEGER NOT NULL,
    actor_id        INTEGER NOT NULL,
    recipient_id    INTEGER NOT NULL,
    signal_id       INTEGER NOT NULL,
    signal_version  INTEGER NOT NULL,
    event_type      INTEGER NOT NULL,
    intensity       INTEGER,
    correlation_id  INTEGER,
    payload         TEXT
);
```

Add constraints, foreign keys, unique correlation IDs and explicit actor/recipient
semantics for responses and system transitions. Integer IDs are a proposal, not
a requirement. Consider UTC milliseconds and optional JSON for extra data. No
device-context snapshots in V1.

Candidate events: `signal.emitted`, `signal.dispatched`, `signal.dispatch_failed`,
`signal.acknowledged`, `signal.responded`, `state.started`, `state.updated`,
`state.ended`, `state.expired`, `request.created`, `request.resolved`,
`request.cancelled`. Define cardinality/correlation first. No complete Event
Sourcing framework. Update active states and associated events transactionally.

Candidate indexes: timestamp, (signal_id, timestamp), (actor_id, timestamp),
correlation_id. Adapt to real query plans and direction filters.

Proposed SQLite settings: `journal_mode=WAL`, `synchronous=FULL`,
`foreign_keys=ON`, `busy_timeout=5000`. Verify embedded version, WAL safety,
per-connection settings, disk support and backup behavior. Record durability/
performance decisions in an ADR.

### Performance requirements

- No blocking disk/SQL in HA's event loop; evaluate a worker or `aiosqlite`.
- Serialize writes, use short transactions and bounded queues where needed;
  specify saturation behavior. No silent loss.
- Persist promptly; distinguish acceptance, persistence and transmission.
  Storage failure must not block notifications; notification failure must not erase the event.
- No permanent polling, unnecessary periodic writes or continuous statistics.
  Required expiration/purge tasks are allowed.
- On-demand SQL aggregation, parameterized queries, pagination, concurrency/volume
  limits; never load the whole history into RAM.
- No ORM, complex cache or materialized aggregates without evidence; measure first.
- Clean shutdown/unload: complete or report pending writes, close connections and cancel tasks.
- No systematic `VACUUM`. Avoid personal data in HA logs.

Illustrative sizing: 2 people × 30 signals/day × 3 events × 365 days = 65,700 events/year.
At an assumed 512 bytes/event including indexes: about 33.6 MB/year excluding
temporary WAL/backups. This is a hypothesis, not a benchmark. A dedicated database
still shares HA's physical resources and does not guarantee zero overhead.

## 12. Retention and purge

Retain one rolling year by default, configurable independently of Recorder.
Specify calendar convention and schedule in an ADR.

Purge automatically, asynchronously and in bounded efficient batches. Preserve
open states/requests, minimal information for durations crossing the boundary
and referenced signal versions. Define a boundary strategy without retaining
expired events unnecessarily. Statistics reflect the actually retained period.

Old backups may contain purged data; Telepath retention does not change existing
HA archives. Apply the current retention policy after restoration.

## 13. Native HA backup and restore

A native backup including configuration must restore code, frontend, accounts/
associations, configured targets, catalogue/versions, categories, preferences,
favorites, history and active states. Recalculate statistics.

Do not assume copying an open WAL database is consistent or every `/config` file
is included. Verify exclusions, behavior and APIs on the target HA version.

Consider official pre/post backup hooks if suitable. Suspend writes, drain
transactions, checkpoint appropriately and stabilize the database during copying.
Resume on success, failure and cancellation. An alternative is a consistent
SQLite backup API snapshot integrated into HA with an explicit restore source.

Notifications continue during backups. Defer writes in a bounded queue and make
the risk of losing unpersisted data during a crash explicit. Always resume writes;
avoid permanent blocking.

After restore, recover states, process overdue expirations and purge according to
policy, invalidate stale actions and never automatically resend past notifications.
Validate the real archive and restore path with concurrent writes and WAL.

## 14. Privacy and security

Business data is sensitive and shared by the two participants. Enforce server-side
authorization for all operations; hiding a panel is insufficient. Shared history
does not imply permission to change another participant's state. Define settings
and destructive-operation permissions explicitly in ADRs.

Protect inputs, SQL, exports and frontend rendering. Avoid sensitive logs and
public events. Explain exposure through lock-screen notifications, downloaded
exports and backups. No Telepath telemetry or external analytics. Companion
notifications may depend on their delivery infrastructure. Server administrators
and backup holders are outside application-level file privacy protection.

## 15. Outside V1

- V2: GPS, HA zones, physical sender-device identity, activity, battery, network
  data, physiological/other sensors, contextual snapshots and geographical statistics.
- Notes editor, diary, situation entities, personal tags and automatic contextualization.
- AI, emotion detection, psychological analysis, advanced temporal correlations,
  automatic reports, PDFs and advanced haptic language.
- Additional Apple native app, external infrastructure and unrequested features.

Do not add disabled collectors or artificial V2 scaffolding. Clean migrations
and an extensible model are sufficient.

## 16. Mandatory ADRs for Codex

**Architecture Decision Records are mandatory.** Before coding relevant components,
write structural ADRs, submit them for approval and never treat proposals as
accepted. Version and maintain them consistently with this file.

Suggested location: `docs/adr/NNNN-title.md` with an index; respect repository conventions.

```markdown
# ADR-NNNN — Title
- Status: proposed | accepted | rejected | superseded
- Date: YYYY-MM-DD
- References: requirements, documentation, related ADRs

## Context and problem
## Constraints and decision criteria
## Options considered
## Comparison and tradeoffs
## Decision and rationale
## Positive and negative consequences
## Risks and mitigation
## Validation (tests, measurements, criteria)
## Reassessment / migration conditions
```

Include credible alternatives, reasons, limits, verified technical references and
validation plans. Do not merely justify a predetermined technology afterward.
Keep superseded decisions linked to their successors.

| Subject | Questions |
|---|---|
| HA integration/distribution | Architecture, lifecycle, minimum version, installation/HACS |
| Frontend/API | Framework, panel, WebSocket, charts, Apple accessibility |
| Identity/authorization | Participants, implicit routing, checks, destructive operations |
| Business model/catalogue | Types, transitions, versions, idempotence, IDs, archive |
| Apple notifications | Per-OS capabilities, targets, acknowledgements, conflicts, fallback |
| Persistence | SQLite alternatives, HA Storage, schema, migrations, transactions |
| Concurrency/performance | Nonblocking access, queues, backpressure, durability, measurements |
| Statistics/retention | Calculation semantics, time boundaries, purge, active states |
| Backup/restore | Actual hooks, WAL, recovery and restore tests |
| Privacy | Visibility, export, deletion, backup/notification risks |

Combine related decisions when justified; avoid trivial ADRs. Every lasting
structural choice/tradeoff must be traceable. User decisions constrain ADRs and
cannot be reopened without justification and approval.

## 17. Acceptance criteria

### Functional

- [ ] A↔B without recipient choice; third users rejected.
- [ ] One-press simple signal with reliable feedback and telepathic wording.
- [ ] UI signal creation/edit/archive adapts UI/statistics without restart.
- [ ] Intensities, simultaneous states, requests, expiration and responses work with history.
- [ ] Notifications verified on iOS/iPadOS/macOS; limitations/fallback documented.
- [ ] Multiple devices do not multiply emissions; idempotent acknowledgement.
- [ ] Both participants access history/statistics with individual preferences.
- [ ] Consistent filterable dashboard, frequencies, intensities, durations, heatmap and timeline.
- [ ] Catalogue changes preserve historical meaning.
- [ ] Configurable rolling-year retention; purge respects active states.
- [ ] Empty initial catalogue; English/French UI follows HA with English fallback.

### Technical

- [ ] Structural ADRs reviewed and accepted before corresponding code.
- [ ] HA/Apple APIs/compatibility verified; minimum version documented.
- [ ] No blocking event-loop disk/SQL or permanent polling.
- [ ] Recorder-independent storage, persistence after restart, tested migrations.
- [ ] Bounded/paginated queries and representative performance tests.
- [ ] Storage/notification errors, concurrency, saturation, duplicates and clean shutdown handled.
- [ ] Backend security/authorization tests.
- [ ] Boundary, open-state, time-zone and DST calculation tests.
- [ ] Native backup/restore tested with WAL/concurrent writes; no historical resend.
- [ ] No V1 contextual collector.
- [ ] Installation, setup, use, backup and limitations documented.

## 18. Requested work plan

1. Inspect the repository/conventions and target HA/deployment constraints.
2. Verify official sources for authentication, panels, Apple notifications,
   backups, SQLite and blocking operations.
3. Identify ambiguity/risks; propose architecture, ADRs and an incremental plan;
   obtain structural approval before implementation.
4. Foundation: config flow, participants, authorization, storage/migrations.
5. Communication: catalogue, routing, notifications, states/history.
6. Frontend: quick sending, favorites, states, catalogue/settings.
7. Statistics: queries, aggregation, charts, filters and approved exports.
8. Reliability: unit/integration, concurrency, performance, restart, purge,
   backup/restore tests and documentation.

Use KISS/YAGNI, composition, clear responsibilities, data-driven design, testability
and maintainability. Do not invent HA APIs or add unrequested features. Document
limits and unapproved choices.

## 19. References to verify during design

These are starting points; verify their content and relevance to the target version.

- https://developers.home-assistant.io/
- https://developers.home-assistant.io/docs/asyncio_blocking_operations/
- https://developers.home-assistant.io/docs/auth_api/
- https://developers.home-assistant.io/docs/api/websocket/
- https://companion.home-assistant.io/docs/notifications/notifications-basic/
- https://companion.home-assistant.io/docs/notifications/actionable-notifications/
- https://www.home-assistant.io/integrations/backup/
- https://www.sqlite.org/wal.html
- https://www.sqlite.org/backup.html
- https://www.sqlite.org/pragma.html

**Telepath: communicate instantly, record automatically, review visually.**
