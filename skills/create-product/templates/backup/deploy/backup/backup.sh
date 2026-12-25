#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

ENVIRONMENT="${1:-prod}"
BACKUP_DIR="${BACKUP_DIR:-/var/backups/__SLUG__}"
KEEP_DAYS="${KEEP_DAYS:-14}"
RCLONE_REMOTE="${RCLONE_REMOTE:-}"

umask 077
mkdir -p "$BACKUP_DIR"
file="$BACKUP_DIR/$ENVIRONMENT-$(date +%Y%m%d-%H%M%S).dump"
trap 'rm -f "$file.partial"' EXIT

__IF_POSTGRES__
docker compose --env-file ".env.$ENVIRONMENT" -f "docker-compose.$ENVIRONMENT.yml" \
  exec -T postgres pg_dump -U app -Fc app > "$file.partial"
__END__
__IF_MONGODB__
docker run --rm --env-file ".env.$ENVIRONMENT" mongo:8 \
  sh -c 'exec mongodump --quiet --uri="$MONGODB_URI" --archive --gzip' > "$file.partial"
__END__

mv "$file.partial" "$file"
echo "$(date -Is) wrote $file"

if [ -n "$RCLONE_REMOTE" ]; then
  rclone copy "$file" "$RCLONE_REMOTE/"
  echo "$(date -Is) copied to $RCLONE_REMOTE"
else
  echo "$(date -Is) RCLONE_REMOTE is not set, this backup exists only on this machine"
fi

find "$BACKUP_DIR" -name "$ENVIRONMENT-*.dump" -mtime "+$KEEP_DAYS" -delete
