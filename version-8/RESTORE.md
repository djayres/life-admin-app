# Life Admin + TLA: Version 8 (v1.8, saved 1 Dec 2026, 11:58)

A complete, working snapshot of BOTH apps:
- **LA**: Life Admin, your real app (pink "LA" icon).
- **TLA**: Training Life Admin, the demo copy for testing and pitching (green "TLA" icon).

Earlier snapshots are in `version-1/` to `version-7/`. The number in Settings (bottom of the page) matches the save point: v1.8 = version-8.

**Easiest way to restore:** tell Claude
"Restore Life Admin and TLA to Version 8 from the version-8 folder in djayres/life-admin-app."

---

## New since Version 7
- **Version counter:** Settings shows Life Admin 1.8 (TLA: "training copy of Life Admin 1.8").
- **First-run walkthrough:** two welcome lines, then the "3 steps and you're away" card: Add a bank statement, Sweep your emails, Review To check. A curved arrow lands on each next button and stays until it's tapped. When all three are done: "Would you like to be shown around? Yes please / No thanks".
- **Green loading line** under the current step while the statement or emails are being read (now at half speed).
- **To check heading:** "Add the things I found to your list." with "Add the ones that matter, leave off the rest." underneath, in black.
- **Away timers:** away 30 seconds or more returns to Next up; 2 minutes or more starts fresh (not while picking a file).
- **Email reminder heads-up** only from the 6th open, never during setup.
- **TLA demo:** works in the installed app without AI. The demo statement gives 8 findings (7 monthly bills plus Barbican Pizza Co to leave off) and the demo emails give 7 (up to 2 birthdays/anniversaries and the 5 biggest priced renewals). 15 in total.
- **LA installed app:** statement and email jobs that need AI show a link to open Life Admin in Claude, until the Cloudflare AI relay is set up.
- Onboarding arrows are white in a defined circle; the little flower and the "tracker is ready" box are gone.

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
rm -rf docs && cp -r version-8/la-live-app docs
git add -A docs && git commit -m "Restore LA Version 8" && git push
```

**TLA:**
```bash
git clone https://github.com/djayres/TLA.git
cd TLA
cp -r ../life-admin-app/version-8/tla-live-app/. .
git add -A && git commit -m "Restore TLA Version 8" && git push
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
