# ADR-0003 — Identity and business permissions

- Status: accepted
- Date: 2026-12-04
- References: specifications §§4,8,14; ADR-0004/0005/0010; [Auth/mobile_app sources](../SOURCES-TECHNIQUES.md).

Partial approval: Batch 1 permissions were accepted; other choices remained proposed until final approval. See the [approved decisions](../ARBITRAGES-V1.md).

Final approval: user, “Yes, I approve everything”, 2026-12-04. Partial approvals
are retained as history; all remaining choices are accepted, subject to the
planned technical qualification.

## Context and problem

HA authenticates more users than the two authorized participants. Shared visibility
does not authorize editing someone else's states. Batch 1 settled communication deletion.

## Constraints and decision criteria

Stable server identity, deny by default, no configurable business-role system.
Server administration remains outside the privacy boundary.

## Options considered

1. HA administrator status alone.
2. Two explicitly authorized HA users and fixed business permissions.
3. Client-declared identities or customizable per-action roles.

## Comparison and tradeoffs

Admin status could exclude a non-admin participant and allow outsiders. Clients
cannot establish identity. Full RBAC is disproportionate; an authorized pair fits.

## Decision and rationale

Associate two distinct, existing, active HA `user_id` values. Derive WebSocket
identity from the connection. For `telepath.send`, verify
`ServiceCall.context.user_id` and reject missing context. Do not infer identity
from parent context or `sender` fields. An automation without identity cannot send
a human signal; the conceptual service remains usable from authenticated calls.

Initial/reconfiguration uses HA administrative permissions, which do not grant
Telepath API access. Do not expose all accounts to non-admin participants. Changing
a pair with existing history requires explicit administration, never automatic
replacement or name matching.

| Operation | Permission |
|---|---|
| History/statistics/exports/subscriptions | Either participant |
| Sending | Current participant; recipient is the other account |
| Shared catalogue | Both, with revision checks |
| Favorites/preferences | Owner only |
| State update/end | Author only |
| Acknowledgement/response | Instance recipient only |
| Request resolution/cancellation | Author only; response is distinct |
| Retention/non-identity shared settings | Both; announce purge effects |
| Participants/routing targets | Explicit administrative HA reconfiguration |
| Clear communication data | HA admin who is also a participant; explicit confirmation; ADR-0010 |

Recheck every read, export page, command and subscription publication. Invalidate
subscriptions when accounts are disabled or the pair changes. Third-party admins
receive the same application denial as other outsiders.

## Positive and negative consequences

Short, testable policy; automations without trustworthy users are excluded.
Batch 1 approved settings/request rights.

## Risks and mitigation

Shared/misregistered devices attribute actions to the registration account.
Document and verify associations; do not promise physical sender identification.
Missing accounts after restore suspend access while preserving history.

## Validation (tests, measurements, criteria)

Positive/negative matrix for commands, services, responses, subscriptions, exports;
ID injection, deleted accounts, in-session revocation and third-party admins.

## Reassessment / migration conditions

Changes to destructive permissions/identity require explicit approval and a new
ADR for lasting matrix changes.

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
