#!/bin/sh
# Starts Home Assistant with this integration and a simulated home on http://localhost:8123 (user dev, password dev).
# `./run.sh --fresh` starts over. PORT and VERSION choose the port and the Home Assistant version.
set -e
cd "$(dirname "$0")/.."
port=${PORT:-8123} name=presence-pro-dev config=${CONFIG:-$HOME/.cache/presence-pro/config}
docker rm -f $name >/dev/null 2>&1 || true
[ "$1" = "--fresh" ] && rm -rf "$config"
mkdir -p "$config"
touch "$config/automations.yaml"
cat > "$config/configuration.yaml" <<YAML
default_config:
automation: !include automations.yaml
presence_sim:
logger:
  default: warning
  logs:
    custom_components.presence_pro: debug
YAML
docker run -d --name $name -p "127.0.0.1:$port:8123" -v "$config:/config" \
  -v "$PWD/custom_components/presence_pro:/config/custom_components/presence_pro:ro" \
  -v "$PWD/dev/presence_sim:/config/custom_components/presence_sim:ro" \
  "ghcr.io/home-assistant/home-assistant:${VERSION:-2026.12.2}" >/dev/null
url=http://localhost:$port
until curl -sf $url/manifest.json >/dev/null; do sleep 1; done
if curl -s $url/api/onboarding | grep -q '"step":"user","done":false'; then
  curl -s $url/api/onboarding/users -H 'Content-Type: application/json' \
    -d "{\"client_id\":\"$url/\",\"name\":\"dev\",\"username\":\"dev\",\"password\":\"dev\",\"language\":\"en\"}" >/dev/null
fi
echo "Home Assistant runs on $url"
