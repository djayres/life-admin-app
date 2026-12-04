# Ad: "Carrying the mental load? Hand it over." (draft, 4 Dec 2026)

30-second 9:16 Instagram Reel, no sound (add a trending track in Instagram).
Hook on the overwhelmed-woman picture, then the real app filmed on a fake "Morgan family":
Light admin (kids first: nativity, party invite, concert), Deep admin Dates, Share me (the nativity to Jo on WhatsApp, turns green), then bills briefly, end card "We've got you."

How it was made:
1. Copy `docs/` to a local folder, swap `shell.js` for `demo-shell.js` (fake tracker, no Google), and in that copy's index.html
   expose `window.__shSet=shSet;window.__render=()=>render();` stop `shWa` navigating to wa.me, set `LBAN=8` (the letter banner) and expose `window.__lbReplay` so it plays from the start of filming. Serve it on localhost:8765.
2. `python3 rec.py` films the taps and scrolls (Chrome screencast frames).
3. `python3 compose.py render` builds the hook, the phone scenes with captions and the end card, then concat.

Compare-deals buttons are hidden while filming (see ../AD-RULES.md).
