"""Transactional pulse repository, executed exclusively on the SQLite worker."""

import json
import re
from time import time
from uuid import uuid4

from .storage import SQLiteWorker


class CommandConflict(ValueError):
    """An idempotency key was already used for different content."""


class InvalidSignal(ValueError):
    """Unknown, archived, unsupported or superseded signal."""


def validate_color(color):
    if color is not None and (not isinstance(color, str) or not re.fullmatch(r"#[0-9a-fA-F]{6}", color)):
        raise InvalidSignal("invalid color")


class Repository:
    def __init__(self, storage: SQLiteWorker):
        self.storage = storage

    async def initialize(self):
        def upgrade_intensity(db):
            db.execute("ALTER TABLE signal_definitions ADD COLUMN intensity_min INTEGER")
            db.execute("ALTER TABLE signal_definitions ADD COLUMN intensity_max INTEGER CHECK((intensity_min IS NULL AND intensity_max IS NULL) OR (intensity_min IS NOT NULL AND intensity_max IS NOT NULL AND typeof(intensity_min) = 'integer' AND typeof(intensity_max) = 'integer' AND intensity_min >= 1 AND intensity_max <= 5 AND intensity_min <= intensity_max))")
            db.execute("ALTER TABLE pulse_commands ADD COLUMN intensity INTEGER CHECK(intensity IS NULL OR typeof(intensity) = 'integer')")
            db.execute("ALTER TABLE events ADD COLUMN intensity INTEGER CHECK(intensity IS NULL OR typeof(intensity) = 'integer')")
            db.execute("PRAGMA user_version=2")

        def upgrade_categories(db):
            db.execute("CREATE TABLE categories (id TEXT PRIMARY KEY, version INTEGER NOT NULL CHECK(version > 0), label TEXT NOT NULL, archived INTEGER NOT NULL DEFAULT 0 CHECK(archived IN (0,1)))")
            db.execute("ALTER TABLE signal_definitions ADD COLUMN category_id TEXT REFERENCES categories(id)")
            db.execute("ALTER TABLE signal_definitions ADD COLUMN category_label TEXT")
            db.execute("PRAGMA user_version=3")

        def migrate_base(db):
            version = db.execute("PRAGMA user_version").fetchone()[0]
            if version > 3:
                raise ValueError("unsupported Telepath database version")
            if version == 3:
                return
            if version == 2:
                upgrade_categories(db)
                return
            if version == 1:
                upgrade_intensity(db)
                upgrade_categories(db)
                return
            # No executescript: it would implicitly commit the worker transaction.
            statements = (
                """CREATE TABLE signal_definitions (
                    signal_id TEXT NOT NULL, version INTEGER NOT NULL CHECK(version > 0),
                    label TEXT NOT NULL, message TEXT NOT NULL, icon TEXT NOT NULL,
                    kind TEXT NOT NULL CHECK(kind IN ('pulse','state','request')),
                    PRIMARY KEY(signal_id, version))""",
                """CREATE TABLE signals (
                    id TEXT PRIMARY KEY, version INTEGER NOT NULL,
                    position INTEGER NOT NULL, archived INTEGER NOT NULL DEFAULT 0 CHECK(archived IN (0,1)),
                    FOREIGN KEY(id, version) REFERENCES signal_definitions(signal_id, version))""",
                """CREATE TABLE pulse_commands (
                    actor_id TEXT NOT NULL, command_id TEXT NOT NULL,
                    fingerprint TEXT NOT NULL, instance_id TEXT NOT NULL UNIQUE,
                    recipient_id TEXT NOT NULL, signal_id TEXT NOT NULL, signal_version INTEGER NOT NULL,
                    created_at INTEGER NOT NULL, PRIMARY KEY(actor_id, command_id),
                    FOREIGN KEY(signal_id, signal_version) REFERENCES signal_definitions(signal_id, version))""",
                """CREATE TABLE events (
                    id TEXT PRIMARY KEY, instance_id TEXT NOT NULL UNIQUE,
                    event_type TEXT NOT NULL CHECK(event_type = 'signal.emitted'),
                    timestamp INTEGER NOT NULL, FOREIGN KEY(instance_id) REFERENCES pulse_commands(instance_id))""",
                """CREATE TABLE notification_attempts (
                    instance_id TEXT NOT NULL, target TEXT NOT NULL,
                    status TEXT NOT NULL CHECK(status IN ('unknown','called','failed','timeout','missing')),
                    PRIMARY KEY(instance_id, target),
                    FOREIGN KEY(instance_id) REFERENCES pulse_commands(instance_id))""",
                "CREATE INDEX events_timestamp ON events(timestamp)",
            )
            for statement in statements:
                db.execute(statement)
            db.execute("PRAGMA user_version=1")
            upgrade_intensity(db)
            upgrade_categories(db)
        def migrate(db):
            version = db.execute("PRAGMA user_version").fetchone()[0]
            if version > 5:
                raise ValueError("unsupported Telepath database version")
            if version == 5:
                return
            if version == 4:
                db.execute("ALTER TABLE categories ADD COLUMN color TEXT")
                db.execute("ALTER TABLE signal_definitions ADD COLUMN color TEXT")
                db.execute("PRAGMA user_version=5")
                return
            migrate_base(db)
            db.execute("ALTER TABLE categories ADD COLUMN icon TEXT NOT NULL DEFAULT 'mdi:folder-outline'")
            db.execute("ALTER TABLE categories ADD COLUMN color TEXT")
            db.execute("ALTER TABLE signal_definitions ADD COLUMN color TEXT")
            db.execute("PRAGMA user_version=5")
        await self.storage.run(migrate, write=True)

    @staticmethod
    def _catalogue(db):
        return [dict(zip(('id', 'version', 'label', 'message', 'icon', 'kind', 'intensity_min', 'intensity_max', 'archived', 'category_id', 'category_label', 'color'), row))
                for row in db.execute("""SELECT s.id,s.version,d.label,d.message,d.icon,d.kind,d.intensity_min,d.intensity_max,s.archived,d.category_id,d.category_label,d.color
                    FROM signals s JOIN signal_definitions d
                    ON d.signal_id=s.id AND d.version=s.version
                    ORDER BY s.position,s.id""")]

    async def catalogue(self):
        return await self.storage.run(self._catalogue)

    async def edit_signal(self, *, signal_id=None, version=None, archived=False, restore=False, move=None, move_to=None, target_version=None,
                          label=None, message=None, icon=None,
                          intensity_min=None, intensity_max=None, category_id=None, color=None):
        """Append immutable definitions; compare revisions inside the transaction."""
        validate_color(color)
        if type(archived) is not bool or type(restore) is not bool or (archived and restore):
            raise InvalidSignal("invalid archive flag")
        if signal_id is not None and (type(version) is not int or version < 1):
            raise InvalidSignal("invalid version")
        if move is not None and (type(move) is not int or move not in (-1, 1) or archived or restore or signal_id is None):
            raise InvalidSignal("invalid move")
        if move_to is not None and (not isinstance(move_to, str) or type(target_version) is not int
                                    or move is not None or archived or restore or signal_id is None):
            raise InvalidSignal("invalid move target")
        if target_version is not None and move_to is None:
            raise InvalidSignal("missing move target")
        if not archived and not restore and move is None and move_to is None:
            for value, maximum in ((label, 80), (message, 500), (icon, 80)):
                if not isinstance(value, str) or not value.strip() or len(value) > maximum:
                    raise InvalidSignal("invalid definition")
            if not icon.startswith('mdi:') or not all(c.isalnum() or c in ':-' for c in icon):
                raise InvalidSignal("invalid icon")
            if (intensity_min is None) != (intensity_max is None):
                raise InvalidSignal("invalid scale")
            if intensity_min is not None and (
                type(intensity_min) is not int or type(intensity_max) is not int
                or not 1 <= intensity_min <= intensity_max <= 5
            ):
                raise InvalidSignal("invalid scale")
        elif signal_id is None:
            raise InvalidSignal("invalid signal")

        def write(db):
            category_label = None
            if category_id is not None:
                category = db.execute("SELECT label FROM categories WHERE id=? AND (archived=0 OR EXISTS (SELECT 1 FROM signals s JOIN signal_definitions d ON d.signal_id=s.id AND d.version=s.version WHERE s.id=? AND d.category_id=categories.id))", (category_id, signal_id)).fetchone()
                if category is None:
                    raise InvalidSignal("invalid category")
                category_label = category[0]
            identity = signal_id or str(uuid4())
            if signal_id is not None:
                row = db.execute("SELECT s.version,s.archived,d.kind FROM signals s JOIN signal_definitions d ON d.signal_id=s.id AND d.version=s.version WHERE s.id=?", (identity,)).fetchone()
                if row is None or bool(row[1]) != restore or row[2] != 'pulse':
                    raise InvalidSignal("invalid signal")
                if row[0] != version:
                    raise CommandConflict("definition conflict")
            if move is not None or move_to is not None:
                rows = db.execute("SELECT id,position,version FROM signals WHERE archived=0 ORDER BY position,id").fetchall()
                index = next(i for i, item in enumerate(rows) if item[0] == identity)
                if move_to is not None:
                    target = next((i for i, item in enumerate(rows) if item[0] == move_to), -1)
                    if target < 0 or target == index:
                        raise InvalidSignal("invalid move target")
                    if rows[target][2] != target_version:
                        raise CommandConflict("target conflict")
                else:
                    target = index + move
                if not 0 <= target < len(rows):
                    raise InvalidSignal("invalid move boundary")
                start, end = sorted((index, target))
                reordered = list(rows)
                reordered.insert(target, reordered.pop(index))
                # Version every shifted signal atomically, preserving immutable definitions.
                for item, original in zip(reordered[start:end + 1], rows[start:end + 1]):
                    db.execute("INSERT INTO signal_definitions SELECT signal_id,?,label,message,icon,kind,intensity_min,intensity_max,category_id,category_label,color FROM signal_definitions WHERE signal_id=? AND version=?",
                               (item[2] + 1, item[0], item[2]))
                    db.execute("UPDATE signals SET version=?,position=? WHERE id=?", (item[2] + 1, original[1], item[0]))
            elif restore:
                revision = version + 1
                db.execute("INSERT INTO signal_definitions SELECT signal_id,?,label,message,icon,kind,intensity_min,intensity_max,category_id,category_label,color FROM signal_definitions WHERE signal_id=? AND version=?",
                           (revision, identity, version))
                db.execute("UPDATE signals SET archived=0,version=? WHERE id=?", (revision, identity))
            elif archived:
                db.execute("UPDATE signals SET archived=1 WHERE id=?", (identity,))
            else:
                revision = version + 1 if signal_id is not None else 1
                db.execute("INSERT INTO signal_definitions VALUES (?,?,?,?,?,'pulse',?,?,?,?,?)",
                           (identity, revision, label.strip(), message.strip(), icon, intensity_min, intensity_max, category_id, category_label, color))
                if signal_id is None:
                    db.execute("INSERT INTO signals VALUES (?,?,(SELECT COALESCE(MAX(position),-1)+1 FROM signals),0)", (identity, revision))
                else:
                    db.execute("UPDATE signals SET version=? WHERE id=?", (revision, identity))
            return self._catalogue(db)
        return await self.storage.run(write, write=True)

    async def categories(self):
        return await self.storage.run(self._categories)

    @staticmethod
    def _categories(db):
        return [dict(zip(('id', 'version', 'label', 'archived', 'icon', 'color'), row))
                for row in db.execute("SELECT id,version,label,archived,icon,color FROM categories ORDER BY label,id")]

    async def delete_definition(self, *, kind, definition_id, version):
        """Remove a catalogue entry while retaining immutable exchange snapshots."""
        if kind not in ("signal", "category") or type(version) is not int or version < 1:
            raise InvalidSignal("invalid definition")
        def write(db):
            table = "signals" if kind == "signal" else "categories"
            row = db.execute(f"SELECT version FROM {table} WHERE id=?", (definition_id,)).fetchone()
            if row is None:
                raise InvalidSignal("unknown definition")
            if row[0] != version:
                raise CommandConflict("definition conflict")
            if kind == "category":
                linked = db.execute("SELECT s.id,s.version FROM signals s JOIN signal_definitions d ON d.signal_id=s.id AND d.version=s.version WHERE d.category_id=?", (definition_id,)).fetchall()
                for signal_id, revision in linked:
                    db.execute("INSERT INTO signal_definitions SELECT signal_id,?,label,message,icon,kind,intensity_min,intensity_max,NULL,NULL,color FROM signal_definitions WHERE signal_id=? AND version=?", (revision + 1, signal_id, revision))
                    db.execute("UPDATE signals SET version=? WHERE id=?", (revision + 1, signal_id))
                # Historical category labels remain available for statistics.
                db.execute("UPDATE signal_definitions SET category_id=NULL WHERE category_id=?", (definition_id,))
            db.execute(f"DELETE FROM {table} WHERE id=?", (definition_id,))
            return dict(categories=self._categories(db), catalogue=self._catalogue(db))
        return await self.storage.run(write, write=True)

    async def edit_category(self, *, category_id=None, version=None, label, archived=False, icon=None, color=None):
        validate_color(color)
        if (not isinstance(label, str) or not label.strip() or len(label) > 80
                or type(archived) is not bool
                or (category_id is not None and (type(version) is not int or version < 1))
                or (category_id is None and (version is not None or archived))):
            raise InvalidSignal("invalid category")
        if icon is not None and (not isinstance(icon, str) or len(icon) > 80 or not re.fullmatch(r"mdi:[a-z0-9-]+", icon)):
            raise InvalidSignal("invalid category icon")
        def write(db):
            identity = category_id or str(uuid4())
            if category_id is None:
                db.execute("INSERT INTO categories (id,version,label,archived,icon,color) VALUES (?,1,?,0,?,?)", (identity, label.strip(), icon or "mdi:folder-outline", color))
            else:
                row = db.execute("SELECT version,label FROM categories WHERE id=?", (identity,)).fetchone()
                if row is None:
                    raise InvalidSignal("invalid category")
                if row[0] != version:
                    raise CommandConflict("category conflict")
                db.execute("UPDATE categories SET version=version+1,label=?,archived=?,icon=COALESCE(?,icon),color=? WHERE id=?",
                           (label.strip(), archived, icon, color, identity))
                # Rename current definitions only. Historical emissions keep their snapshot.
                if row[1] != label.strip():
                    linked = db.execute("SELECT s.id,s.version FROM signals s JOIN signal_definitions d ON d.signal_id=s.id AND d.version=s.version WHERE d.category_id=?", (identity,)).fetchall()
                    for signal_id, revision in linked:
                        db.execute("INSERT INTO signal_definitions SELECT signal_id,?,label,message,icon,kind,intensity_min,intensity_max,category_id,?,color FROM signal_definitions WHERE signal_id=? AND version=?",
                                   (revision + 1, label.strip(), signal_id, revision))
                        db.execute("UPDATE signals SET version=? WHERE id=?", (revision + 1, signal_id))
            return dict(categories=self._categories(db), catalogue=self._catalogue(db))
        return await self.storage.run(write, write=True)

    async def lookup(self, actor_id, command_id, fingerprint):
        def read(db):
            row = db.execute("SELECT fingerprint,instance_id FROM pulse_commands WHERE actor_id=? AND command_id=?",
                             (actor_id, command_id)).fetchone()
            if row is None:
                return None
            if row[0] != fingerprint:
                raise CommandConflict("command conflict")
            attempts = dict(db.execute("SELECT target,status FROM notification_attempts WHERE instance_id=?", (row[1],)))
            return {'instance_id': row[1], 'persistence': 'persisted', 'notifications': attempts}
        return await self.storage.run(read)

    async def record(self, *, actor_id, recipient_id, command_id, fingerprint,
                     instance_id, signal, targets, created_at, intensity=None):
        def write(db):
            existing = db.execute("SELECT fingerprint,instance_id FROM pulse_commands WHERE actor_id=? AND command_id=?",
                                  (actor_id, command_id)).fetchone()
            if existing:
                if existing != (fingerprint, instance_id):
                    raise CommandConflict("command conflict")
                return
            # Signal version is frozen at admission, including during a backup.
            definition = db.execute("SELECT kind,intensity_min,intensity_max FROM signal_definitions WHERE signal_id=? AND version=?",
                                    (signal['id'], signal['version'])).fetchone()
            if definition is None or definition[0] != 'pulse':
                raise InvalidSignal("invalid signal")
            validate_intensity(intensity, definition[1], definition[2])
            db.execute("INSERT INTO pulse_commands VALUES (?,?,?,?,?,?,?,?,?)",
                       (actor_id, command_id, fingerprint, instance_id, recipient_id,
                        signal['id'], signal['version'], created_at, intensity))
            db.execute("INSERT INTO events VALUES (?,?,'signal.emitted',?,?)",
                       (str(uuid4()), instance_id, created_at, intensity))
            db.executemany("INSERT INTO notification_attempts VALUES (?,?,'unknown')",
                           [(instance_id, target) for target in targets])
        await self.storage.run(write, write=True)

    async def clear_history(self):
        """Erase exchanges atomically, preserving catalogue and preferences."""
        def write(db):
            db.execute("DELETE FROM notification_attempts")
            db.execute("DELETE FROM events")
            db.execute("DELETE FROM pulse_commands")
        await self.storage.run(write, write=True)

    async def record_attempts(self, instance_id, attempts):
        def write(db):
            db.executemany("UPDATE notification_attempts SET status=? WHERE instance_id=? AND target=?",
                           [(status, instance_id, target) for target, status in attempts.items()])
        await self.storage.run(write, write=True)


def validate_intensity(value, minimum, maximum):
    if value is not None and (type(value) is not int or minimum is None or maximum is None
                              or not minimum <= value <= maximum):
        raise InvalidSignal("invalid intensity")


def command_fingerprint(signal_id, version, intensity=None):
    # Preserve pre-migration keys for emissions without a declaration.
    content = [signal_id, version] if intensity is None else [signal_id, version, intensity]
    return json.dumps(content, separators=(',', ':'))


def timestamp_ms():
    return int(time() * 1000)
