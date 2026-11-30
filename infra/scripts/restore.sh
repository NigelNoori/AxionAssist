#!/usr/bin/env bash
# Restore the database from pgBackRest. DESTRUCTIVE — read docs/RESTORE.md first.
#   ./restore.sh                       → latest backup + all WAL
#   ./restore.sh "2026-11-30 14:05:00" → point-in-time (UTC)
set -euo pipefail
cd "$(dirname "$0")/.."
TARGET="${1:-}"
read -r -p "This will STOP the app and REPLACE the database. Type 'restore' to continue: " ok
[ "$ok" = "restore" ] || exit 1

docker compose stop web agents pgbouncer postgres
EXTRA=()
[ -n "$TARGET" ] && EXTRA=(--type=time "--target=$TARGET" --target-action=promote)
docker compose run --rm -u postgres --entrypoint pgbackrest postgres --stanza=axion --delta "${EXTRA[@]}" restore
docker compose up -d postgres
until docker compose exec -T postgres pg_isready -U axion -d axion; do sleep 2; done
docker compose up -d pgbouncer agents web
echo "Restore complete. Verify with: curl -s https://\$DOMAIN/api/health"
