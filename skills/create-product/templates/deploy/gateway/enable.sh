#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

GATEWAY="__SLUG__-gateway"

mkdir -p enabled
backup="$(mktemp -d)"
trap 'rm -rf "$backup"' EXIT
cp -R enabled/. "$backup/"

rm -f enabled/*.conf
cp sites/http.*.conf enabled/

for site in sites/https.*.conf; do
  ready=true
  for certificate in $(awk '$1 == "ssl_certificate" { sub(";", "", $2); print $2 }' "$site"); do
    if ! docker compose run --rm --no-deps -T nginx test -f "$certificate" </dev/null; then
      ready=false
      echo "Missing $certificate"
    fi
  done
  if [ "$ready" = true ]; then
    cp "$site" enabled/
  else
    echo "$(basename "$site") stays off. Run issue-certs.sh to turn it on."
  fi
done

if docker compose run --rm --no-deps -T nginx nginx -t </dev/null; then
  docker compose up -d
  if ! docker exec "$GATEWAY" cat /etc/nginx/nginx.conf | cmp -s - nginx.conf; then
    docker compose up -d --force-recreate
  fi
  docker exec "$GATEWAY" nginx -s reload
  echo "Gateway reloaded"
else
  rm -f enabled/*.conf
  cp -R "$backup/." enabled/
  echo "nginx rejected the new config. The previous one is restored."
  exit 1
fi
