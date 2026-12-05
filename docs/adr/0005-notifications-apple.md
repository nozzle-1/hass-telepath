# ADR-0005 — Apple notifications and correlated responses

- Status: accepted
- Date: 2026-12-04
- References: specifications §§4,7,13,14; ADR-0003/0004/0007; [Companion/Core sources](../SOURCES-TECHNIQUES.md).

Partial approval: Batch 2 approved response/expiration rules. Batch 5 approved Companion transport, independent attempts, panel fallback and call/delivery distinction; actual capabilities still require qualification. See the [approved decisions](../ARBITRAGES-V1.md).

Final approval: user, “Yes, I approve everything”, 2026-12-04. Partial approvals
are retained as history; all remaining choices are accepted, subject to the
planned technical qualification.

## Context and problem

One person may use several devices. Call outcomes do not prove delivery; actions
must remain safe under duplication and stale responses.

## Constraints and decision criteria

Existing Companion, no extra native client, telepathic wording and panel fallback
on all three platforms.

## Options considered

1. `notify.mobile_app_*`, dynamic actions and direct Companion event handling.
2. Notifications without actions; panel-only responses.
3. Per-signal automations or a proprietary Apple transport.

## Comparison and tradeoffs

The panel alone is safe but less immediate; it remains mandatory fallback.
Per-signal automations violate the dynamic catalogue. Proprietary transport adds
unnecessary infrastructure/maintenance.

## Decision and rationale

Select actually available services with explicit participant association. Never
infer ownership from service names. Check target existence/type. Call devices
independently with bounded concurrency/per-target timeout; failures do not stop others.

Generate opaque random tokens for each instance/revision/action, bound server-side
to recipient, allowed action and deadline. Action IDs contain no sensitive text or
identity. The `mobile_app_notification_action` handler verifies HA-derived user
context, token, instance state and revision. Payload `user_id`/`device_id` grants
no rights. A token alone is not identity; missing trustworthy context means deny
and use the panel. No Telepath public webhook.

Repeated device actions produce no new transition. First valid response wins per
revision; a different response gets a conflict/current state. Acknowledgement and
response are distinct. No notification free text is required in V1.

Use stable per-instance tags for replacement/removal. Always synchronize server
state even if notifications remain stale. Record attempts separately per device/
operation. Never automatically resend after crash/restart/restore: an interrupted
call may already have delivered. Mark its outcome unknown. Show only the number
of actions qualified on every platform; expose the rest in the panel without
removing catalogue responses.

## Positive and negative consequences

No direct APNs dependency; isolated errors and correlated responses. No transport
exactly-once or reading guarantee. Delivery may depend on Companion infrastructure
and Apple settings.

## Risks and mitigation

| Capability | iOS | iPadOS | macOS |
|---|---|---|---|
| Receipt/notify service | Documented; test required | Same family, separate test | Mentioned; test required |
| Dynamic actions/attribution | Documented; real context test | Separate qualification | Documentation mentions Mac; no assumed parity |
| Tag replacement | Documented; test required | Test required | Qualification required |
| Removal | Documented iOS limits, including recent app use | Qualification required | Qualification required |

Do not mark capabilities validated before real tests. Silent notifications were
proposed as default; no critical push. Validate UX/system settings. Preview content
and warn about lock-screen exposure (ADR-0010).

## Validation (tests, measurements, criteria)

App active/background/closed, locked device, offline, multiple Companion servers,
removed target, guessed/old token, missing/outsider context and concurrent devices.
Record exact OS/app versions, action count and real limitations.

## Reassessment / migration conditions

Companion protocol/target changes require targeted adaptations after checking
official sources, without device-context collectors.
