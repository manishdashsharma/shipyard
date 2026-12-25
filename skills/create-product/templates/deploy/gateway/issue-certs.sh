#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

if [ "$(id -u)" -ne 0 ]; then
  echo "Run as root"
  exit 1
fi

ENVIRONMENT="${1:?usage: CERTBOT_EMAIL=you@example.com ./issue-certs.sh prod}"
EMAIL="${CERTBOT_EMAIL:?set CERTBOT_EMAIL=you@example.com}"
SITE="sites/https.$ENVIRONMENT.conf"
WEBROOT=/var/www/certbot

if [ ! -f "$SITE" ]; then
  echo "There is no $SITE"
  exit 1
fi

if ! command -v certbot >/dev/null; then
  apt-get update -y
  apt-get install -y certbot
fi

mkdir -p "$WEBROOT"

for domain in $(awk '$1 == "server_name" { sub(";", "", $2); print $2 }' "$SITE"); do
  if [ -f "/etc/letsencrypt/live/$domain/fullchain.pem" ]; then
    echo "$domain: certificate already present"
    continue
  fi
  certbot certonly --webroot -w "$WEBROOT" --non-interactive --agree-tos -m "$EMAIL" \
    --deploy-hook "docker exec __SLUG__-gateway nginx -s reload" -d "$domain"
done

./enable.sh
