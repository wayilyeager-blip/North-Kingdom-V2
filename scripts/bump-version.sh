#!/bin/bash
# Bumps ?v= on all html files to current timestamp
cd "$(git rev-parse --show-toplevel)" || exit 1
STAMP=$(date +%Y%m%d%H%M)
find . -name '*.html' -not -path './node_modules/*' -not -path './.git/*' \
  -exec sed -i "s/\([?&]\)v=[0-9]*/\1v=$STAMP/g" {} +
echo "Version bumped to: $STAMP"
