#!/usr/bin/env bash
# Step 3 of 3 — build and start the site for the first time. Run ONCE as "deploy":
#   cd /opt/oculon/infra && ./scripts/first-start.sh
#
# Builds the site (5–10 minutes), starts it, sets up the database, creates the
# two admin logins, starts backups and checks that https://DOMAIN works.
# After this, every push to main deploys automatically (once DEPLOY_ENABLED=true).
set -euo pipefail
cd "$(dirname "$0")/.."
[ -f .env ] || { echo "Run ./scripts/setup-env.sh first."; exit 1; }
set -a; . ./.env; set +a

echo "==> Checking that ${DOMAIN} points to this server"
MY_IP=$(curl -fsS https://api.ipify.org || true)
DNS_IP=$(getent ahostsv4 "${DOMAIN}" | awk 'NR==1{print $1}' || true)
if [ -n "$MY_IP" ] && [ "$MY_IP" != "$DNS_IP" ]; then
  echo "  ${DOMAIN} points to '${DNS_IP:-nothing yet}', but this server is ${MY_IP}."
  echo "  Set an A record for ${DOMAIN} (and www) to ${MY_IP}, wait a few minutes, then run this again."
  echo "  (HTTPS certificates can only be issued once the domain points here.)"
  exit 1
fi

echo "==> Building and starting (this takes a while the first time)"
docker compose up -d --build

echo "==> Waiting for the database"
for i in $(seq 1 60); do
  docker compose exec -T postgres pg_isready -U axion -d axion >/dev/null 2>&1 && break; sleep 2
done

echo "==> Database tables"
docker compose run --rm -e DATABASE_DIRECT_URL="postgresql://axion:${POSTGRES_PASSWORD}@postgres:5432/axion" web node packages/db/migrate.mjs

echo "==> Admin logins (at least 12 characters each; nothing is shown as you type)"
read -r -s -p "Password for ${ADMIN_MASTER_EMAIL}: " P1; echo
read -r -s -p "Password for ${ADMIN_AGENTS_EMAIL}: " P2; echo
docker compose run --rm \
  -e DATABASE_DIRECT_URL="postgresql://axion:${POSTGRES_PASSWORD}@postgres:5432/axion" \
  -e ADMIN_MASTER_PASSWORD="$P1" -e ADMIN_AGENTS_PASSWORD="$P2" \
  -w /app/packages/db web node scripts/seed-admins.mjs
unset P1 P2

echo "==> Backups"
./scripts/backup-init.sh
LINE="15 3 * * * /opt/oculon/infra/scripts/backup.sh >> /var/log/oculon-backup.log 2>&1"
sudo touch /var/log/oculon-backup.log && sudo chown deploy /var/log/oculon-backup.log
( crontab -l 2>/dev/null | grep -v 'infra/scripts/backup.sh'; echo "$LINE" ) | crontab -

echo "==> Checking https://${DOMAIN}"
for i in $(seq 1 30); do
  if curl -fsS "https://${DOMAIN}/api/health" >/dev/null 2>&1; then
    echo
    echo "  ✔ https://${DOMAIN} is live."
    echo "  Admin panel: https://${DOMAIN}/admin/login"
    echo "  Last step: in GitHub, add the repository VARIABLE DEPLOY_ENABLED = true"
    echo "  so future updates deploy automatically."
    exit 0
  fi
  sleep 5
done
echo "  The site didn't answer on https://${DOMAIN} yet. Check:  docker compose logs --tail=80 web caddy"
exit 1
