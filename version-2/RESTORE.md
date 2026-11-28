# Life Admin — Version 2 (saved 28 Nov 2026, 23:30)

This folder is a complete, working snapshot of the Life Admin app as of 28 Nov 2026.
If the app ever gets broken, follow the steps below to put this exact version back.

Saved in the repo https://github.com/djayres/life-admin-app in the folder `version-2/` (and in the emailed zip).

---

## What this version does

- Opens full screen from the home-screen icon (no Claude bar), signs in with Google.
- Opening greeting: "Good morning / afternoon / evening, <first name>", "Getting your life admin…", white progress bar. Also shows again when the app is reopened after 20+ seconds away.
- Bright green look: home icon matches the in-app sun logo; green header and loading screen.
- Tabs: Next up, Costs, To check, Docs, then one notepad tab per person, and a ＋ tab to add a family member.
- Cards show: price check strip (last price, renewal quote, Fetch latest price, compare links, Enter quote), tax deadlines card, document links, and a live "account ↗" link.
- Reads Monzo current-account and Monzo Flex statements (filename decides which account).
- NEW in Version 2: bigger logo with centred lettering; bright green header and loading screen; white loading bar that always fills; Share button and gear (Settings) top right; Tell your friends card; Settings page (account, email-reminder choice, share, suggest an improvement, Terms and conditions, Privacy policy, Delete all my data); pop-ups on the 2nd (email reminders), 4th (share) and 8th (feedback) open.
- Onboarding demo (4 swipe screens with the family illustration) saved in `onboarding-demo/`, live at https://claude.ai/artifact/BE9ZCLRPWio3j9xm37YdWw. Not yet built into the app.
- Data lives in your Google Sheet "Life Admin" tracker in Google Drive (not in the app).

---

## What's in this folder

| Folder | What it is |
|---|---|
| `source/index.html` | **The app itself.** The one master file. Everything else is built from it. |
| `source/shell.js` | Google sign-in + Google Sheets/Drive connection used by the full-screen app. |
| `source/build_standalone.py` | Builds the full-screen app (adds greeting, sign-in screen, install banner, green colours) from `index.html` into `docs/`. |
| `source/pdf.min.js`, `pdf.worker.min.js` | PDF reader used for bank statements. |
| `live-app/` | Exact copy of the live website files (what GitHub Pages serves): `index.html`, `shell.js`, `config.js`, `manifest.json`, `sw.js`, icons, logo. |
| `logo/` | Logo source files. `logo.svg` = in-app logo. `icon-bright.svg` = home-screen icon. |
| `onboarding-demo/` | The approved onboarding screens (index.html + family.jpg). Open index.html in a browser to see it. |
| `apk-launcher/` | The older Android APK launcher (Capacitor). Superseded by the full-screen web app; kept just in case. |

No passwords, API keys or secrets are in this folder (the repo is public).

---

## Restore — quickest way (put the live app back exactly)

On a laptop with Git installed:

```bash
git clone https://github.com/djayres/life-admin-app.git
cd life-admin-app
rm -rf docs
cp -r version-2/live-app docs
git add -A docs
git commit -m "Restore Version 2"
git push
```

Wait 1–2 minutes for GitHub Pages to update. Then on the phone: open the app, pull down to refresh (or remove the home-screen icon and add it again from https://djayres.github.io/life-admin-app/).

**Or just ask Claude:** "Restore Life Admin to Version 2 from the version-2 folder in djayres/life-admin-app."

---

## Restore — the Claude versions (artifacts)

The same `source/index.html` is also published inside Claude as two artifacts:

| Artifact | Link | Who |
|---|---|---|
| Life Admin (Darren's) | https://claude.ai/artifact/37YJK3ing21Rw7bVb3PY54 (slug 111c073f-151c-4b17-b5eb-5eb495657717) | Private to Darren |
| Life Admin (shareable) | https://claude.ai/artifact/CzS2amz5zPkn7o5wCZkEPY (slug 61195800-ab79-426a-b6e3-3e93b70d3607) | Public link for Jo, Guy etc. |

To restore: ask Claude to "republish version-2/source/index.html to both Life Admin artifacts". (The shareable one is public, so Claude must republish it as public with the title "Life Admin (shareable)".) Both must always be like-for-like, except Darren's documents live only in his tracker.

---

## Rebuilding the full-screen app from source (if you edit index.html)

```bash
# folder layout expected by the build script:
#   /home/claude/lifeapp/            <- index.html, shell.js, build_standalone.py, pdf*.js
#   /home/claude/life-admin-app/docs <- output
python3 build_standalone.py
```

If you run it somewhere else, edit the two paths at the top of `build_standalone.py`. The script keeps the existing `config.js` (Google client ID) if one is already in `docs/`.

Then commit and push `docs/`.

---

## Settings this version depends on (no secrets)

**GitHub Pages**: repo `djayres/life-admin-app`, branch `main`, folder `/docs`. Site: https://djayres.github.io/life-admin-app/

**Google Cloud** (console.cloud.google.com):
- Project: `life-admin-516013`, OAuth consent screen External, status Testing.
- Test users: djayres1@gmail.com, johanna.ayres@gmail.com, guy.hhpi@gmail.com (add anyone new here, or they can't sign in).
- OAuth Web client ID: `103432783334-18bn0rai83la45hbjgk2moi0b9r97lij.apps.googleusercontent.com` (lives in `docs/config.js`).
- Authorised JavaScript origin: `https://djayres.github.io`
- Authorised redirect URI: `https://djayres.github.io/life-admin-app/`
- APIs enabled: Google Sheets API, Google Drive API. No billing, no free trial needed.
- Sign-in scopes: openid, email, profile, spreadsheets, drive.

**Google Sheet tracker** (found by name in your Drive, "Life Admin"). Tabs and columns:
- Renewals A–N: Item, Who, Provider, Policy, Due date, Days left, Last price, How paid, Status, Notes, Source, Renewal quote, Documents (`name|url` per line), Account link
- Monthly bills, To review, Change log, Status
- Family: Person, What, Date, End date, Repeats, Kind ("Profile" rows = people/tabs), Notes
- Presents: For, Present, Occasion, Price, Status, Where from, Added, Notes
- Notes: Person, Title, Body, Updated
- Dates are written as text, e.g. "11 Dec 2026".

**Document vault**: Google Drive folder ID `1bXZN93DDyZ9n_yYEodPMqjuDekAtYKxS`.

**Weekly sweep**: Claude scheduled task, Mondays, checks email + statements and WhatsApps alerts. (The WhatsApp key lives only inside the scheduled task, never in this repo.)

---

## Golden rules
1. Never edit `live-app/` in this folder — it is the backup. Make changes in the main `docs/` and source.
2. Keep Darren's and the shareable version identical (except Darren's documents).
3. Never put passwords, the Google client *secret*, or the WhatsApp key in the repo.
