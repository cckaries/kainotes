#!/usr/bin/env bash
set -euo pipefail

HOST="linuxuser@45.32.50.35"
CONTAINER="wordpress-klx70q3dorb4w6lgdx4zevb3"
PLUGIN_DIR="/var/www/html/wp-content/plugins/kainotes-core"

./scripts/check.sh

echo "Uploading frontend & plugin files to $HOST..."
scp frontend/index.html frontend/app.js frontend/styles.css wp-content/plugins/kainotes-core/kainotes-core.php "$HOST:/tmp/"

ssh "$HOST" "for f in index.html app.js styles.css; do docker cp /tmp/\$f $CONTAINER:$PLUGIN_DIR/frontend/\$f && rm /tmp/\$f; done; docker cp /tmp/kainotes-core.php $CONTAINER:$PLUGIN_DIR/kainotes-core.php && rm /tmp/kainotes-core.php"

echo "Deploy complete!"
