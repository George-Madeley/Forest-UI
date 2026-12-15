#!/bin/bash
# Starts the docs image, checks that key routes respond, and removes the
# container. Prints the container's logs if a check fails.
#
# Usage: scripts/docker-smoke-test.sh <image>
set -euo pipefail

image="${1:?Usage: $0 <image>}"
name="forest-ui-smoke-$$"
paths=(/ /docs/forest-ui /docs/forest-ui/search.json /docs/forest-form /docs/forest-config)

cleanup() {
  docker rm -f "$name" >/dev/null 2>&1 || true
}
trap cleanup EXIT

fail() {
  echo "Smoke test failed: $1" >&2
  docker logs "$name" >&2 || true
  exit 1
}

# Requests a path from inside the container.
fetch() {
  docker exec "$name" wget -q -T 60 -O /dev/null "http://127.0.0.1:3000$1"
}

docker run -d --name "$name" "$image" >/dev/null

ready=false
for _ in $(seq 1 30); do
  if fetch /; then
    ready=true
    break
  fi
  sleep 2
done
$ready || fail "the server did not respond within 60 seconds"

for path in "${paths[@]}"; do
  fetch "$path" || fail "$path did not respond with 2xx"
  echo "OK $path"
done
