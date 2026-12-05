"""Bounded pulse analytics over persisted business events and immutable definitions."""

from collections import Counter
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

MAX_EVENTS = 10000
MAX_DAYS = 366


class StatisticsLimit(ValueError):
    """The selected period needs to be narrowed; never return partial totals."""


async def pulse_statistics(storage, *, actor_id, recipient_id, start, end,
                           direction='both', time_zone='UTC', category_id='all'):
    if (type(start) is not int or type(end) is not int or start < 0
            or end > 253402214400 or not start < end or end - start > MAX_DAYS * 86400
            or (category_id is not None and (not isinstance(category_id, str) or not 1 <= len(category_id) <= 64))
            or direction not in ('both', 'sent', 'received')):
        raise ValueError('invalid statistics period or direction')
    zone = ZoneInfo(time_zone)

    def read(db):
        rows = db.execute('''SELECT e.timestamp,c.signal_id,d.version,d.label,
                d.intensity_min,d.intensity_max,e.intensity,c.actor_id,d.category_id,d.category_label
            FROM events e JOIN pulse_commands c ON c.instance_id=e.instance_id
            JOIN signal_definitions d ON d.signal_id=c.signal_id AND d.version=c.signal_version
            WHERE (?='all' OR d.category_id=? OR (? IS NULL AND d.category_id IS NULL)) AND e.timestamp>=? AND e.timestamp<? AND
                ((c.actor_id=? AND c.recipient_id=? AND ? IN ('both','sent')) OR
                 (c.actor_id=? AND c.recipient_id=? AND ? IN ('both','received')))
            ORDER BY e.timestamp,e.id LIMIT ?''',
            (category_id, category_id, category_id, start * 1000, end * 1000, actor_id, recipient_id, direction,
             recipient_id, actor_id, direction, MAX_EVENTS + 1)).fetchall()
        if len(rows) > MAX_EVENTS:
            raise StatisticsLimit('too many events')
        daily = Counter()
        day = datetime.fromtimestamp(start, zone).date()
        last = datetime.fromtimestamp(end - 1, zone).date()
        while day <= last:
            daily[day.isoformat()] = 0
            day += timedelta(days=1)
        heatmap = Counter()
        timeline = []
        definitions = {}
        sent = 0
        for timestamp, identity, version, label, minimum, maximum, intensity, sender, category, category_label in rows:
            local = datetime.fromtimestamp(timestamp / 1000, timezone.utc).astimezone(zone)
            daily[local.date().isoformat()] += 1
            heatmap[(local.isoweekday(), local.hour)] += 1
            timeline.append(dict(timestamp=timestamp, local_time=local.isoformat(),
                signal_id=identity, version=version, label=label,
                category_id=category, category_label=category_label,
                direction='sent' if sender == actor_id else 'received',
                intensity=intensity, intensity_min=minimum, intensity_max=maximum))
            sent += sender == actor_id
            key = (identity, version)
            item = definitions.setdefault(key, dict(signal_id=identity, version=version,
                label=label, category_id=category, category_label=category_label, count=0, intensity_min=minimum, intensity_max=maximum,
                intensity_count=0, intensity_missing=0, intensity_sum=0))
            item['count'] += 1
            if intensity is None:
                item['intensity_missing'] += 1
            else:
                item['intensity_count'] += 1
                item['intensity_sum'] += intensity
        for item in definitions.values():
            count = item['intensity_count']
            item['intensity_mean'] = item.pop('intensity_sum') / count if count else None
        return dict(start=start, end=end, time_zone=time_zone, direction=direction,
            total=len(rows), sent=sent, received=len(rows) - sent,
            daily=[dict(date=date, count=count) for date, count in sorted(daily.items())],
            signals=sorted(definitions.values(), key=lambda item: (-item['count'], item['label'], item['signal_id'], item['version'])),
            heatmap=[dict(weekday=day, hour=hour, count=heatmap[(day, hour)])
                     for day in range(1, 8) for hour in range(24)],
            timeline=timeline[-200:], timeline_limit=200, limit=MAX_EVENTS)
    return await storage.run(read)
