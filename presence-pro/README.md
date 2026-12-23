# Presence Pro

One floor map for all your [Everything Presence](https://github.com/EverythingSmartHome) sensors in Home Assistant. See [DOCS.md](DOCS.md) for how to use it.

## Development

Needs [Bun](https://bun.sh).

```sh
bun install
bun run build     # web app and server into dist/
bun run dev       # http://localhost:8099 with a simulated home, no Home Assistant needed
bun test
bun run typecheck
```

`shared/` holds the plan format, the coordinate maths and the zone format of the sensors. `server/` talks to Home Assistant, `web/` is the editor, `dev/` simulates Home Assistant with three sensors and people walking around.

To use a real Home Assistant, run `bun server/index.ts` with `HA_WS_URL=ws://<host>:8123/api/websocket`, `HA_TOKEN` and `DATA_DIR`.
