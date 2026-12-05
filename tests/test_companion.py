"""Companion guard qualification without sending notifications."""

import unittest
from types import SimpleNamespace

from custom_components.telepath.auth import AccessDenied, Authorization, Operation, ParticipantPair
from custom_components.telepath.companion import authorize_action, issue_action


class CompanionTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.users = {key: SimpleNamespace(id=key, is_active=True, is_admin=True)
                      for key in ('a', 'b', 'third')}
        async def resolve(key):
            return self.users.get(key)
        self.auth = Authorization(ParticipantPair('a', 'b'), resolve)
        self.token, self.binding = issue_action(
            instance_id='instance', revision=2, owner_id='a', recipient_id='b',
            operation=Operation.RESPOND, action_id='yes', expires_at=100,
        )

    async def check(self, **overrides):
        args = dict(authenticated_user_id='b', token=self.token,
                    binding=self.binding, current_revision=2,
                    instance_open=True, clock=lambda: 99)
        args.update(overrides)
        return await authorize_action(self.auth, **args)

    async def test_recipient_authorized_and_token_not_in_binding(self):
        self.assertEqual((await self.check()).user_id, 'b')
        self.assertNotIn(self.token, repr(self.binding))
        self.assertNotEqual(self.binding.token_digest, self.token.encode())

    async def test_missing_context_owner_and_third_admin_denied(self):
        for user in (None, '', 'a', 'third'):
            with self.subTest(user=user), self.assertRaises(AccessDenied):
                await self.check(authenticated_user_id=user)

    async def test_malformed_unknown_and_unicode_tokens_denied(self):
        for token in (None, {}, '', 'x' * 43, 'é' * 43, self.token + 'x'):
            with self.subTest(token=token), self.assertRaises(AccessDenied):
                await self.check(token=token)

    async def test_expired_closed_and_old_revision_denied(self):
        for overrides in (dict(clock=lambda: 100), dict(clock=lambda: 101),
                          dict(clock=lambda: float("nan")),
                          dict(instance_open=False), dict(current_revision=1),
                          dict(current_revision=True)):
            with self.subTest(overrides=overrides), self.assertRaises(AccessDenied):
                await self.check(**overrides)

    async def test_account_revoked_after_notification_denied(self):
        self.users['a'].is_active = False
        with self.assertRaises(AccessDenied):
            await self.check()

    async def test_expiry_checked_after_account_resolution(self):
        async def resolve(key):
            self.now = 100
            return self.users[key]
        self.auth = Authorization(ParticipantPair('a', 'b'), resolve)
        self.now = 99
        with self.assertRaises(AccessDenied):
            await self.check(clock=lambda: self.now)

    def test_issue_rejects_non_response_operations(self):
        with self.assertRaises(ValueError):
            issue_action(instance_id='i', revision=1, owner_id='a', recipient_id='b',
                         operation=Operation.SEND, action_id='send', expires_at=100)
