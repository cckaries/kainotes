#!/usr/bin/env bash
set -euo pipefail

HOST="linuxuser@45.32.50.35"

echo "Syncing Production DB -> Staging DB on $HOST..."
ssh "$HOST" "bash -s" << 'REMOTE'
set -euo pipefail
PROD_WP="wordpress-klx70q3dorb4w6lgdx4zevb3"
STG_DB="kainotes-staging-db"
STG_WP="kainotes-staging-wp"

# Read prod DB credentials directly inside prod container via wp-load.php
eval $(docker exec "$PROD_WP" php -r '
  require "/var/www/html/wp-load.php";
  foreach (["DB_NAME","DB_USER","DB_PASSWORD","DB_HOST"] as $k) {
    echo "PROD_{$k}=" . escapeshellarg(constant($k)) . "\n";
  }
')

source /opt/kainotes-staging/.env

# Dump prod DB using mariadb-dump inside staging-db container -> replace domain -> import into staging DB
docker exec "$STG_DB" mariadb-dump -h "$PROD_DB_HOST" -u "$PROD_DB_USER" -p"$PROD_DB_PASSWORD" --no-tablespaces "$PROD_DB_NAME" \
  | sed 's|https://kainotes.app|https://staging.kainotes.app|g' \
  | docker exec -i "$STG_DB" mariadb -u wp_staging -p"$STAGING_DB_PASSWORD" kainotes_staging

# Sync kainotes-core plugin files from prod to staging
docker cp "$PROD_WP:/var/www/html/wp-content/plugins/kainotes-core" /tmp/kainotes-core-sync
docker cp /tmp/kainotes-core-sync/. "$STG_WP:/var/www/html/wp-content/plugins/kainotes-core/"
rm -rf /tmp/kainotes-core-sync

echo "Staging DB & plugin sync complete!"
REMOTE
