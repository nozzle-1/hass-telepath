# Local Home Assistant for Telepath development

From the repository root with Docker running:

```sh
docker compose up -d
docker compose logs -f homeassistant
```

Open <http://localhost:8123> after first startup and create the administrator
account. The image is pinned to project baseline **2026.11.0**. The port is bound
to the Mac's loopback interface only. This OrbStack development setup does not
qualify HAOS or Supervisor.

Configuration, accounts and Telepath DB persist in hidden `.ha-local/` at the
repository root, Git-ignored and created on first launch. It is mounted at
`/config` and accessible from the Mac. Stop HA before editing configuration files;
never directly modify internal `.storage/` files. Repository code at
`custom_components/telepath` is mounted read-only: no copy/Marketplace installation
is needed. The mount supplies code; add the integration through the UI.

## Configure and test

1. Complete HA onboarding.
2. Create another user in **Settings → People → Users** (enable advanced mode
   in the profile if necessary).
3. Register Companion devices to obtain `notify.mobile_app_*` services. The form
   requires at least one target per participant. Currently the same service can be
   chosen for both. Every send targets the other participant; verify associations.
4. In **Settings → Devices & services → Add integration**, select **Telepath**,
   accounts and targets.
5. Open **Telepath** with both accounts. A third account, even an administrator,
   must receive access denial.
6. Create a signal in **Catalogue**; new installations have no default suggestions.
   Send a pulse. Feedback separates persistence from successful notification calls.
   Call success proves neither receipt nor reading. One target's failure does not
   block others. Companion response buttons are not implemented yet.
7. For unknown outcomes use **Retry the same send**: the same key avoids duplicates.
   For pending history, **Check persistence** only reads status and sends no
   notification. No automatic replay on reconnect/restart.
8. Change HA's UI language between English/French. Labels, feedback and charts
   must follow it; other languages fall back to English. Signal content stays unchanged.

`127.0.0.1` permits the Mac browser/Companion. For LAN phone tests temporarily
replace the port with `"8123:8123"`, run `docker compose up -d`, and use
`http://<Mac-IP>:8123` in Companion. This exposes the instance to the LAN. Restore
the original binding afterward.

## Identify recipients with local test groups

On the local instance, YAML groups `notify.mobile_app_x` and
`notify.mobile_app_y` can simulate devices through
`notify.persistent_notification`. Their default `data.data.notification_id` values
are `test_x` and `test_y`. Local automation
`telepath_local_notify_recipient` listens for creation/update and prefixes titles
with **For X —** or **For Y —**, leaving messages unchanged. It ignores
already prefixed titles to avoid loops. Service names/Telepath configuration stay the same.

Only one persistent notification per recipient remains; new signals replace it.
These HA notifications are visible to all instance accounts. Prefixes identify
the called group, not private delivery. This is local-development simulation only.
Local files are Git-ignored; pre-edit copies are retained under
`.ha-local/backups-telepath-notify-*`.

## Modify code

Compose enables `TELEPATH_DEV_RELOAD=1`. After Telepath is configured, Python/JSON/
YAML edits trigger `telepath.reload_code` after about two stable seconds. No Mac
watcher/token is needed. WebSocket handlers are also re-registered. `[dev hot reload]`
logs show watcher start, changed files, success/duration or failure/traceback.
They deliberately use WARNING in development for visibility at default HA log level:

```sh
docker compose logs -f homeassistant | grep 'dev hot reload'
```

After initially adding this mechanism, run `docker compose up -d` to recreate the
container with the variable. The watcher survives reloads and stops with HA.
Outside this Compose it is disabled by default.

Admins can manually call **telepath.reload_code**, provided by
[ha-hot-reload](https://github.com/davidcoulson/ha-hot-reload). Syntax errors retain
current code; fix/save again. Dependency changes in `manifest.json` still require
HA restart. Inspect errors with `docker compose logs -f homeassistant`.

Compile frontend edits:

```sh
npm ci --prefix frontend
npm run build --prefix frontend
```

Then reload without cache. The mount serves compiled JS directly; no HA restart.

## Stop and diagnose

```sh
docker compose stop
docker compose up -d
docker compose logs --tail=100 homeassistant
docker compose exec homeassistant python -m homeassistant --script check_config --config /config
```

`docker compose down` removes container/network while preserving `.ha-local/`,
which contains test accounts/secrets.

This path tests actual loading, HTTP, panel and pulse sending. The user confirmed
panel operation on local Docker; physical receipt of new sends still requires
verification. States/requests remain unimplemented; pulse statistics/catalogue
editing are now available (see progress). New commands are currently rejected
when DB is already unavailable or backing up; full degraded mode remains pending.
Already admitted commands may continue sending and catch up persistence without
renotifying. Qualify Supervisor backup/restore separately on isolated HAOS.

Reference: [HA Container installation](https://www.home-assistant.io/installation/linux#install-home-assistant-container).
