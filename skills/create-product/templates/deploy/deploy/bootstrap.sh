#!/usr/bin/env bash
set -euo pipefail

if [ "$(id -u)" -ne 0 ]; then
  echo "Run as root"
  exit 1
fi

apt-get update -y
apt-get install -y ca-certificates curl git ufw

if ! command -v docker >/dev/null; then
  curl -fsSL https://get.docker.com -o /tmp/get-docker.sh
  sh /tmp/get-docker.sh
  rm -f /tmp/get-docker.sh
fi

docker network inspect proxy-network >/dev/null 2>&1 || docker network create proxy-network

ufw allow OpenSSH
ufw allow 80,443/tcp
ufw --force enable

echo "Ready: Docker, proxy-network and the firewall are set up"
