# Architecture Decision Records — Telepath V1

All ten ADRs were accepted by final user approval on 2026-12-04. Architectural
approval does not replace technical qualification. See the
[specifications](../../SPECIFICATIONS.md) and [design](../CONCEPTION-V1.md).

| ADR | Subject | Status |
|---|---|---|
| [0001](0001-integration-et-distribution.md) | Integration, lifecycle, version and distribution | accepted |
| [0002](0002-frontend-et-api.md) | Panel, frontend stack, charts and API | accepted |
| [0003](0003-identite-et-autorisations.md) | Identity, routing and permissions | accepted |
| [0004](0004-modele-metier-et-catalogue.md) | Model, versioning, transitions and idempotence | accepted |
| [0005](0005-notifications-apple.md) | Apple notifications and multi-device responses | accepted |
| [0006](0006-persistance-et-migrations.md) | Persistence, schema and migrations | accepted |
| [0007](0007-concurrence-et-durabilite.md) | Concurrency, saturation and degraded mode | accepted |
| [0008](0008-statistiques-et-retention.md) | Calculations, time, retention and purge | accepted |
| [0009](0009-sauvegarde-et-restauration.md) | Native backup and restore | accepted |
| [0010](0010-confidentialite-et-suppression.md) | Privacy, exports and deletion | accepted |

Review each decision before implementing the relevant code. Record the date and
explicit approval when accepting a decision. Retain superseded decisions with a
link to their successor. Subsequent structural changes require an updated or new
ADR before implementation.

Partial approvals in [ARBITRAGES-V1.md](../ARBITRAGES-V1.md) and individual ADRs
are completed by final approval of the whole design. The approved minimum is HA
Core 2026.11.0 on HAOS. Real backup and three-platform tests remain delivery gates.
