#!/usr/bin/env bash
set -euo pipefail

ENVIRONMENT="${1:?usage: restore.sh <prod|staging> <file.dump>}"
FILE="$(realpath "${2:?usage: restore.sh <prod|staging> <file.dump>}")"

cd "$(dirname "$0")/.."

echo "This overwrites the $ENVIRONMENT database with $FILE"
read -r -p "Type $ENVIRONMENT to continue: " answer
if [ "$answer" != "$ENVIRONMENT" ]; then
  echo "Nothing changed"
  exit 1
fi

__IF_POSTGRES__
docker compose --env-file ".env.$ENVIRONMENT" -f "docker-compose.$ENVIRONMENT.yml" \
  exec -T postgres pg_restore -U app -d app --clean --if-exists --no-owner --single-transaction < "$FILE"
__END__
__IF_MONGODB__
docker run --rm -i --env-file ".env.$ENVIRONMENT" mongo:8 \
  sh -c 'exec mongorestore --uri="$MONGODB_URI" --drop --archive --gzip' < "$FILE"
__END__

echo "Restored. Restart the server container."
