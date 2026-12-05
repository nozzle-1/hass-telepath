# ADR-0001 — HA integration, lifecycle and distribution

- Status: accepted
- Date: 2026-12-04
- References: specifications §§2,10,13,15–18; [sources](../SOURCES-TECHNIQUES.md); ADR-0002/0006/0009.

Partial approval: Batch 4 approved the single configurable Python integration. Batch 5 specified distribution; Core 2026.11.0 on HAOS is the approved minimum. See the [approved decisions](../ARBITRAGES-V1.md).

Final approval: user, “Yes, I approve everything”, 2026-12-04. Partial approvals
are retained as history; all remaining choices are accepted, subject to the
planned technical qualification.

## Context and problem

The repository initially contained no code. Telepath must share HA authentication,
notifications and backups without additional infrastructure.

## Constraints and decision criteria

Two participants, one pair, low overhead, reproducible installation and no implicit
history loss on uninstall.

## Options considered

1. Python HA integration with embedded panel.
2. Standalone Supervisor app using remote HA APIs.
3. Helpers, automations and Lovelace cards.

Distribution options: manual archive, custom Marketplace repository or inclusion
in the general catalogue. The user chose a custom repository for installation and
updates in HA without waiting for catalogue inclusion.

## Comparison and tradeoffs

A standalone app adds a server, intermediate authentication and separate backup
path. Native components suit simple buttons but scatter dynamic catalogue,
authorization, transactions and statistics. An integration must follow HA changes
but remains one deployment unit.

## Decision and rationale

A modular Python monolith, single Config Entry, UI configuration and
`entry.runtime_data`. Approved baseline: **Core 2026.11.0 on HAOS**, with pinned
official sources. Do not claim earlier versions without qualification. Use HA's
Python without another backend runtime.

`async_setup_entry` prepares repository, API, panel and listeners; roll back partial
setup completely. `async_unload_entry` blocks new commands, completes or reports
pending operations, removes subscriptions/timers/panel and closes the worker.
No business entity platform or polling.

Updated user instruction: distribute through a custom **HACS** repository. This
replaces the proposed native Marketplace route: HACS → Custom repositories →
GitHub URL → Integration → download, then restart HA and add Telepath in Devices &
services. HACS is installed separately. The remote repository,
`https://github.com/nozzle-1/hass-telepath`, must be public.

Keep `hacs.json` and README at the root, one integration in
`custom_components/telepath/`, and compiled frontend assets there. Declare the HA
minimum in `hacs.json`. HACS downloads the default branch without a release;
future release tags must match the manifest version and include compiled assets.
General catalogue inclusion is unnecessary. HACS validation excludes `brands`;
registration in `home-assistant/brands` remains separate. Real installation and
update qualification is still mandatory.

Build in development/CI, never on HA. Archives remain release artifacts, not the
primary installation route. Include version, actual HA dependencies and local
resources in the manifest. Publication/visibility changes were not performed in
the documentation phase.

## Positive and negative consequences

One unit to maintain/back up, no additional internal network. Code runs inside HA;
blocking work or task leaks would affect it.

## Risks and mitigation

HAOS is the V1 target; Container is outside qualification. Record actual HAOS/
Supervisor versions. No universal-support claim or persistent data in the code
directory. Removing a Config Entry does not automatically delete business data.

## Validation (tests, measurements, criteria)

Add the URL in HACS, install/update on baseline, repeated setup/unload/reload,
injected setup errors, clean shutdown and restored code/bundles. Establish the
actual tested-version matrix before release.

## Reassessment / migration conditions

New HA baseline or HACS mechanism: document breaks and maintain migrations.
No standalone app without a measured need.
