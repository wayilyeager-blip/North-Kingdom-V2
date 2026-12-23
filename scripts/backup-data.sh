#!/bin/bash
# Backup data.js before pushing
set -e
DIR="$HOME/north-backups"
mkdir -p "$DIR"
STAMP=$(date +%Y%m%d-%H%M%S)
cp data.js "$DIR/data-$STAMP.js"
ls -t "$DIR" | tail -n +21 | xargs -I{} rm "$DIR/{}" 2>/dev/null || true
echo "backup: $DIR/data-$STAMP.js"
