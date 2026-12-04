# Deploying Oculon Studio to your own VPS

Target: **one Ubuntu 24.04 LTS VPS in a Canadian data centre** (e.g. OVHcloud Beauharnois, DigitalOcean/Vultr Toronto).
Start with **4 vCPU · 16 GB RAM · 160 GB+ NVMe**. Everything runs in Docker; only Caddy is exposed to the internet.

```
Internet ─▶ Caddy (80/443, HTTPS) ─▶ web (Next.js) ─▶ PgBouncer ─▶ Postgres + pgvector
                                       │                 ▲
                                       └─▶ agents (FastAPI) ─┘     Redis (queues, pub/sub, rate limits)
Postgres WAL + nightly backups ─▶ pgBackRest ─▶ Backblaze B2 / Cloudflare R2 (off-site, encrypted)
```

## 1. Harden the server (once)

```bash
adduser deploy && usermod -aG sudo deploy
# copy your SSH key to /home/deploy/.ssh/authorized_keys, then in /etc/ssh/sshd_config:
#   PasswordAuthentication no
#   PermitRootLogin no
sudo systemctl restart ssh
sudo apt update && sudo apt install -y ufw fail2ban unattended-upgrades
sudo ufw default deny incoming && sudo ufw allow OpenSSH && sudo ufw allow 80 && sudo ufw allow 443/tcp && sudo ufw allow 443/udp
sudo ufw enable
sudo dpkg-reconfigure -plow unattended-upgrades
curl -fsSL https://get.docker.com | sh && sudo usermod -aG docker deploy
```

> Docker publishes ports past UFW. That's why only Caddy has `ports:` in `infra/docker-compose.yml`; Postgres, PgBouncer and Redis are reachable **only** on the internal Docker network.

## 2. Get the code and secrets

```bash
sudo mkdir -p /opt/axion && sudo chown deploy /opt/axion
git clone https://github.com/NigelNoori/AxionAssist.git /opt/axion
cd /opt/axion/infra
cp .env.example .env && cat ../.env.example >> .env   # fill every value
chmod 600 .env
```

Point your domain's **A/AAAA** records at the VPS IP before starting (Caddy needs them to issue certificates).

## 3. Start

```bash
docker compose up -d --build
./scripts/backup-init.sh        # creates the pgBackRest stanza + first full backup
docker compose run --rm -e DATABASE_DIRECT_URL="postgresql://axion:$POSTGRES_PASSWORD@postgres:5432/axion" web node packages/db/migrate.mjs
curl https://YOUR_DOMAIN/api/health
```

Create the two admin logins (Ni Admin and Om Admin):

```bash
docker compose exec web sh -c 'cd packages/db && ADMIN_MASTER_EMAIL=nigel@oculonstudio.com ADMIN_MASTER_PASSWORD=... ADMIN_AGENTS_EMAIL=omid@oculonstudio.com ADMIN_AGENTS_PASSWORD=... node scripts/seed-admins.mjs'
```

## 4. Backups (required)

```bash
crontab -e
15 3 * * *  /opt/axion/infra/scripts/backup.sh >> /var/log/axion-backup.log 2>&1
```

- WAL is archived continuously (`archive_timeout = 60s`) → point-in-time recovery.
- Full backup Sundays, differential the other days. Retention: 4 full, 7 diff (see `infra/pgbackrest/pgbackrest.conf`).
- Backups are AES-256 encrypted before upload. **Store `BACKUP_ENCRYPTION_PASSPHRASE` in your password manager** — without it backups are unreadable.
- Practise a restore every quarter: see [RESTORE.md](./RESTORE.md).

## 5. Monitoring

- **Uptime Kuma** is included: `ssh -L 3001:localhost:3001 deploy@VPS` then open http://localhost:3001 and add a check for `https://YOUR_DOMAIN/api/health`.
- Add **Sentry** (`SENTRY_DSN`) for app errors, and optionally Netdata or Prometheus + Grafana (`postgres_exporter`, `node_exporter`) for server metrics.

## 6. CI/CD

`.github/workflows/deploy.yml` builds the web and agents images, pushes them to GHCR, then SSHes into the VPS and runs `infra/scripts/deploy.sh` (pull → migrate → restart → health check).

Set these repository secrets: `VPS_HOST`, `VPS_USER` (deploy), `VPS_SSH_KEY` (a deploy-only key). Make the GHCR packages private and run `docker login ghcr.io` once on the VPS with a read-only token.

## 7. Scaling later

1. Move Postgres to its own VPS (same region) and add a streaming **standby/read replica** (`max_wal_senders` is already set).
2. Run more `web` / `agents` containers behind Caddy; switch the rate limiter to Redis (`src/lib/rate-limit.ts`).
3. Retune `infra/postgres/postgresql.conf` for the new RAM (shared_buffers ≈ 25%, effective_cache_size ≈ 75%).
