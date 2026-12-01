#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
if ! command -v exiftool >/dev/null 2>&1; then
  echo "exiftool is required. Install it, then rerun scripts/embed-image-metadata.sh." >&2
  exit 1
fi
node scripts/embed-image-metadata.mjs
