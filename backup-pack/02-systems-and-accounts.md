# 02 · Systems, accounts and settings

Secrets are listed by **name and location only**. Their values are never written here, in chat, or in any repo (the repos are public).

## GitHub (owner: djayres)

| Repo | Public? | What it holds |
|---|---|---|
| djayres/life-admin-app | Public | The live website in `docs/` (GitHub Pages → wearelifeadmin.com). Hard saves `version-1` … `version-20` (each with RESTORE.md, LA source, LA live app, TLA source, TLA live app, worker, logo, Android launcher). `worker/` (Cloudflare Worker). `tla/` (copies of the TLA build scripts). `TODO.md`. Android app build (Capacitor, `www/`, `android` workflow). `.github/workflows/build-android.yml` and `deploy-worker.yml`. |
| djayres/TLA | Public | The training copy website (GitHub Pages → tla.wearelifeadmin.com). `source/` holds the TLA patch and build scripts. |
| djayres/life-admin-iphone | Public (so GitHub's Mac build minutes are free) | The iPhone app (Capacitor 7). Own copy of the web app in `www/` (refreshed by `scripts/copy-web.sh`). Native Swift plugin. Workflows `ios-build.yml` (build check) and `testflight.yml` (manual: "Send to TestFlight"). Saves iphone-1.0 … iphone-1.3. |

**GitHub Actions secrets (life-admin-app):** `CLOUDFLARE_API_TOKEN` (Workers deploy).
**GitHub Actions secrets (life-admin-iphone):** `ASC_KEY_ID` (L35RCJ8T4L, the App Store Connect key id, not secret), `ASC_ISSUER_ID`, `ASC_KEY_P8` (contents of AuthKey_L35RCJ8T4L.p8; Darren has the .p8 file in his Downloads).

## Domain and Cloudflare

- Domain **wearelifeadmin.com**, bought on Cloudflare (1 Dec 2026). DNS: apex and www → GitHub Pages; `tla` → GitHub Pages (djayres/TLA); `api` → the Worker custom domain.
- Public contact: **hello@wearelifeadmin.com**, forwarded to djayres1@gmail.com (Cloudflare Email Routing).
- Cloudflare account id: `0acf9792da7ae3a3f6ba908c57def923`.
- Worker **life-admin-lists** at https://api.wearelifeadmin.com (custom domain, `workers_dev = false`). Durable Objects: `ListDO` (migration v1) and `AskDO` (migration v2), SQLite-backed, free plan. It's deployed by pushing to `worker/` in life-admin-app (GitHub Action using wrangler-action v3, wranglerVersion 4.171.0).
- Allowed origins (CORS): wearelifeadmin.com, tla.wearelifeadmin.com, the Claude artifact hosts (`*.claudeusercontent.com`), and `capacitor://localhost` (the iPhone app).
- A Cloudflare API token was once pasted into chat. Darren was told to roll it, so treat any old token as dead.

## Google Cloud (OAuth for "Sign in with Google")

- Project **life-admin-516013** (project number 103432783334).
- OAuth client: web client (id begins 1034…, public, in `docs/config.js` as `LA_CLIENT_ID`). Authorised origin and redirect: https://wearelifeadmin.com/ (plus the TLA domain). The **client secret is never used or stored**: the app uses the token (implicit) flow.
- Google Picker API key `LA_PICKER_KEY` in config.js. It's public by design, restricted to wearelifeadmin.com and the Picker API. GitHub flags it as a "secret": close those alerts as "won't fix".
- Scopes: `openid email profile`, `drive.file`, `calendar.events` (sensitive), `calendar.calendarlist.readonly`. All are asked for at first sign-in (since 7 Dec 2026).
- Publishing status: **In production**. Branding verified. **Data access under review**: submitted 7 Dec 11:44; Google's checklist email answered 7 Dec 20:42 with scope justifications. Don't change scopes, domain or branding until it's approved.
- Demo video for Google: https://youtu.be/w_jRjJA6vCA (unlisted).
- Privacy policy: https://wearelifeadmin.com/privacy.html (includes the Limited Use statement; last updated 7 Dec 2026).

## Claude pieces

- **Sweep engine (hidden Claude copy of Life Admin):** artifact https://claude.ai/artifact/CwsuuFE2Q9RbHzYv3tapXF (slug 60be1084-bd93-4a1f-800b-74785817c6ce). It's the v1.19 index.html running inside Claude with the Gmail, Calendar, Drive and Sheets connectors. It's used by "open in Claude" AI features (reading statements, typed notes). Darren's rule: keep it and never think about it. Website links to it via `shell.js` (DARREN/SHARED constants).
- **TLA sweep engine:** artifact slug edca1e3c-112d-4a67-9fda-4f2a597204f1.
- **Scheduled task "Life Admin morning email sweep":** id trig_01PWbJyHDRMxwsQY7dya8ahr, daily 06:37 Europe/London, model claude-opus-5-5, auto-approve. The full prompt is in 04.
- **Design canvas (Coming up card options):** https://claude.ai/artifact/HdfYM6XbToQ7CEbu7XEUut.
- Claude account connectors used: Gmail, Google Drive, Google Sheets, Google Calendar, Google Docs.

## Darren's data

- Tracker: "Life Admin Tracker", spreadsheetId `134ii3TiFSpKYCi_Zov2MES6Cy__QtRG61YCRukmEFdM` (Darren's Drive).
- Drive folder "Life Admin backups" (zip backups from Version 4 and 5, 29 Nov).
- Drive folder "TLA Demo" (fake demo emails as Google Docs).

## Apple

- Apple Developer Program: individual, Team ID **TFF6WF9WKZ**, renews 7 Dec 2027 (£79/yr). **Auto-renew is OFF**: decide in Nov 2027 or the iPhone app stops for testers.
- App Store Connect app: **"Life Admin: Household"** (placeholder name; "Life Admin" was taken; Darren wants a better name before publishing). Apple ID 6844113145, bundle id **com.wearelifeadmin.app**, SKU lifeadmin-ios.
- API key "GitHub" (Admin) with key id L35RCJ8T4L, issuer id in GitHub secret.
- TestFlight internal group "Family" with Darren (djayres1@gmail.com). Jo is on Android, so she uses the website.

## Android

- The Android app is a Capacitor launcher that opens https://wearelifeadmin.com/. It's built by GitHub Actions in life-admin-app (`build-android.yml`, APK artifact). Darren currently uses the website installed to his home screen.

## Other

- WhatsApp alerts (Darren's trading projects) use CallMeBot. **Never print the key.** Life Admin itself doesn't use it.
- Darren's Gmail: djayres1@gmail.com (owner of everything above).
