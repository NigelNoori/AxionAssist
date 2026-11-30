#!/usr/bin/env bash
# Called by GitHub Actions over SSH. Pulls new images, runs migrations, restarts with zero config drift.
set -euo pipefail
cd /opt/axion
git fetch --depth=1 origin main && git reset --hard origin/main
cd infra
docker compose pull web agents
# Migrations run against Postgres directly (not PgBouncer)
docker compose run --rm -e DATABASE_DIRECT_URL="postgresql://axion:${POSTGRES_PASSWORD}@postgres:5432/axion" web node packages/db/migrate.mjs
docker compose up -d --remove-orphans
sleep 8
curl -fsS "https://${DOMAIN}/api/health" || { echo "Health check failed"; docker compose logs --tail=80 web; exit 1; }
docker image prune -f
