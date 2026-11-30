# Life Admin + TLA: Version 6 (saved 30 Nov 2026, 14:45)

A complete, working snapshot of BOTH apps:
- **LA**: Life Admin, your real app (pink "LA" icon).
- **TLA**: Training Life Admin, the demo copy for testing and pitching (green "TLA" icon).

Earlier snapshots are in `version-1/` to `version-5/`.

**Easiest way to restore:** tell Claude
"Restore Life Admin and TLA to Version 6 from the version-6 folder in djayres/life-admin-app."

---

## New since Version 5
- **Palette:** warm apricot, peach and cream (from the family illustration). App icon is the softer pink LA tile with a lighter top for depth.
- **House style:** handwritten script line on top (Lora italic), plain type underneath (Inter).
- **Home sky:** the "Life is busy" apricot sky, small high clouds at about half strength drifting below the tabs, 3 faint falling leaves that stop at each page's first heading, plants in front of the clouds, smaller sun beside the headline. Family pages get small clouds and 6 leaves raining behind the notes.
- **Greeting:** "Good afternoon," then the name underneath, in the script font.
- **Home:** "Your tracker in Google Drive" line removed; thinner score ring; compact bank statement drop box; bank-link card hidden; returns to Next up after 30 seconds away.
- **New Dates tab** (after Docs): search or add ("Mum's birthday 12 Feb"), simple list with days to go, Edit (save, delete, and "Remind me 14 days before", which turns the Edit button green). The email sweep finds birthdays and sends them to To check first.
- **To check:** answered "Leave off" items have an Edit button to put them back.
- **Settings > Notifications:** short intro plus Next up (on from install), Dates and Family reminder switches; always 14 days before. (The email sender itself is not built yet.)
- **Welcome slides:** smaller, fainter clouds; leaves behind the family; one body text size; "life in one calm place"; scrolling Coming up list on "Never overpay"; scrolling notifications and a tilted pink LA sticker on the last slide, which now reads "Life admin never felt this good." with "Let's get started".
- **Our ad tab** caption shortened.

---

## Folders

| Folder | What it is |
|---|---|
| `la-source/` | LA master file `index.html`, `shell.js` (Google sign-in), `build_standalone.py` (builds the home-screen app), PDF reader, artwork (family2.webp, pom.webp, logo-tile.webp, family.jpg, sun.svg, la-badge.png) and the ad (ad.mp4, ad-poster.jpg). |
| `la-live-app/` | Exact copy of the live LA website (what GitHub Pages serves from life-admin-app/docs). |
| `tla-source/` | TLA builders: `patch.py` (turns LA's index.html into TLA's), `make_tla_builder.py` + `build_tla.py` (build TLA's home-screen app), `sync_all.sh` (rebuilds LA and TLA together), `make_statement.py` + `demo-statement.pdf`, `tla-icon.svg`, and `app/index.html` (the TLA page published in Claude). |
| `tla-live-app/` | Exact copy of the live TLA website (the djayres/TLA repo). |
| `logo/` | Logo and icon sources (incl. icon-LA.svg). |
| `apk-launcher/` | Old Android launcher, kept just in case. |

No passwords or keys are in this backup (the repos are public).

---

## Restore by hand (laptop with Git)

**LA:**
```bash
git clone https://github.com/djayres/life-admin-app.git
cd life-admin-app
rm -rf docs && cp -r version-6/la-live-app docs
git add -A docs && git commit -m "Restore LA Version 6" && git push
```

**TLA:**
```bash
git clone https://github.com/djayres/TLA.git
cd TLA
cp -r ../life-admin-app/version-6/tla-live-app/. .
git add -A && git commit -m "Restore TLA Version 6" && git push
```
Wait 1–2 minutes, then swipe each app away and reopen.

**Claude versions:** ask Claude to republish `la-source/index.html` (with its artwork) to both Life Admin artifacts (the shareable one is public: title "Life Admin (shareable)"), and `tla-source/app/index.html` to the TLA artifact.

---

## Settings these apps rely on (no secrets)

- **GitHub Pages:** `djayres/life-admin-app` (branch main, folder /docs) and `djayres/TLA` (branch main, root).
- **Google Cloud:** project `life-admin-516013`, OAuth Web client ID `103432783334-18bn0rai83la45hbjgk2moi0b9r97lij.apps.googleusercontent.com` (in config.js). Authorised JavaScript origin `https://djayres.github.io`. Redirect URIs `https://djayres.github.io/life-admin-app/` and `https://djayres.github.io/TLA/`. Test users: djayres1@gmail.com, johanna.ayres@gmail.com, guy.hhpi@gmail.com, paulayres11@gmail.com, Paul's work email.
- **Claude artifacts:** Life Admin `111c073f-151c-4b17-b5eb-5eb495657717` (private), Life Admin (shareable) `61195800-ab79-426a-b6e3-3e93b70d3607` (public), TLA `edca1e3c-112d-4a67-9fda-4f2a597204f1` (private).
- **Google Drive:** LA document vault folder `1bXZN93DDyZ9n_yYEodPMqjuDekAtYKxS`; onboarding art folder `1ZSqtNd6DLism7cZfjyGkKOYyzaMZb_bb`; TLA Demo `1aCUouZVr7va4K6hur4SE40qXrIznttSQ` (TLA Demo Emails `1djWJ5SYb4MveH2cP5ZYTbcirKgoxwiOc`, TLA Demo Statements `14xg-bA8dSoNGvbT543_GeCvDwoid291r`).
- **Tracker sheets:** LA uses "Life Admin Tracker" (tabs Renewals A–N, Monthly bills, To review, Change log, Status, Family (now with a Reminder column H), Presents, Notes); TLA uses "TLA Demo Tracker" (same layout, made fresh each demo).

## Golden rules
1. Never edit the backup folders. Make changes in the source, rebuild, push.
2. LA changes go into TLA too (run `sync_all.sh`).
3. Never put passwords, the Google client secret, or the WhatsApp key in a repo.
