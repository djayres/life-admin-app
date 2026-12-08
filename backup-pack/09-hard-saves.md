# 09 · Hard saves

Every hard save is a full copy of both apps inside djayres/life-admin-app. To go back to one, tell Claude: "Restore Life Admin and TLA to Version N from the version-N folder in djayres/life-admin-app."

| Folder | Save |
|---|---|
| version-1 | Life Admin — Version 1 (saved 28 Nov 2026) |
| version-2 | Life Admin — Version 2 (saved 28 Nov 2026, 23:30) |
| version-3 | Life Admin — Version 3 (saved 29 Nov 2026, 08:30) |
| version-4 | Life Admin + TLA — Version 4 (saved 29 Nov 2026, 12:15) |
| version-5 | Life Admin + TLA — Version 5 (saved 29 Nov 2026, 14:30) |
| version-6 | Life Admin + TLA: Version 6 (saved 30 Nov 2026, 14:45) |
| version-7 | Life Admin + TLA: Version 7 (v1.7, saved 30 Nov 2026, 19:05) |
| version-8 | Life Admin + TLA: Version 8 (v1.8, saved 1 Dec 2026, 11:58) |
| version-9 | Life Admin + TLA: Version 9 (v1.9, saved 1 Dec 2026, 20:35) |
| version-10 | Life Admin + TLA: Version 10 (v1.10, saved 3 Dec 2026, 06:45) |
| version-11 | Life Admin + TLA: Version 11 (v1.11, saved 3 Dec 2026, 10:55) |
| version-12 | Life Admin + TLA: Version 12 (v1.12, saved 3 Dec 2026, 12:35) |
| version-13 | Life Admin + TLA: Version 13 (v1.13, saved 3 Dec 2026, 17:05) |
| version-14 | Life Admin + TLA: Version 14 (v1.14, saved 3 Dec 2026, 19:32) |
| version-15 | Life Admin + TLA: Version 15 (v1.15, saved 3 Dec 2026, 19:58) |
| version-16 | Life Admin + TLA: Version 16 (v1.16, saved 5 Dec 2026, 13:20) |
| version-17 | Life Admin + TLA: Version 17 (v1.17, saved 5 Dec 2026, 17:30) |
| version-18 | Life Admin + TLA: Version 18 (v1.18, saved 7 Dec 2026, 09:30) |
| version-19 | Life Admin + TLA: Version 19 (v1.19, saved 7 Dec 2026, 09:45) |
| version-20 | Life Admin + TLA: Version 20 (v1.20, saved 7 Dec 2026, 21:10) |

The iPhone app's saves are in djayres/life-admin-iphone (iphone-1.0 … iphone-1.3, each with RESTORE.md).

Darren also keeps zip backups of Versions 4 and 5 in Google Drive › "Life Admin backups".

**Since Version 20** (not yet in a hard save): Costs and Docs moved after Family; Share list "Ask someone to do it all" and "Save to Family". These are live, and in this pack's code/ folder.

---

## Version 20 restore notes (full)

# Life Admin + TLA: Version 20 (v1.20, saved 7 Dec 2026, 21:10)

A complete, working snapshot of BOTH apps:
- **LA**: Life Admin, your real app, at wearelifeadmin.com (teal "LA" icon).
- **TLA**: Training Life Admin, the demo copy for testing and pitching (green "TLA" icon).

Earlier snapshots are in `version-1/` to `version-20/`. The number in Settings (bottom of the page) matches the save point: v1.20 = version-20.

**Easiest way to restore:** tell Claude
"Restore Life Admin and TLA to Version 20 from the version-20 folder in djayres/life-admin-app."

The iPhone app is a separate project (djayres/life-admin-iphone) with its own saves (iPhone 1.0 to 1.3). It copies its app from this one.

---

