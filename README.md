<img src="frontend/src/assets/telepath.svg" alt="" width="64" height="64">

# Telepath

A Home Assistant integration for silently communicating feelings, needs and
personal boundaries between two participants.

**V1 is under development.** Target: Home Assistant 2026.11.0 or later on HAOS.
Install through a custom HACS repository; the compiled frontend is included.
Installation and updates through HACS still require qualification on HAOS.

## Installation with HACS

Requirements: [HACS installed](https://www.hacs.dev/docs/use/download/download/),
two active Home Assistant accounts and their existing Companion notification
services (`notify.mobile_app_*`) or notification groups (for example `notify.user1`).

[![Add to HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=nozzle-1&repository=hass-telepath&category=integration)

1. In **HACS → ⋮ menu → Custom repositories**, add
   `https://github.com/nozzle-1/hass-telepath` with type **Integration**.
2. Find **Telepath** in HACS and download the integration.
3. Restart Home Assistant.
4. In **Settings → Devices & services → Add integration**, select **Telepath**,
   then select both participants and their Companion targets.
5. Open **Telepath** in the sidebar and create your signals in **Catalogue**.

New installations have an empty catalogue. No signal suggestions are added by
default. Existing signals and their history remain available after an update.

The repository must be public on GitHub and contain these files on its default
branch for HACS to download them. A custom repository does not require inclusion
in the HACS catalogue. No Node build is needed on Home Assistant.

Download updates through HACS and restart Home Assistant. Without GitHub
releases, HACS uses the default branch. For named versions, publish releases
whose tags match `custom_components/telepath/manifest.json` (currently
`0.1.0-dev.1`). Commit the compiled bundle before each publication.

The **HACS validation** workflow checks the repository against the
[official HACS rules](https://www.hacs.dev/docs/publish/integration/).
The `brands` check is excluded for this custom repository. Inclusion in the
main catalogue is a separate step. Brand images ship locally in
`custom_components/telepath/brand/`, including light and dark variants, following
the [Home Assistant custom integration branding convention](https://contributors.home-assistant.io/core/integrations/brands/).
The mark uses [MDI thought-bubble-outline](https://pictogrammers.com/library/mdi/icon/thought-bubble-outline/)
by Austin Andrews (Apache-2.0), also used in the sidebar.
The vector lives in `frontend/src/assets/telepath.svg`; regenerate the transparent
PNGs with `uv run --with cairosvg python scripts/generate_brand.py` (requires Cairo).

## Language

The panel follows the Home Assistant user interface language, including forms,
feedback, accessibility labels and charts. English and French are supported;
other languages fall back to English. Changing the HA language updates the panel
without changing user-created signal names, messages or categories.

Project documentation and source text use English. French interface translations
are maintained separately in `frontend/src/translations/fr.json` and the HA
integration's `translations/fr.json`.

## Development and local qualification

Start a local HA instance loading this repository directly:

```sh
docker compose up -d
```

Open <http://localhost:8123>. See the [local Docker guide](docs/TEST-DOCKER-LOCAL.md)
for account and Companion setup, editing and limitations. Once Telepath is
configured, Python changes reload automatically in this Compose environment
approximately two seconds after saving.

- [V1 specifications](SPECIFICATIONS.md)
- [Design](docs/CONCEPTION-V1.md) and [accepted ADRs](docs/adr/README.md)
- [Approved decisions](docs/ARBITRAGES-V1.md)
- [Incremental plan](docs/PLAN-IMPLEMENTATION-V1.md)
- [Validation strategy](docs/TESTS-VALIDATION-V1.md)
- [Progress and evidence limitations](docs/AVANCEMENT-V1.md)

Run SQLite and authorization tests without Home Assistant:

```sh
python3 -m unittest discover -s tests -v
```

Qualify the config flow, WebSocket handlers and backup hooks using HA 2026.11.0
objects with Python 3.14:

```sh
python3.14 -m venv .venv
.venv/bin/python -m pip install -r requirements-test.txt
.venv/bin/python -m unittest discover -s tests -v
```

HA integration tests are explicitly skipped when HA is unavailable. The panel
sends user-created pulse signals to the other participant's configured
notification actions (Companion or groups). Each emission is recorded in SQLite. Notification
call outcomes are distinct from delivery. Pulses support optional intensity when
their definition declares a scale. States and requests remain unimplemented.
The **Advanced → Debug** menu tests a catalogue signal against either configured participant,
including yourself. Notifications are marked TEST and excluded from history and
statistics. Scaled signals use their minimum intensity. Results describe notification
action calls, not confirmed device delivery.

Individual favorites and home filters are stored separately per participant in HA
Storage. Shared categories can be created, renamed, archived, restored and
assigned to signals. Home and statistics provide category filtering; emissions
retain their historical category.

Pulse statistics include rolling periods, direction, counts, daily histograms and
intensities per historical definition in the HA time zone (at most 10,000 events),
a weekday/hour heatmap and the latest 200 selected emissions. Three local charts
complement the tables: daily evolution with zoom, signal ranking and a weekly
heatmap. The panel supports creating, editing, reordering (drag and drop or move
buttons), archiving and restoring pulses with an optional 1–5 scale. Changes
preserve historical definitions. Other sessions must refresh the catalogue to
see changes. Local tests do not qualify HAOS backup/restore.

Build the local panel with Node 24:

```sh
npm ci --prefix frontend
npm test --prefix frontend
npm run build --prefix frontend
```

Lit/TypeScript sources live in `frontend/`; the committed bundle lives in
`custom_components/telepath/frontend/`. No CDN is used at runtime.
Vitest/happy-dom tests cover session changes, late responses and connection
states. They do not replace browser, Companion or physical Apple device tests.

HA administrators can access the catalogue, pair statistics and advanced tools even when they are not participants. Only configured participants have the **Send** tab and can transmit signals. Administrator statistics use the first configured participant’s perspective.
