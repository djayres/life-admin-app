#!/bin/bash
# Copies the web app into www/ and turns it into the iPhone app. Usage: bash scripts/copy-web.sh [path to life-admin-app/docs]
set -e
SRC="${1:-../life-admin-app/docs}"
rm -rf www && mkdir -p www
(cd "$SRC" && tar cf - --exclude=CNAME --exclude=.nojekyll --exclude="version-*" --exclude=preview --exclude=tla .) | tar xf - -C www
python3 scripts/iphone-patch.py
date -u +"%Y-%m-%d %H:%M UTC" > www/.copied-at
