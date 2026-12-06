#!/usr/bin/env bash
# Meriity API: one-shot installer for Hostinger shared hosting (run over SSH).
#
#   1. Upload meriity-api.zip to  domains/<your domain>/  e.g. domains/meriity.com/ or domains/demo.meriity.com/
#   2. SSH in and run:
#        cd ~/domains/meriity.com && unzip -o meriity-api.zip -d meriity-api && bash meriity-api/deploy/install.sh
#
# It asks for the database details once (they go into meriity-api/.env, never into the website), installs Laravel,
# creates the tables, and prints the setup key you'll use at https://demo.meriity.com/admin.
# Safe to run again after an update: it keeps your .env, the database and the uploaded CVs.

set -euo pipefail

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$APP_DIR"

# 1 Dec: works for any domain, not just demo. The app sits in ~/domains/<domain>/meriity-api, so the folder above it
# names the site. meriity.com itself is served as www.meriity.com (the .htaccess sends meriity.com there).
DOMAIN="$(basename "$(dirname "$APP_DIR")")"
SITE_HOST="$DOMAIN"
[ "$DOMAIN" = "meriity.com" ] && SITE_HOST="www.meriity.com"
say() { printf '\n\033[1;31m▸\033[0m %s\n' "$*"; }
die() { printf '\n\033[1;31m✗ %s\033[0m\n' "$*" >&2; exit 1; }

# ---- PHP 8.2+ (Hostinger keeps several versions; use the newest the CLI can find) ----
PHP=php
for v in 84 83 82; do
  if [ -x "/opt/alt/php$v/usr/bin/php" ]; then PHP="/opt/alt/php$v/usr/bin/php"; break; fi
done
"$PHP" -r 'exit(PHP_VERSION_ID >= 80200 ? 0 : 1);' || die "PHP 8.2 or newer is needed (found $("$PHP" -r 'echo PHP_VERSION;')). Set PHP 8.3 in hPanel → Advanced → PHP Configuration, then run this again."
say "Using PHP $("$PHP" -r 'echo PHP_VERSION;') ($PHP)"

# ---- Composer ----
# Hostinger's own composer/composer2 commands run under the server's default PHP (8.1 there), which Laravel 12 refuses.
# So we keep our own composer.phar here and always run it with the PHP found above.
if [ ! -f composer.phar ]; then
  say "Downloading Composer…"
  "$PHP" -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
  "$PHP" composer-setup.php --quiet
  rm -f composer-setup.php
fi
[ -f composer.phar ] || die "Couldn't download Composer. Try again in a minute."
COMPOSER=("$PHP" composer.phar)

say "Installing Laravel (composer install)…"
"${COMPOSER[@]}" install --no-dev --optimize-autoloader --no-interaction

# ---- .env (only created the first time) ----
if [ ! -f .env ]; then
  say "First install: database details (from hPanel → Databases → MySQL Databases)"
  read -r -p "  Database name (e.g. u399963213_meriity): " DB_NAME
  read -r -p "  Database user (e.g. u399963213_meriity): " DB_USER
  read -r -s -p "  Database password (hidden): " DB_PASS; echo
  SETUP_KEY="$("$PHP" -r 'echo bin2hex(random_bytes(16));')"
  cp .env.example .env
  # Write values without sed so special characters in the password are safe.
  DB_NAME="$DB_NAME" DB_USER="$DB_USER" DB_PASS="$DB_PASS" SETUP_KEY="$SETUP_KEY" "$PHP" -r '
    $f = ".env"; $s = file_get_contents($f);
    // Single quotes keep the value literal; only a value that itself has a single quote needs double quotes.
    $q = fn($v) => strpos($v, "\x27") === false ? "\x27" . $v . "\x27" : "\"" . addcslashes($v, "\"\\$") . "\"";
    $set = ["DB_DATABASE" => getenv("DB_NAME"), "DB_USERNAME" => getenv("DB_USER"), "DB_PASSWORD" => getenv("DB_PASS"), "MERIITY_SETUP_KEY" => getenv("SETUP_KEY")];
    foreach ($set as $k => $v) $s = preg_replace_callback("/^$k=.*$/m", fn() => "$k=" . $q($v), $s);
    file_put_contents($f, $s);'
  # 1 Dec: APP_URL follows the domain this is installed under (it builds the unsubscribe links in emails).
  SITE_HOST="$SITE_HOST" "$PHP" -r '$f = ".env"; file_put_contents($f, preg_replace("/^APP_URL=.*$/m", "APP_URL=https://" . getenv("SITE_HOST") . "/api", file_get_contents($f)));'
  chmod 600 .env
  "$PHP" artisan key:generate --force
  NEW_INSTALL=1
else
  say "Keeping the existing .env"
  NEW_INSTALL=0
fi

# ---- folders Laravel writes to ----
mkdir -p storage/app/private/cvs storage/framework/{cache/data,sessions,views} storage/logs bootstrap/cache
chmod -R u+rwX storage bootstrap/cache

say "Creating / updating the tables…"
"$PHP" artisan migrate --force || die "Couldn't reach MySQL with the details in meriity-api/.env. Fix DB_DATABASE / DB_USERNAME / DB_PASSWORD there (nano .env), then run this script again."

say "Caching config and routes…"
"$PHP" artisan config:cache
"$PHP" artisan route:cache

# ---- is the website's loader in place? ----
SITE="$(cd "$APP_DIR/.." && pwd)/public_html"
if [ -f "$SITE/api/index.php" ] && grep -q "meriity-api" "$SITE/api/index.php"; then
  say "Website loader found at public_html/api ✓"
  if command -v curl >/dev/null 2>&1; then
    # printf '  /api/health → '; curl -s --max-time 10 https://demo.meriity.com/api/health || true; echo
    printf '  /api/health → '; curl -sL --max-time 10 "https://$SITE_HOST/api/health" || true; echo
  fi
else
  # say "Next: upload the new website build (out/) to public_html, so public_html/api/index.php exists. Then open https://demo.meriity.com/api/health"
  say "Next: upload the new website build (out/) to public_html, so public_html/api/index.php exists. Then open https://$SITE_HOST/api/health"
fi

if [ "$NEW_INSTALL" = 1 ]; then
  # printf '\n\033[1;32m✓ Installed.\033[0m Open https://demo.meriity.com/admin and create your account with this setup key:\n\n    %s\n\n' "$SETUP_KEY"
  printf '\n\033[1;32m✓ Installed.\033[0m Open https://%s/admin and create your account with this setup key:\n\n    %s\n\n' "$SITE_HOST" "$SETUP_KEY"
  printf 'Afterwards you can switch setup off: nano .env → MERIITY_SETUP_KEY= (empty) → php artisan config:cache\n\n'
else
  printf '\n\033[1;32m✓ Updated.\033[0m\n\n'
fi
