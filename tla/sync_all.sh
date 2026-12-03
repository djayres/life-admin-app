#!/bin/bash
# Rebuild LA and TLA together. Run after any change to /home/claude/lifeapp
set -e
cd /home/claude/lifeapp && python3 build_standalone.py
cd /home/claude/tla && python3 patch.py && python3 make_tla_builder.py && python3 build_tla.py
cp /home/claude/life-admin-app/docs/config.js /home/claude/tla-repo/ && cp demo-statement.pdf /home/claude/tla-repo/
for s in icon-512 icon-192 apple-touch-icon; do cp /home/claude/tla/icons/$s.png /home/claude/tla-repo/$s.png; done; cp /home/claude/tla/icons/icon-192.png /home/claude/tla-repo/splash-192.png; cp /home/claude/tla/icons/icon-512.png /home/claude/tla-repo/splash-512.png
cp patch.py build_tla.py make_tla_builder.py /home/claude/tla-repo/source/
mkdir -p /home/claude/life-admin-app/tla/app && cp patch.py build_tla.py make_tla_builder.py /home/claude/life-admin-app/tla/ && cp app/index.html /home/claude/life-admin-app/tla/app/ && cp /home/claude/sync_all.sh /home/claude/life-admin-app/tla/
echo wearelifeadmin.com > /home/claude/life-admin-app/docs/CNAME && echo tla.wearelifeadmin.com > /home/claude/tla-repo/CNAME
echo "LA + TLA rebuilt"
