#!/usr/bin/env bash
# Nightly backups (cron on the VPS):
#   15 3 * * *  /opt/axion/infra/scripts/backup.sh >> /var/log/axion-backup.log 2>&1
# Sunday = full backup, other days = differential. WAL is archived continuously.
set -euo pipefail
cd "$(dirname "$0")/.."
TYPE=diff
[ "$(date +%u)" = "7" ] && TYPE=full
docker compose exec -T -u postgres postgres pgbackrest --stanza=axion --type="$TYPE" backup
docker compose exec -T -u postgres postgres pgbackrest --stanza=axion info
