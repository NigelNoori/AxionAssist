#!/usr/bin/env bash
# Step 2 of 3 — create infra/.env (the server's private settings). Run ONCE as "deploy":
#   cd /opt/oculon/infra && ./scripts/setup-env.sh
#
# Random passwords and keys are generated for you. It asks only for things
# that come from outside services (email, AI, backups). Nothing you type is
# shown on screen or saved anywhere except infra/.env (readable only by you).
set -euo pipefail
cd "$(dirname "$0")/.."
ENV_FILE=.env
if [ -f "$ENV_FILE" ]; then
  echo "infra/.env already exists — not overwriting it. Edit it with:  nano infra/.env"
  exit 1
fi

rand() { openssl rand -base64 48 | tr -d '/+=\n' | cut -c1-40; }
ask() {  # ask VAR "Question" "default"
  local __v; read -r -p "$2${3:+ [$3]}: " __v; printf -v "$1" '%s' "${__v:-$3}"
}
ask_secret() {  # ask_secret VAR "Question" required(1/0)
  local __v
  while true; do
    read -r -s -p "$2: " __v; echo
    [ -n "$__v" ] || [ "$3" = 0 ] && break
    echo "  This one is required."
  done
  printf -v "$1" '%s' "$__v"
}

echo "Oculon Studio — server settings"
echo "Press Enter to accept the value in [brackets]."
echo
ask DOMAIN "Website domain" "oculonstudio.com"
ask LEADS_EMAIL "Email that receives new leads and bookings" "hello@${DOMAIN}"
ask FROM_EMAIL "Email the site sends from (must be verified in Resend)" "hello@${DOMAIN}"
echo
echo "Email (Resend) — create a key at https://resend.com/api-keys after verifying ${DOMAIN}."
ask_secret RESEND_API_KEY "Resend API key (starts with re_; Enter to skip for now)" 0
echo
echo "AI for the website chat — a key from https://console.anthropic.com (or leave empty)."
ask_secret ANTHROPIC_API_KEY "Anthropic API key (Enter to skip)" 0
echo
echo "Backups (required) — Backblaze B2, Toronto region. Create a private bucket and an"
echo "application key for it at https://secure.backblaze.com/app_keys.htm"
ask BACKUP_S3_BUCKET "B2 bucket name" "oculon-db-backups"
ask BACKUP_S3_ENDPOINT "B2 endpoint" "s3.ca-east-006.backblazeb2.com"
ask BACKUP_S3_REGION "B2 region" "ca-east-006"
ask_secret BACKUP_S3_KEY "B2 keyID" 1
ask_secret BACKUP_S3_SECRET "B2 applicationKey" 1
echo
ask CAL_LINK "Cal.com booking link, e.g. oculon/15min (Enter to skip)" ""

BACKUP_PASS=$(rand)
umask 077
cat > "$ENV_FILE" <<EOF
# Oculon Studio — production settings. Created $(date -u +%F) by setup-env.sh.
# PRIVATE: never commit or share this file.

DOMAIN=${DOMAIN}
NEXT_PUBLIC_APP_URL=https://${DOMAIN}
NEXT_PUBLIC_CAL_LINK=${CAL_LINK}
DEMO_MODE=false
AUTH_TRUST_HOST=true

# Generated passwords and keys
POSTGRES_PASSWORD=$(rand)
REDIS_PASSWORD=$(rand)
AUTH_SECRET=$(rand)
ADMIN_SESSION_SECRET=$(rand)
ENCRYPTION_KEY=$(openssl rand -base64 32)
AGENTS_SERVICE_TOKEN=$(rand)

# Admin panel logins (passwords are set in step 3)
ADMIN_MASTER_EMAIL=nigel@${DOMAIN}
ADMIN_MASTER_NAME=Nigel
ADMIN_AGENTS_EMAIL=omid@${DOMAIN}
ADMIN_AGENTS_NAME=Omid

# Keep empty in production (no demo client login)
CLIENT_REVIEW_USERNAME=
CLIENT_REVIEW_EMAIL=
CLIENT_REVIEW_PASSWORD_HASH=

# Email
RESEND_API_KEY=${RESEND_API_KEY}
EMAIL_FROM="Oculon Studio <${FROM_EMAIL}>"
LEADS_NOTIFY_EMAIL=${LEADS_EMAIL}

# AI
ANTHROPIC_API_KEY=${ANTHROPIC_API_KEY}
GOOGLE_GENERATIVE_AI_API_KEY=
OPENAI_API_KEY=

# Backups (Backblaze B2)
BACKUP_S3_BUCKET=${BACKUP_S3_BUCKET}
BACKUP_S3_ENDPOINT=${BACKUP_S3_ENDPOINT}
BACKUP_S3_REGION=${BACKUP_S3_REGION}
BACKUP_S3_KEY=${BACKUP_S3_KEY}
BACKUP_S3_SECRET=${BACKUP_S3_SECRET}
BACKUP_ENCRYPTION_PASSPHRASE=${BACKUP_PASS}

# Later: Google sign-in, Stripe, Twilio
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
EOF
chmod 600 "$ENV_FILE"

cat <<EOF

Saved infra/.env.

IMPORTANT — save this backup passphrase in your password manager now.
Without it, your backups cannot be restored:

    ${BACKUP_PASS}

Next, run step 3:   ./scripts/first-start.sh
EOF
