#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

GATEWAY="__SLUG__-gateway"
CERT_ROOT="${CERT_ROOT:-/etc/letsencrypt/live}"
DOMAINS=()
__IF_SERVER__
DOMAINS+=(api.__DOMAIN__)
__END__
__IF_CLIENT__
DOMAINS+=(app.__DOMAIN__)
__END__

mkdir -p enabled
backup="$(mktemp -d)"
trap 'rm -rf "$backup"' EXIT
cp -R enabled/. "$backup/"

cp sites/http.conf enabled/http.conf

certificates_ready=true
for domain in "${DOMAINS[@]}"; do
  if [ ! -f "$CERT_ROOT/$domain/fullchain.pem" ]; then
    certificates_ready=false
    echo "No certificate for $domain yet"
  fi
done

if [ "$certificates_ready" = true ]; then
  cp sites/https.conf enabled/https.conf
else
  rm -f enabled/https.conf
  echo "Serving HTTP only. Run issue-certs.sh to turn on HTTPS."
fi

docker compose up -d

if docker compose run --rm --no-deps -T nginx nginx -t; then
  docker exec "$GATEWAY" nginx -s reload
  echo "Gateway reloaded"
else
  rm -f enabled/*.conf
  cp -R "$backup/." enabled/
  echo "nginx rejected the new config. The previous one is restored."
  exit 1
fi
