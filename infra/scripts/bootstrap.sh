#!/usr/bin/env bash
# Step 1 of 3 — prepare a fresh Ubuntu 24.04 or Debian 12 server. Run ONCE as root,
# or with sudo (Google Cloud "SSH" button, DigitalOcean console, ...):
#
#   curl -fsSL https://raw.githubusercontent.com/NigelNoori/OculonStudio/main/infra/scripts/bootstrap.sh | sudo bash
#
# It: updates the system, turns on automatic security updates, adds swap,
# installs Docker, creates the "deploy" user, sets up the firewall (only SSH,
# HTTP and HTTPS open), creates the key GitHub uses to deploy, and downloads
# the code to /opt/oculon. Safe to run again.
set -euo pipefail
[ "$(id -u)" = 0 ] || { echo "Please run with sudo:  curl ... | sudo bash"; exit 1; }
export DEBIAN_FRONTEND=noninteractive

. /etc/os-release
case "$ID" in ubuntu|debian) ;; *) echo "This script supports Ubuntu or Debian (found: $PRETTY_NAME)."; exit 1;; esac
DISK_GB=$(df -BG --output=avail / | tail -1 | tr -dc 0-9)
MEM_GB=$(awk '/MemTotal/{printf "%d", $2/1024/1024 + 0.5}' /proc/meminfo)
if [ "$DISK_GB" -lt 25 ]; then
  echo "Only ${DISK_GB} GB free on the disk. The site needs at least 30 GB (50 GB+ recommended)."
  echo "Increase the boot disk size in your cloud console, restart the server, then run this again."
  exit 1
fi
[ "$MEM_GB" -lt 4 ] && echo "Note: only ${MEM_GB} GB RAM. 8 GB is recommended; 4 GB swap will be added to help."

echo "==> Updating the system"
apt-get update -y && apt-get upgrade -y
apt-get install -y ufw fail2ban unattended-upgrades git curl openssl cron
systemctl enable --now cron
dpkg-reconfigure -f noninteractive unattended-upgrades

echo "==> Swap (helps while the site is being built)"
if ! swapon --show | grep -q .; then
  fallocate -l 4G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
  echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi

echo "==> Docker"
command -v docker >/dev/null || curl -fsSL https://get.docker.com | sh

echo "==> deploy user"
id deploy >/dev/null 2>&1 || adduser --disabled-password --gecos "" deploy
usermod -aG sudo,docker deploy
echo "deploy ALL=(ALL) NOPASSWD:ALL" > /etc/sudoers.d/90-deploy && chmod 440 /etc/sudoers.d/90-deploy
install -d -m 700 -o deploy -g deploy /home/deploy/.ssh
touch /home/deploy/.ssh/authorized_keys
# Your own SSH keys (if you added any when creating the server) also work for "deploy".
[ -s /root/.ssh/authorized_keys ] && cat /root/.ssh/authorized_keys >> /home/deploy/.ssh/authorized_keys
# Key that GitHub Actions uses to deploy updates.
if [ ! -f /home/deploy/.ssh/github_deploy ]; then
  ssh-keygen -t ed25519 -N "" -C "github-actions-deploy" -f /home/deploy/.ssh/github_deploy >/dev/null
  cat /home/deploy/.ssh/github_deploy.pub >> /home/deploy/.ssh/authorized_keys
fi
sort -u -o /home/deploy/.ssh/authorized_keys /home/deploy/.ssh/authorized_keys
chown -R deploy:deploy /home/deploy/.ssh && chmod 600 /home/deploy/.ssh/authorized_keys /home/deploy/.ssh/github_deploy

echo "==> Firewall"
ufw default deny incoming >/dev/null
ufw default allow outgoing >/dev/null
ufw allow OpenSSH >/dev/null; ufw allow 80/tcp >/dev/null; ufw allow 443/tcp >/dev/null; ufw allow 443/udp >/dev/null
ufw --force enable >/dev/null

echo "==> SSH: keys only, no root login (your cloud provider's browser SSH/console still works)"
cat > /etc/ssh/sshd_config.d/99-oculon.conf <<'EOF'
PasswordAuthentication no
KbdInteractiveAuthentication no
PermitRootLogin no
EOF
systemctl restart ssh || systemctl restart sshd

echo "==> Code"
if [ ! -d /opt/oculon/.git ]; then
  git clone https://github.com/NigelNoori/OculonStudio.git /opt/oculon
else
  # Repo was renamed from AxionAssist: point an existing copy at the new address.
  git -C /opt/oculon remote set-url origin https://github.com/NigelNoori/OculonStudio.git
  git -C /opt/oculon pull --ff-only || true
fi
chown -R deploy:deploy /opt/oculon

IP=$(curl -fsS https://api.ipify.org || hostname -I | awk '{print $1}')
cat <<EOF

────────────────────────────────────────────────────────────────────
 Server ready.  IP address: ${IP}

 1) In GitHub → OculonStudio → Settings → Secrets and variables → Actions,
    add these repository SECRETS:
      VPS_HOST     ${IP}
      VPS_USER     deploy
      VPS_SSH_KEY  (everything between the two lines below, including them)

$(cat /home/deploy/.ssh/github_deploy)

 2) Next, run step 2:
      sudo -iu deploy
      cd /opt/oculon/infra && ./scripts/setup-env.sh
────────────────────────────────────────────────────────────────────
EOF
