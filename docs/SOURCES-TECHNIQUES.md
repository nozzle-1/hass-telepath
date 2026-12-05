# Official sources and evidence level

Consulted: 2026-12-04. HA developer pages currently redirect to
`contributors.home-assistant.io`; historical links remain usable. Core sources
were initially checked at 2026.12.0, then rechecked at **2026.11.0** following user
instruction: an approved HAOS baseline, not an observed installed version.

| Primary source | Verified observation | Remaining limit/qualification |
|---|---|---|
| [Config Entries](https://developers.home-assistant.io/docs/config_entries_index/) | Configuration/load/unload lifecycle | Test setup rollback/repeated reload |
| [Auth API](https://developers.home-assistant.io/docs/auth_api/), [WebSocket](https://developers.home-assistant.io/docs/api/websocket/) | Native authentication and request/result/subscription protocol | HA authentication does not replace pair authorization |
| [panel_custom, Core 2026.11.0](https://github.com/home-assistant/core/blob/2026.11.0/homeassistant/components/panel_custom/__init__.py) | `async_register_panel`, JS module, `require_admin` | Cannot select a pair; backend authorization required |
| [Blocking operations](https://developers.home-assistant.io/docs/asyncio_blocking_operations/) | Disk work must leave the event loop | Also measure serialization, aggregation/exports |
| [Basic notifications](https://companion.home-assistant.io/docs/notifications/notifications-basic/) | `notify.mobile_app_*`, tag replacement, limited removal | Physical per-OS, foreground/background/offline tests |
| [Actions](https://companion.home-assistant.io/docs/notifications/actionable-notifications/) | Dynamic actions/callback event, old categories deprecated | No read proof; qualify macOS differences |
| [Companion commands](https://companion.home-assistant.io/docs/notifications/notification-commands/) | Platform-dependent commands | No contextual detection added |
| [mobile_app webhook](https://github.com/home-assistant/core/blob/2026.11.0/homeassistant/components/mobile_app/webhook.py), [helpers](https://github.com/home-assistant/core/blob/2026.11.0/homeassistant/components/mobile_app/helpers.py) | `fire_event` supplies registration context; `registration_context` uses its user | Payload `user_id` is not proof; event name alone is not authentication |
| [Backup platform](https://developers.home-assistant.io/docs/core/platform/backup/) | Integration `backup.py` pre/post hooks | Not a remote Backup Agent; none needed |
| [Core backup manager](https://github.com/home-assistant/core/blob/2026.11.0/homeassistant/components/backup/manager.py), [initialization](https://github.com/home-assistant/core/blob/2026.11.0/homeassistant/components/backup/__init__.py) | Platform loading/hook coordination, separate Core/Supervisor paths | Test failure/cancellation/freeze duration per installation |
| [Core exclusions](https://github.com/home-assistant/core/blob/2026.11.0/homeassistant/components/backup/const.py) | `*.db-shm` excluded; optional named Recorder exclusions | Does not prove Supervisor exclusions/symlink inclusion; inspect actual archive |
| [User backup](https://www.home-assistant.io/integrations/backup/) | Native backup/restore across installation types | Include configuration; recommend encrypted external copies |
| [SQLite WAL](https://www.sqlite.org/wal.html) | Local-storage constraints, checkpoints/WAL and WAL-reset fix | Record embedded SQLite: fixed 3.51.3+, or patched 3.44.6/3.50.7 branches; do not compare version strings naively |
| [PRAGMA](https://www.sqlite.org/pragma.html) | Durability, referential integrity, checkpoints | Read back settings; measure disk behavior |
| [SQLite Online Backup](https://www.sqlite.org/backup.html) | Consistent API copy instead of raw copying | Does not choose HA restore authority by itself |
| [Lit](https://lit.dev/docs/) | Reactive Web Components/local styles | Bundle Telepath's dependency; no private HA bundle imports |
| [ECharts accessibility](https://echarts.apache.org/handbook/en/best-practices/aria/) | ARIA component/descriptions | Timeline still needs tables/keyboard navigation |

Telepath behavior in ADRs describes design choices, not existing HA functionality.
Pin frontend/build dependencies after approval; no runtime CDN.

No HA, Apple, embedded SQLite, backup or performance runtime test was performed
during the documentation phase. Source inspection confirms an interface, not
operational compatibility.

## Supplement — HA foundation wiring

Rechecked against installed package/tag **2026.11.0** during implementation:
[config flows/lifecycle](https://github.com/home-assistant/core/blob/2026.11.0/homeassistant/config_entries.py),
[WebSocket decorators](https://github.com/home-assistant/core/blob/2026.11.0/homeassistant/components/websocket_api/decorators.py),
[selectors](https://github.com/home-assistant/core/blob/2026.11.0/homeassistant/helpers/selector.py),
[configuration endpoint permissions](https://github.com/home-assistant/core/blob/2026.11.0/homeassistant/components/config/config_entries.py)
and `components/backup/manager.py`. Baseline uses `probatio`; reconfiguration uses
`async_update_reload_and_abort`. Telepath's guard remains necessary beyond HA
WebSocket authentication. Local HA-object evidence/limits are recorded in
[progress](AVANCEMENT-V1.md).

## Supplement — original Marketplace distribution investigation

Official sources checked on 2026-12-04:
[user Marketplace](https://www.home-assistant.io/integrations/marketplace/#custom-repositories)
and [repository structure](https://contributors.home-assistant.io/marketplace/reference/repository-structure/).
The original investigation recorded native GitHub-URL addition requiring a public
repository, GitHub connection and hacs.json, with one integration/resources under
`custom_components/<domain>`. Actual Telepath install/update still needed testing.
Batch 5 replaced primary manual installation. The subsequent user-requested HACS
route supersedes this historical proposal; see ADR-0001/README.

## Supplement — HAOS 2026.11 baseline

The [Core 2026.11.0 Marketplace manifest](https://github.com/home-assistant/core/blob/2026.11.0/homeassistant/components/marketplace/manifest.json)
was part of the baseline source review. Custom panel, mobile_app context and
backup pre/post interfaces were rechecked in the linked 2026.11.0 sources. Do not
use packaging/presentation features introduced only in 2026.12. Qualify actual
custom-repository installation/update and Supervisor backup on HAOS Core 2026.11.0,
then current stable. Source checks never replace runtime tests.
