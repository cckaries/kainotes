#!/usr/bin/env bash
set -euo pipefail

TARGET="${1:-prod}"
HOST="linuxuser@45.32.50.35"
PLUGIN_DIR="/var/www/html/wp-content/plugins/kainotes-core"

if [[ "$TARGET" == "staging" ]]; then
  CONTAINER="kainotes-staging-wp"
elif [[ "$TARGET" == "prod" ]]; then
  CONTAINER="wordpress-klx70q3dorb4w6lgdx4zevb3"
else
  echo "Usage: ./scripts/deploy.sh [prod|staging]"
  exit 1
fi

./scripts/check.sh

echo "Uploading frontend & plugin files to $HOST ($TARGET -> $CONTAINER)..."
scp frontend/index.html frontend/app.js frontend/styles.css frontend/manifest.json frontend/tw-stocks.json frontend/us-stocks.json frontend/jp-stocks.json frontend/kr-stocks.json frontend/cn-stocks.json frontend/hk-stocks.json frontend/eu-stocks.json wp-content/plugins/kainotes-core/kainotes-core.php "$HOST:/tmp/"

ssh "$HOST" "for f in index.html app.js styles.css manifest.json tw-stocks.json us-stocks.json jp-stocks.json kr-stocks.json cn-stocks.json hk-stocks.json eu-stocks.json; do docker cp /tmp/\$f $CONTAINER:$PLUGIN_DIR/frontend/\$f && rm /tmp/\$f; done; docker cp /tmp/kainotes-core.php $CONTAINER:$PLUGIN_DIR/kainotes-core.php && rm /tmp/kainotes-core.php"

echo "Deploy to $TARGET complete!"
