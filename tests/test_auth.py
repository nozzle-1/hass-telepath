"""Authorization matrix, revocation and implicit routing, independent of HA."""

from dataclasses import dataclass
import unittest

from custom_components.telepath.auth import (
    AccessDenied, Authorization, Operation, ParticipantPair,
)


@dataclass
class FakeUser:
    id: str
    is_active: bool = True
    is_admin: bool = False


class AuthorizationTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.users = {key: FakeUser(key) for key in ("a", "b", "third")}
        self.users["admin"] = FakeUser("admin", is_admin=True)

        async def resolve(user_id):
            return self.users.get(user_id)

        self.auth = Authorization(ParticipantPair("a", "b"), resolve)

    def test_pair_requires_two_distinct_stable_ids(self):
        for pair in (("a", "a"), ("", "b"), (None, "b"), (" a", "b")):
            with self.subTest(pair=pair), self.assertRaises(ValueError):
                ParticipantPair(*pair)

    async def test_shared_operations_route_both_directions(self):
        for user, peer in (("a", "b"), ("b", "a")):
            for operation in (Operation.READ, Operation.SEND, Operation.CATALOGUE,
                              Operation.SHARED_SETTINGS):
                with self.subTest(user=user, operation=operation):
                    actor = await self.auth.require(user, operation)
                    self.assertEqual((actor.user_id, actor.recipient_id), (user, peer))

    async def test_third_parties_denied_for_every_operation(self):
        for user in (None, "", "third", "missing"):
            for operation in Operation:
                with self.subTest(user=user, operation=operation):
                    with self.assertRaisesRegex(AccessDenied, "^access denied$"):
                        await self.auth.require(user, operation, owner_id=user,
                                                recipient_id=user, confirmed=True)

    async def test_external_admin_can_manage_but_cannot_transmit(self):
        for operation in (Operation.READ, Operation.CATALOGUE, Operation.SHARED_SETTINGS,
                          Operation.DEBUG_NOTIFY, Operation.PREFERENCES,
                          Operation.ERASE_COMMUNICATIONS):
            actor = await self.auth.require("admin", operation, owner_id="admin", confirmed=True)
            self.assertFalse(actor.can_send)
            self.assertEqual((actor.participant_id, actor.recipient_id), ("a", "b"))
        for operation in (Operation.SEND, Operation.RESPOND, Operation.ACKNOWLEDGE):
            with self.assertRaises(AccessDenied):
                await self.auth.require("admin", operation)
        self.users["admin"].is_admin = False
        with self.assertRaises(AccessDenied):
            await self.auth.require("admin", Operation.READ)

    async def test_only_owner_can_modify_personal_resources(self):
        for operation in (Operation.PREFERENCES, Operation.UPDATE_STATE,
                          Operation.END_STATE, Operation.RESOLVE_REQUEST,
                          Operation.CANCEL_REQUEST):
            for user, peer in (("a", "b"), ("b", "a")):
                await self.auth.require(user, operation, owner_id=user)
                for owner in (None, peer, "third"):
                    with self.subTest(operation=operation, user=user, owner=owner):
                        with self.assertRaises(AccessDenied):
                            await self.auth.require(user, operation, owner_id=owner)

    async def test_response_requires_instance_recipient_and_pair_owner(self):
        for operation in (Operation.ACKNOWLEDGE, Operation.RESPOND):
            for user, peer in (("a", "b"), ("b", "a")):
                await self.auth.require(user, operation, owner_id=peer, recipient_id=user)
                for owner, recipient in ((user, peer), (peer, None),
                                         ("third", user), (None, user)):
                    with self.assertRaises(AccessDenied):
                        await self.auth.require(user, operation, owner_id=owner,
                                                recipient_id=recipient)

    async def test_erasure_requires_participant_admin_and_explicit_boolean(self):
        with self.assertRaises(AccessDenied):
            await self.auth.require("a", Operation.ERASE_COMMUNICATIONS, confirmed=True)
        self.users["a"].is_admin = True
        for confirmation in (False, None, "true", 1):
            with self.assertRaises(AccessDenied):
                await self.auth.require("a", Operation.ERASE_COMMUNICATIONS,
                                        confirmed=confirmation)
        await self.auth.require("a", Operation.ERASE_COMMUNICATIONS, confirmed=True)

    async def test_revocation_or_deletion_of_either_account_suspends_pair(self):
        await self.auth.require("a", Operation.READ)
        for revoked in ("a", "b"):
            self.users[revoked].is_active = False
            for caller in ("a", "b"):
                with self.assertRaises(AccessDenied):
                    await self.auth.require(caller, Operation.READ)
            self.users[revoked].is_active = True
            removed = self.users.pop(revoked)
            with self.assertRaises(AccessDenied):
                await self.auth.require("a", Operation.READ)
            self.users[revoked] = removed
        await self.auth.require("a", Operation.READ)

    async def test_unknown_operation_and_mismatched_resolver_fail_closed(self):
        with self.assertRaises(AccessDenied):
            await self.auth.require("a", "send")
        self.users["b"] = FakeUser("replacement")
        with self.assertRaises(AccessDenied):
            await self.auth.require("a", Operation.READ)

    async def test_delete_definition_requires_confirmed_admin(self):
        for user in ('a', 'b', 'third'):
            with self.assertRaises(AccessDenied):
                await self.auth.require(user, Operation.DELETE_DEFINITION, confirmed=True)
        with self.assertRaises(AccessDenied):
            await self.auth.require('admin', Operation.DELETE_DEFINITION)
        await self.auth.require('admin', Operation.DELETE_DEFINITION, confirmed=True)
        self.users['a'].is_admin = True
        await self.auth.require('a', Operation.DELETE_DEFINITION, confirmed=True)