## New since Version 19
- Settings shows Life Admin 1.20.
- **Coming up card** on Light admin is no longer black: a soft warm nude taken from the lady's skin on the loading picture (#ecd6cb), deep warm brown writing, rosewood Compare deals button. Overdue stays red; "Nothing due" stays light grey. Layout unchanged.
- **Google Calendar** is asked for at the first Google sign-in with the other permissions, and shows in Settings as a green switch (turning it off sticks). Privacy policy updated to match (asked at sign-in, checked daily).
- **Check my calendar now** moved from Settings to the front page sweep card, next to the email button; it turns green and pulses while checking, then says "All checked" or "Found N to check".
- The app waits 60 seconds away before going back to the home screen (was 30), and the welcome screen waits 60 seconds before replaying (was 20).
- Dates saved in the sheet as plain numbers (e.g. 46368) are now read correctly (Jennifer's Ten Tors walk, 12 Dec).
- New banner: the lipstick smiley (34 in the rotation).
- The iPhone app's Google sign-in is handed back to the app from wearelifeadmin.com (shell.js, only when the sign-in came from the iPhone app). Share list server allows the iPhone app (capacitor://localhost).
- Google verification: checklist reply sent 7 Dec with scope justifications.

## Also in this version (from Version 19)
- Settings shows Life Admin 1.19.
- **New welcome slides** (6): white, thin black type, the lady pictures (panel1, build, beep, pom2, no, relax stills). Running a home is a lot / Let us carry the mental load / Never miss a birthday / It doesn't all have to be you (Share me, Share list) / Never overpay on a renewal / Less admin. More life. (private and free) with Let's get started. Side-by-side layout on a computer. Never shown inside the Claude sweep copy.
- **Voice reminders**: "Remind me" button on Light admin and a teal mic on Dates. Say or type it ("Remind me to book Jo's MOT next Tuesday at 10am"); it works out what, day and time, you check it and Save. Saved in Dates as Kind "Reminder" with a ⏰; with Calendar on, Google alerts you on the day at that time.
- TLA demo emails: nativity, a party invite and parents' evening added; the demo sweep finds up to 5 dates.
- Install banner adds "Already installed? Open Life Admin from your home screen instead."

## Also in this version (from Version 18)
- Settings shows Life Admin 1.18.
- **Share me auto-accept**: the WhatsApp or email now says "Tap here to say yes" with a link (https://api.wearelifeadmin.com/y/<id>). The person sees the item and taps Yes, I'll take it / Not this time, and later I've done it. No account needed.
- The app checks the answers when it opens, every minute while open, and when you come back to it. The card turns green ("Jo's got it"), pink ("Jo can't this time", with Ask someone else / Keep it myself), or ticked ("Jo sorted it"), and a short message says what changed.
- Nudge re-sends the same link. Take it back deletes the link. Older shares without a link still use the manual "said yes".
- Server: AskDO added to the Cloudflare Worker (worker/src/index.js). Privacy page mentions Share me answers.

## Also in this version (from Version 17)
- Settings shows Life Admin 1.17.
- **Share list** tab (Deep admin, after Dates, before Family): start a list, type or talk items in (commas, new lines or "next" split them), invite by WhatsApp; anyone with the link adds, comments, ticks off or taps "I'll take it"; "Ask" sends a WhatsApp ask per item. Guest page wearelifeadmin.com/l.html#<id>, no sign-up.
- Edit menu on any item: **Send to Share list** (new list from it, or add to an existing list).
- Share lists live on a Cloudflare Worker + Durable Object at https://api.wearelifeadmin.com (code in `worker/`, deployed by GitHub Actions with the repo secret CLOUDFLARE_API_TOKEN). The tracker tab "Share lists" keeps your list ids and delete keys.
- Website sweep button says "Emails checked automatically" (the 06:37 scheduled task does the sweep); Calendar is checked daily on first open.
- Privacy page: Share lists and Cloudflare added.

## Also in this version (from Version 16)
- Settings shows Life Admin 1.16.
- One Life Admin only: wearelifeadmin.com. The old Claude copies were deleted. A new hidden Claude copy (https://claude.ai/artifact/CwsuuFE2Q9RbHzYv3tapXF) exists only to run the AI email sweep; the Sweep button opens it and it starts sweeping by itself. TLA's Claude copy does the same for TLA.
- Inside Claude the welcome slides no longer replay.
- Scheduled task "Life Admin morning email sweep" runs every day at 06:37 UK and writes new finds into To check (skips if you swept by hand that day).
- The Android launcher app was uninstalled from Darren's phone; its code now opens wearelifeadmin.com if it is ever rebuilt.

## Also in this version (from Version 15)
- Settings shows Life Admin 1.15.
- Six more banners: Pomeranian cuddle, face the sun, Groucho disguise, beep beep, Great Dane, red ball. 33 in rotation (3 strips + 30 animations).
- All original GIFs (31) in `/gifs`.

## Also in this version (from Version 14)
- Settings shows Life Admin 1.14.
- **Banners:** 27 in rotation (3 still strips + 24 animations), incl. shrug, phone bad news, bearskin hat, lean back and relax, oops.
- **Coming up cards swipe** left/right (n of N, dots).
- **Icons:** LA = bold white LA, orange circle, pink stripe on teal fading light to dark; TLA = the original green one.
- **Welcome slides:** Pom and plant gone; letter-reading picture on the Smart help slide; LA badge teal; "I already have an account" in white.
- **Sign-in screen:** "Less admin. More life. Running a household, let's be honest, is a big mental load..."
- **Why we built this:** rewritten (mental load sharing, light-touch AI vs big tech, what we're here for as prose, a little honesty about comparison-site income, no orange, smaller type).
- "Go deep" line removed from Light admin (use the switch at the top).
- **All original GIFs** in `/gifs` (25 files) and `la-source/art-bank`.

## Also in this version (from Version 13)
- Settings shows Life Admin 1.13.
- **New face of the app:** the dotted-print lady (teal) is the logo tile, icons, loading screen and first welcome slide.
- **Light admin:** "Less admin. More life." headline; banner with a greeting line (night owl after 9pm, early bird 4 to 7am); banner rotates through 23: three still strips (cream, blush, grey) and 20 animations that play once after the loading screen and hold their last frame.
- **Comms buttons are bright teal** (Share me, Send on WhatsApp / Send by email, voice note, Share). Share me can send by WhatsApp or email.
- **Deep admin:** score and weekly sweep inside one teal box; score ring bright green; coloured cost bars; happy dates (birthdays, anniversaries) blush pink until accepted.
- **Weekly Google Calendar check** for missed family events (goes into To check).
- **All the original GIFs** are saved, named by what happens, in `/gifs` at the top of the repo and in `la-source/art-bank` here.

## Also in this version (from Version 12)
- Settings shows Life Admin 1.12.
- **Two layers: Light admin and Deep admin.** A switch under the logo. The app opens in Light admin every time and goes back to it after 30 seconds away.
- **Light admin** (the calm home screen): "Morning, Darren. Life, sorted." and how many things need you this month; a swipeable strip of the next 30 days (black dots bills, pink dots dates; tap a day to see it); one Coming up card (Compare deals, Done, Share me, Details); Money and Dates tiles; Things I found (when To check has items); Little things, sorted (next 3); Go deep link.
- **Send a voice note** box in Light admin: record in the app, play back, send through the phone's share menu to WhatsApp (arrives as an audio file).
- **Deep admin** is the full app exactly as Version 11.
- Android build: caches Gradle downloads and retries if Maven Central rate-limits.

## Also in this version (from Version 11)
- Settings shows Life Admin 1.11.
- **Clean look**: white background, thin black Inter type, black pill buttons, light grey tabs, fine grey card outlines. No sun, clouds, leaves or orange sky. Welcome slides are white with the falling petals and family drawing kept. All of it is one block, `<style id="clean">` at the end of the head in index.html: delete that block to get the apricot look back.
- Changing tabs no longer jumps the screen up and down.
- (The joined bills + dates view was tried and rolled back; not in this version.)

## Also in this version (from Version 10)
- Version counter: Settings shows Life Admin 1.10.
- **Share me**: ✎ Edit button in the corner of Next up, To check, Dates and family notes. Menu: Done, All done, Edit, Remind me, Share me, Delete (with Undo). Share me emails the item; card goes peach while waiting, mint green when accepted, tick when done. "Shared" column in the sheet.
- Edit menu closes when you tap outside it or on a blank part of it.
- To check items sit small; tap to open, tap again to shrink back.
- One **Family** tab at the top with sub-tabs per person (Darren, Jo, Jennifer, Adeline, +). Family notes can put their dates into Dates with reminders.
- "Why we built this" mission page (mission.html), linked from sign-in, Settings and the last welcome slide.
- Layout preview at wearelifeadmin.com/preview/.
- s.html (Yes/No share page) is in the build but NOT used by emails; emails just say "please reply to say yes".
- Still the apricot/peach look (Pom, sunshine, Lora + Inter).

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
rm -rf docs && cp -r version-15/la-live-app docs
git add -A docs && git commit -m "Restore LA Version 15" && git push
```

**TLA:**
```bash
git clone https://github.com/djayres/TLA.git
cd TLA
cp -r ../life-admin-app/version-15/tla-live-app/. .
git add -A && git commit -m "Restore TLA Version 15" && git push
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
