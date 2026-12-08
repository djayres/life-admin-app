# 10 · Code map

The full code is in GitHub. This pack's `code/` folder holds complete copies (not summaries) of every hand-written source file as of 8 Dec 2026. The images, videos, pdf.js and other bulky files stay in the repos.

## Website (LA): `code/lifeapp/` → built into life-admin-app/docs

| File | What it does |
|---|---|
| index.html | The whole app (about 255 KB): HTML, CSS and one big script. Holds the tabs, Light and Deep admin, rendering, the tracker read/write (`TABS`, `HEAD`), sweeps, calendar sync, reminders, Share me (asks), Share list wiring, Family, Settings, welcome slides, the banner rotation (`IM` map, 34 banners), voice reminders (`vrParse`), the tab order (`tabOrder`) and the version (`VERSION`). Works both inside Claude (window.claude) and on the web through shell.js. |
| shell.js | Makes the app work outside Claude. Google sign-in (token flow, silent refresh), calls to the Google APIs that act like Claude's connectors (Sheets, Drive, Calendar, Picker), the hand-back for iPhone sign-in, and links to the Claude sweep engine. |
| config.js | Public settings: `LA_CLIENT_ID` (OAuth web client id) and `LA_PICKER_KEY` (Picker browser key, restricted to the domain). Public by design. |
| lists.js | Share list client (`window.LAL`): create, get, join, add, patch, remove, comment, rename, destroy, link, split typed or spoken text into items, and `mount()` (the list screen, with an `extra` hook for the Ask-all and Save-to-Family buttons). |
| l.html | The guest page for a shared list (asks for a name, then shows the list). |
| privacy.html | The privacy policy (Google verification relies on it matching the app). |
| mission.html | "Why we built this". |
| s.html | The share landing page. |
| build_standalone.py | Builds `docs/` from the source: copies the assets (its file list must include any new image), injects shell.js and config, cache-busting (`shell.js?v=18`), the splash, the install banner and the 20s→60s welcome replay. |

## TLA: `code/tla/` (and djayres/TLA/source)

| File | What it does |
|---|---|
| patch.py | Turns the LA index.html into TLA: demo emails (`TLA_DEMO_EMAILS` from demo_emails.py), the demo statement, demo sweep, green branding, and removes LA-only lines. It uses exact-text replacements that fail loudly when the LA code changes. |
| make_tla_builder.py, build_tla.py | Build the TLA site into the TLA repo. |
| demo_emails.py, make_statement.py | The fake emails and fake bank statement PDF. |

`code/sync_all.sh` rebuilds LA and TLA together.

## Share list server: `code/worker/`

`src/index.js` is the Cloudflare Worker: ListDO (lists, items, comments, members, owner key) and AskDO (Share me answers), the "Tap here to say yes" page at `/y/<id>`, CORS. `wrangler.toml` holds the name, custom domain and Durable Object migrations.

## Workflows: `code/workflows/`

`deploy-worker.yml` (deploys the Worker on push to `worker/`) and `build-android.yml` (the Android APK launcher).

## iPhone: `code/iphone/`

`iphone.js` (sign-in bridge, notifications, Face ID, PDF sharing), `iphone-patch.py` and `copy-web.sh` (make www/ from the website), `LAAuthPlugin.swift` (native sign-in sheet and Face ID), `Info.plist`, `capacitor.config.json`, `package.json`, and the workflows `ios-build.yml` and `testflight.yml`.
