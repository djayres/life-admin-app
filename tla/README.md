# TLA: Training Life Admin

A demo copy of Life Admin for pitches and testing. Uses its own "TLA Demo Tracker" sheet, reads sample emails from the Drive folder "TLA Demo > TLA Demo Emails" (never Gmail) and the fictional Harbour Bank statement (demo-statement.pdf). Settings > Delete all my data resets it for the next demo.

- Claude version: https://claude.ai/artifact/WN52CMyUCF3DtJU1JxpdTN (private)
- Home-screen version: https://djayres.github.io/TLA/ (own repo djayres/TLA; redirect URI https://djayres.github.io/TLA/ in the Google OAuth client)

## Keeping TLA in step with Life Admin
1. `python3 patch.py` (reads /home/claude/lifeapp/index.html, writes app/index.html)
2. Publish app/index.html to the TLA artifact
3. `python3 build_tla.py` (writes the djayres/TLA repo clone), commit and push that repo
