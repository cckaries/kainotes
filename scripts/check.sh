#!/usr/bin/env bash
set -euo pipefail

echo "[1/4] Checking frontend/app.js syntax..."
node --check frontend/app.js

echo "[2/4] Checking scripts/import_gdrive_notes.py syntax..."
python3 -m py_compile scripts/import_gdrive_notes.py

echo "[3/4] Checking PHP syntax (if php is installed locally)..."
if command -v php >/dev/null 2>&1; then
  php -l wp-content/plugins/kainotes-core/kainotes-core.php >/dev/null
else
  echo "  (php not installed locally, skipping php -l)"
fi

echo "[4/4] Running CSS token & JS const-assign safety checks..."
python3 - << 'PY'
import re, sys

css = open('frontend/styles.css', encoding='utf-8').read()
defined_vars = set(re.findall(r'(--[a-zA-Z0-9_-]+)\s*:', css))
used_vars = set(re.findall(r'var\((--[a-zA-Z0-9_-]+)', css))
missing = sorted(used_vars - defined_vars)
if missing:
    print("ERROR: Undefined CSS variables in styles.css:", missing)
    sys.exit(1)

js = open('frontend/app.js', encoding='utf-8').read()
# Catch simple const-reassignment mistakes like `const normBody = ...; normBody = ...`
if re.search(r'body\s*=\s*body\.replace', js):
    print("ERROR: Potential const reassignment on `body` in app.js")
    sys.exit(1)

print("All static & safety checks passed!")
PY
