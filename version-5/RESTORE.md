# Life Admin + TLA — Version 5 (saved 29 Nov 2026, 14:30)

A complete, working snapshot of BOTH apps:
- **LA** — Life Admin, your real app (pink "LA" icon).
- **TLA** — Training Life Admin, the demo copy for testing and pitching (green "TLA" icon).

Earlier snapshots are in `version-1/` to `version-4/`.

**Easiest way to restore:** tell Claude
"Restore Life Admin and TLA to Version 5 from the version-5 folder in djayres/life-admin-app."

---

## New since Version 4
- Loading bar fills white over about 3 seconds; greeting stays at least 3 seconds.
- Header: loud pink "Share" button, heart (leave a review / suggest) instead of the gear.
- Settings is now its own tab, after the family names.
- Gentle moving sun, rays, leaves and clouds (works even with phone animations off); smaller sun.
- Price cards: compare buttons (Uswitch, MoneySuperMarket, Compare the Market…) are teal and sit side by side; "Fetch latest price" is plain white.
- Wording: "review your emails" instead of "read" ("Reviewing your inbox…", "Life Admin reviews your email and statements for you").
- TLA now lives in its own repo (djayres/TLA) and its own home-screen app.

## What's in this version

**LA (Life Admin)** — https://djayres.github.io/life-admin-app/
- "Less admin. More life." look: orange-to-pink sunset, smiling sun, drifting clouds, swaying leaves, bold Inter Tight headings, colour-coded cards with progress bars.
- Pink family logo in the header and on the greeting; "LA" home-screen icon.
- Greeting "Good morning, Darren" with a white loading bar that fills over about 3 seconds.
- 5 welcome screens: busy family on apricot sky; "Life Admin reviews your email and statements" (found list incl. energy tariff, fitness, a not-sure payment); price check; sleeping Pom "Smart help, kept private / No bank account access required"; "Less admin. More life." with our story and how affiliate links keep it free. Shown on first open, then once a day. Add `?welcome` to the link to play them any time.
- Settings tab: account, email reminders, share, suggest an improvement, T&Cs, privacy, delete all my data. Share button top right. Pop-ups on the 6th, 12th and 18th open.
- Everything from earlier versions: renewals, costs, To check, Docs vault, family notepads, statement reading, price check, account links.

**TLA (Training Life Admin)** — https://djayres.github.io/TLA/ and in Claude at https://claude.ai/artifact/WN52CMyUCF3DtJU1JxpdTN
- Identical to LA except: TLA badge and green icon; its own "TLA Demo Tracker" sheet; reads 18 fake emails for the Morgan family from Drive (TLA Demo > TLA Demo Emails), never Gmail; "Use the demo statement" reads the fake Harbour Bank statement; its own phone storage so it never shares LA's sign-in.
- Reset after every demo: gear > Delete all my data (bins the demo sheet and resets the welcome screens).
- RULE: whatever changes in LA also goes into TLA, unless there's a conflict.

---

## Folders

| Folder | What it is |
|---|---|
| `la-source/` | LA master file `index.html`, `shell.js` (Google sign-in), `build_standalone.py` (builds the home-screen app), PDF reader, and artwork (family2.webp, pom.webp, logo-tile.webp, family.jpg, sun.svg). |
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
rm -rf docs && cp -r version-4/la-live-app docs
git add -A docs && git commit -m "Restore LA Version 4" && git push
```

**TLA:**
```bash
git clone https://github.com/djayres/TLA.git
cd TLA
cp -r ../life-admin-app/version-4/tla-live-app/. .
git add -A && git commit -m "Restore TLA Version 4" && git push
```
Wait 1–2 minutes, then swipe each app away and reopen.

**Claude versions:** ask Claude to republish `la-source/index.html` (with its artwork) to both Life Admin artifacts (the shareable one is public: title "Life Admin (shareable)"), and `tla-source/app/index.html` to the TLA artifact.

---

## Settings these apps rely on (no secrets)

- **GitHub Pages:** `djayres/life-admin-app` (branch main, folder /docs) and `djayres/TLA` (branch main, root).
- **Google Cloud:** project `life-admin-516013`, OAuth Web client ID `103432783334-18bn0rai83la45hbjgk2moi0b9r97lij.apps.googleusercontent.com` (in config.js). Authorised JavaScript origin `https://djayres.github.io`. Redirect URIs `https://djayres.github.io/life-admin-app/` and `https://djayres.github.io/TLA/`. Test users: djayres1@gmail.com, johanna.ayres@gmail.com, guy.hhpi@gmail.com, paulayres11@gmail.com, Paul's work email.
- **Claude artifacts:** Life Admin `111c073f-151c-4b17-b5eb-5eb495657717` (private), Life Admin (shareable) `61195800-ab79-426a-b6e3-3e93b70d3607` (public), TLA `edca1e3c-112d-4a67-9fda-4f2a597204f1` (private).
- **Google Drive:** LA document vault folder `1bXZN93DDyZ9n_yYEodPMqjuDekAtYKxS`; onboarding art folder `1ZSqtNd6DLism7cZfjyGkKOYyzaMZb_bb`; TLA Demo `1aCUouZVr7va4K6hur4SE40qXrIznttSQ` (TLA Demo Emails `1djWJ5SYb4MveH2cP5ZYTbcirKgoxwiOc`, TLA Demo Statements `14xg-bA8dSoNGvbT543_GeCvDwoid291r`).
- **Tracker sheets:** LA uses "Life Admin Tracker" (tabs Renewals A–N, Monthly bills, To review, Change log, Status, Family, Presents, Notes); TLA uses "TLA Demo Tracker" (same layout, made fresh each demo).

## Golden rules
1. Never edit the backup folders. Make changes in the source, rebuild, push.
2. LA changes go into TLA too (run `sync_all.sh`).
3. Never put passwords, the Google client secret, or the WhatsApp key in a repo.
