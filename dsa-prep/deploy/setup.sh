#!/bin/bash
# Puts the site on a new Ubuntu server. Run it as root:
#   curl -fsSL https://raw.githubusercontent.com/Bhanuvikas1/DSA_PREP_2027/main/dsa-prep/deploy/setup.sh | SITE_ADDRESS=example.com RESEND_KEY=re_... bash
# Run it again to update the site. Settings, passwords and saved progress stay.
#   SITE_ADDRESS   your domain. Without one, the site gets a free name made from the server's IP address.
#   SIGN_UP_CODE   the code people need to create an account. Without one, everybody can.
#   RESEND_KEY     the key of your account at resend.com, which sends the emails. Without one, emails only appear in the log.
#   EMAIL_FROM     the address that the emails come from. Without one, it is hello@ and your domain.
set -euo pipefail
REPOSITORY=https://github.com/Bhanuvikas1/DSA_PREP_2027.git
FOLDER=/opt/dsa-prep
export DEBIAN_FRONTEND=noninteractive HOME=/root
echo 'DPkg::Lock::Timeout "600";' > /etc/apt/apt.conf.d/90-wait  # a new server may still be updating itself

echo "1/5 Installing Docker"
apt-get update -q
apt-get install -yq git curl ca-certificates openssl iproute2 bzip2
if ! command -v docker >/dev/null; then
  curl -fsSL https://get.docker.com | sh
fi

echo "2/5 Installing gVisor, which locks up the programs that users run"
if ! command -v runsc >/dev/null; then
  source="https://storage.googleapis.com/gvisor/releases/release/latest/$(uname -m)"
  (cd /tmp && curl -fsSLO "$source/gvisor.tar.bz2" -O "$source/gvisor.tar.bz2.sha512" && sha512sum -c gvisor.tar.bz2.sha512)
  tar -xjf /tmp/gvisor.tar.bz2 -C /usr/local/bin
  rm /tmp/gvisor.tar.bz2*
  runsc install
  systemctl restart docker
fi

# A small server needs this while it builds the site.
if [ ! -e /swapfile ] && [ "$(awk '/MemTotal/ {print $2}' /proc/meminfo)" -lt 6000000 ]; then
  fallocate -l 3G /swapfile
  chmod 600 /swapfile
  mkswap /swapfile
  swapon /swapfile
  echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi

echo "3/5 Getting the newest version"
if [ -d "$FOLDER/.git" ]; then
  git -C "$FOLDER" pull --ff-only
else
  git clone --depth 1 "$REPOSITORY" "$FOLDER"
fi
cd "$FOLDER/dsa-prep/deploy"

echo "4/5 Writing the settings"
if [ ! -e .env ]; then
  ip=$(ip -4 route get 1.1.1.1 | sed -n 's/.* src \([0-9.]*\).*/\1/p')
  umask 077
  cat > .env <<SETTINGS
SITE_ADDRESS=${SITE_ADDRESS:-${ip//./-}.sslip.io}
SIGN_UP_CODE=${SIGN_UP_CODE:-}
RESEND_KEY=${RESEND_KEY:-}
EMAIL_FROM=${EMAIL_FROM:-${SITE_ADDRESS:+hello@$SITE_ADDRESS}}
SANDBOX_RUNTIME=runsc
MYSQL_PASSWORD=$(openssl rand -hex 24)
MYSQL_ROOT_PASSWORD=$(openssl rand -hex 24)
SETTINGS
  umask 022
fi

echo "5/5 Building and starting the site. The first time takes about ten minutes."
for image in site runner sandbox; do # one after the other, because a small server has little memory
  docker compose build "$image"
done
docker compose up -d --remove-orphans
docker image prune -f >/dev/null
echo "Done. Open https://$(. ./.env && echo "$SITE_ADDRESS")"
