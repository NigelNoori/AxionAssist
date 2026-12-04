# Restoring the database

**Restores are destructive.** They stop the app and replace the data directory.

## Latest state (e.g. disk failure)

```bash
cd /opt/oculon/infra
./scripts/restore.sh
```

## Point in time (e.g. someone deleted data at 14:07 UTC)

```bash
./scripts/restore.sh "2026-11-30 14:05:00"
```

## Restore onto a fresh VPS

1. Follow `VPS_SETUP.md` steps 1–2 (same `infra/.env`, especially the backup keys + passphrase).
2. `docker compose up -d postgres` once so the image builds, then `docker compose stop postgres`.
3. `./scripts/restore.sh`
4. `docker compose up -d` and check `/api/health`.

## Verify

```bash
docker compose exec postgres psql -U axion -c "select count(*) from users;"
docker compose exec -u postgres postgres pgbackrest --stanza=axion info
```

## Quarterly drill

Restore the latest backup onto a throwaway VPS, run the checks above, record how long it took, then delete the VPS.
