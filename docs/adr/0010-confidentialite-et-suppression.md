# ADR-0010 — Privacy, exports and deletion

- Status: accepted
- Date: 2026-12-04
- References: specifications §§9,12–15; ADR-0003/0005/0008/0009.

Partial approval: Batch 1 approved deletion policy/shared rights; other privacy choices remained proposals until final approval. See the [approved decisions](../ARBITRAGES-V1.md).

Final approval: user, “Yes, I approve everything”, 2026-12-04. Partial approvals
are retained as history; all remaining choices are accepted, subject to the
planned technical qualification.

## Context and problem

Sensitive data is shared between two people. Batch 1 completed initially open
permissions in the specifications.

## Constraints and decision criteria

No external analytics/Telepath telemetry or complex roles. Both participants can
export. Application authorization cannot prevent system admins/archive holders
from reading files.

## Options considered

1. Local HA storage, application privacy and fixed policy.
2. Application-level DB encryption with custom keys/recovery.
3. Hidden panel or administrator-only access.

Global deletion options: one participant, participant administrator, or both-party
consent. Batch 1 chose an HA admin who is also a participant, with explicit confirmation.

## Comparison and tradeoffs

Hidden panels do not secure APIs. Custom encryption cannot hide data from HA's
process and complicates keys. System protection/encrypted archives fit the agreed
boundary alongside server authorization. Both-party consent adds unrequested complexity.

## Decision and rationale

Local storage without additional application encryption, server checks everywhere,
and no business content in logs/public event names/generic diagnostics. Technical
logs contain only error codes/counts, never signal text, tokens or Companion payloads.
Clearly explain that HA admins can inspect the server.

Export retained business data and necessary historical definitions at shared-history
visibility. CSV uses standard UTF-8 escaping and neutralizes formula-leading cells.
JSON preserves originals and includes time zone, effective period, conventions and
format version. No tokens/secrets/unnecessary transport detail. Local downloads,
no public links/permanent server export. Explain that exports leave retention control.

Use configured telepathic wording without adding explicit identities by default.
Preview content and warn about lock-screen exposure; Apple preview settings remain
the user's choice. Do not collect location, battery or sender device. Technical
notification targets are necessary for routing only.

Settings/permissions follow ADR-0003, approved in batch 1. Announce purges before
retention reduction.

“Clear communication data” requires an HA admin who is also a participant and
explicit confirmation. Delete history, states, requests and related technical data;
retain catalogue, associations, preferences and favorites. Invalidate pending
tokens/operations to prevent recreation. Existing backups stay unchanged. At the
partial-approval stage, implementation still awaited full architectural approval.

Removing Config Entry/uninstall retains the DB; provide warnings and a dedicated
procedure. Authorized automatic purge follows ADR-0008 and never changes existing
HA archives. Do not invent selective per-person deletion in this phase.

## Positive and negative consequences

Simple boundary, useful exports, minimal dependencies. Notifications/archives/
downloads create copies beyond retention control; no universal-erasure promise.

## Risks and mitigation

Test XSS in labels/messages, SQL injection, CSV formulas, sensitive logs/errors and
outsider subscriptions. Outsiders cannot list targets or download data. Recommend
encrypted backups without a new secret-management system.

## Validation (tests, measurements, criteria)

Review data flows/outputs, negative backend tests, inspect archives/exports and no
telemetry calls. Verify destructive policy: admin plus participant, confirmation,
correct scope and no recreation by pending work.

## Reassessment / migration conditions

New privacy needs, more than two accounts or changed deletion policy require a new
ADR if keys or consent workflows become necessary.

## Amendment — 2026-12-05

HA administrators may access the catalogue, pair history/statistics, personal
preferences and advanced tools without belonging to the configured pair.
Only participants may transmit signals or act as sender/recipient of a communication.
External administrators receive no Send tab; their statistics use the first
configured participant's perspective. Debug notifications remain available for
both configured targets without creating an emission. Communication erasure
requires an administrator and explicit confirmation, including external admins.
Account activity and administrator privileges are revalidated on every request.
This amendment supersedes the earlier participant-only administrator restrictions.
