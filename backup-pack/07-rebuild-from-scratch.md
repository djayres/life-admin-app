# 07 · Rebuild from scratch

Use this if the chat, the working folders or a repo were lost. Each step says what it restores. The quickest route is always: **"Restore Life Admin and TLA to Version 20 from the version-20 folder in djayres/life-admin-app"**, said to a Claude session with GitHub access.

## A. Working folders (for a Claude cloud session)

1. Attach djayres/life-admin-app, djayres/TLA and djayres/life-admin-iphone with push access.
2. Clone life-admin-app to `/home/claude/life-admin-app` and TLA to `/home/claude/tla-repo`.
3. Copy `life-admin-app/version-20/la-source/` to `/home/claude/lifeapp/` (the LA source, with build_standalone.py and all images).
4. Copy `life-admin-app/version-20/tla-source/` to `/home/claude/tla/` (patch.py, build_tla.py, make_tla_builder.py, demo_emails.py, make_statement.py, demo-statement.pdf, icons/, app/). Put `sync_all.sh` at `/home/claude/sync_all.sh`.
5. Overlay the newest text source on top: copy every file in this pack's `code/lifeapp/` (also in the repo at `backup-pack/code/lifeapp/`) into `/home/claude/lifeapp/`. These carry the changes made after Version 20 (tab order, Share list Ask-all and Save to Family).
6. Run `bash /home/claude/sync_all.sh`, then commit and push both repos.

## B. Websites (GitHub Pages)

- life-admin-app: Settings › Pages › deploy from branch `main`, folder `/docs`. Custom domain wearelifeadmin.com, enforce HTTPS.
- TLA: Pages from `main`, root. Custom domain tla.wearelifeadmin.com.
- Cloudflare DNS for the apex, www and tla points to GitHub Pages (A records 185.199.108–111.153 for the apex, CNAME djayres.github.io for subdomains), DNS only (grey cloud).

## C. Share list server (Cloudflare Worker)

1. Cloudflare › Workers & Pages: make sure a workers.dev subdomain exists (open the Workers page once).
2. Create an API token with Workers edit permissions, and add it to life-admin-app as the GitHub secret `CLOUDFLARE_API_TOKEN`.
3. Push any change under `worker/`. The deploy-worker workflow publishes `life-admin-lists` with the ListDO and AskDO Durable Objects and the custom domain api.wearelifeadmin.com.
4. If rebuilt from nothing, existing lists and asks are lost (they live in the Durable Objects). The tracker sheets only hold list ids.

## D. Google sign-in

1. Google Cloud project life-admin-516013 (or a new one). OAuth consent screen: External, In production, app name Life Admin, support email, logo, home page https://wearelifeadmin.com, privacy https://wearelifeadmin.com/privacy.html, authorised domain wearelifeadmin.com.
2. Scopes: openid, email, profile, drive.file, calendar.events, calendar.calendarlist.readonly.
3. OAuth client (Web): authorised JavaScript origins and redirect URIs https://wearelifeadmin.com and https://tla.wearelifeadmin.com (with and without the trailing slash for redirects).
4. Put the client id in `docs/config.js` as `LA_CLIENT_ID`. Create a browser API key restricted to the Picker API and those domains as `LA_PICKER_KEY`.
5. Enable the Google Drive, Sheets, Calendar and Picker APIs.
6. A new project would need Google verification again (demo video, scope justifications; see 04).

## E. The morning email sweep

Recreate the scheduled task from 04 word for word. It needs the Gmail and Google Sheets connectors on Darren's Claude account.

## F. The sweep engine (Claude copy)

Publish the LA `index.html` source, without shell.js, as a Claude artifact with the Gmail, Google Calendar, Drive and Sheets connectors declared. Then put its URL in `shell.js` (DARREN and SHARED constants), rebuild and push. Do the same for TLA.

## G. iPhone app

Repo life-admin-iphone holds everything except secrets. Add the three ASC_* secrets (make a new App Store Connect API key, Admin, if the .p8 is lost). Register the bundle id com.wearelifeadmin.app, keep the App Store Connect app record, and run "Send to TestFlight". See 06.

## H. Android app

The life-admin-app `build-android.yml` builds an APK launcher that opens the website. Download it from the workflow run's artifacts.

## I. Darren's data

His tracker sheet lives in his Google Drive and isn't affected by any of the above. The sheet id is in 02.
