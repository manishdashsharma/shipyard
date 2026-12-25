#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

EMAIL="${CERTBOT_EMAIL:?set CERTBOT_EMAIL=you@example.com}"
WEBROOT=/var/www/certbot
DOMAINS=()
__IF_SERVER__
DOMAINS+=(api.__DOMAIN__)
__END__
__IF_CLIENT__
DOMAINS+=(app.__DOMAIN__)
__END__

if ! command -v certbot >/dev/null; then
  apt-get update -y
  apt-get install -y certbot
fi

mkdir -p "$WEBROOT"

for domain in "${DOMAINS[@]}"; do
  if [ -f "/etc/letsencrypt/live/$domain/fullchain.pem" ]; then
    echo "$domain: certificate already present"
    continue
  fi
  certbot certonly --webroot -w "$WEBROOT" --non-interactive --agree-tos -m "$EMAIL" \
    --deploy-hook "docker exec __SLUG__-gateway nginx -s reload" -d "$domain"
done

./enable.sh
