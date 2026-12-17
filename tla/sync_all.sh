#!/bin/bash
# Rebuild LA and TLA together. Run after any change to /home/claude/lifeapp
set -e
cd /home/claude/lifeapp && python3 build_standalone.py
cd /home/claude/tla && python3 patch.py && python3 make_tla_builder.py && python3 build_tla.py
cp /home/claude/life-admin-app/docs/config.js /home/claude/tla-repo/ && cp demo-statement.pdf /home/claude/tla-repo/
for s in icon-512 icon-192 apple-touch-icon splash-192 splash-512; do cp /home/claude/tla/icons/$s.png /home/claude/tla-repo/$s.png; done
cp patch.py build_tla.py make_tla_builder.py /home/claude/tla-repo/source/
mkdir -p /home/claude/life-admin-app/tla/app && cp patch.py build_tla.py make_tla_builder.py /home/claude/life-admin-app/tla/ && cp app/index.html /home/claude/life-admin-app/tla/app/ && cp /home/claude/sync_all.sh /home/claude/life-admin-app/tla/
echo wearelifeadmin.com > /home/claude/life-admin-app/docs/CNAME && echo tla.wearelifeadmin.com > /home/claude/tla-repo/CNAME
cp /home/claude/life-admin-app/docs/version.txt /home/claude/tla-repo/version.txt
echo "LA + TLA rebuilt"
python3 /home/claude/checkjs.py /home/claude/life-admin-app/docs/index.html /home/claude/tla-repo/index.html || { echo "BUILD HAS A SYNTAX ERROR - DO NOT PUSH"; exit 1; }
