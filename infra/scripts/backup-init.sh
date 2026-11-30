#!/usr/bin/env bash
# Run ONCE after the first `docker compose up` to create the backup stanza.
set -euo pipefail
cd "$(dirname "$0")/.."
docker compose exec -T -u postgres postgres pgbackrest --stanza=axion stanza-create
docker compose exec -T -u postgres postgres pgbackrest --stanza=axion check
docker compose exec -T -u postgres postgres pgbackrest --stanza=axion --type=full backup
