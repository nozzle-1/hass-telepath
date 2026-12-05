# ADR-0009 — Consistent native backup and restore

- Status: accepted
- Date: 2026-12-04
- References: specifications §§11–13,17; ADR-0006/0007/0008; [HA/SQLite backup sources](../SOURCES-TECHNIQUES.md).

Partial approval: Batch 5 approved freeze/close while copying, continuing notifications and recovery without resend, subject to real qualification. See the [approved decisions](../ARBITRAGES-V1.md).

Final approval: user, “Yes, I approve everything”, 2026-12-04. Partial approvals
are retained as history; all remaining choices are accepted, subject to the
planned technical qualification.

## Context and problem

Copying open WAL SQLite may omit transactions or capture incompatible files.
Notifications must nevertheless continue during backup.

## Constraints and decision criteria

Native configuration backup, consistent data/associations, recovery after failure/
cancellation and no historical resend after restore.

## Options considered

1. Official hooks, freeze persistent mutations, checkpoint and close before copying.
2. SQLite Online Backup snapshot in another file with explicit restore authority.
3. Raw active database/WAL copy.

## Comparison and tradeoffs

Raw copying is excluded. Snapshots permit continued writes but require startup/
restore authority, stale-file handling and guaranteed inclusion; HA does not
magically promote a snapshot to the active DB. Freezing is simpler at this scale
but risks RAM loss during backup.

## Decision and rationale

Implement the official integration `backup.py` platform with
`async_pre_backup(hass)`/`async_post_backup(hass)`. This is not a Backup Agent;
none is needed. Qualify the actual HAOS/Supervisor path on Core 2026.11.0 minimum.

Pre-backup under one shared barrier:

1. Close persistent mutation admission to SQLite **and** Config Entry/Store;
   permit communication through ADR-0007's buffer.
2. Drain admitted transactions and await actual Store saves. Do not assume a flush
   method exists on the baseline. Use awaited `async_save` from the start if needed.
3. On the worker, checkpoint `TRUNCATE`, verify no busy state and close. On failure,
   undo the barrier and fail backup; never report a safe archive.
4. Keep persistent files stable throughout copying. Promote no temporary file then.

Post-backup: reopen on worker, verify PRAGMA, catch up RAM commands in order and
release the barrier in `finally`. Never repeat attempted notifications. Hooks
must be idempotent, including partially completed pre-hooks. Failed reopen moves
from backup mode to storage-error mode without permanently blocking notifications.

No arbitrary N-second reopening watchdog: copying may still be active. Monitor
completion and resume only after HA confirms success/failure/cancellation. If
post-hook execution is not guaranteed, qualify an official completion listener or
reject this strategy for that path. This is a delivery prerequisite. Long freezes
can fill RAM, after which notification-only behavior is explicitly nondurable.

On restore: code, bundle, Config Entry, Store and DB must come from the same
configuration archive. Check integrity/schema/accounts, load instances, apply
expiration at original deadlines, then purge. Never resend old notifications or
incomplete attempts; mark them unknown. Invalidate pre-restart action tokens so
old devices cannot mutate restored state; use panel fallback. Visible notifications
may remain stale; perfect remote synchronization is not guaranteed.

Reviewed Core exclusions do not target the dedicated DB as Recorder is targeted,
but do not prove universal inclusion. Inspect real archives with/without Recorder,
check no links outside configuration. Restored history ends at the freeze point,
not the archive upload completion time.

## Positive and negative consequences

One authoritative business file and short protocol. Emissions during copying are
outside the archive and vulnerable until catch-up; explicitly accept this risk.

## Risks and mitigation

Real tests block V1 delivery. Restore in an isolated instance, not the active home.
Recommend encrypted off-site copies; old archives retain purged data.

## Validation (tests, measurements, criteria)

Concurrent WAL backup, cancellation at every step, pre/post failures, restart
while frozen, full buffer, missing account/device, full restore and
`integrity_check`/foreign-key checks. Compare counts/durations at the freeze point;
zero historical resend.

## Reassessment / migration conditions

If freezes are too long or recovery cannot be demonstrated, reopen the ADR for
SQLite snapshots with a qualified manifest/restore protocol. No silent fallback.
