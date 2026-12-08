# 03 · How each part works

## 1. Sign-in (website)

`shell.js` pretends to be Claude's `window.claude` so the same app code runs on the open web. "Sign in with Google" uses Google's token (implicit) flow. The redirect goes back to the page, and the token is kept in localStorage (`la_tok`, `la_exp`) for about an hour, then renewed silently. The first sign-in asks for every scope, including Calendar (since 7 Dec). If the user unticks Calendar, the Settings switch shows off. The Calendar switch off-state is stored as `la_cal_off` and sticks.

**iPhone app sign-in:** Google refuses sign-in inside app web views, so the iPhone app opens Google in Apple's secure sign-in sheet (ASWebAuthenticationSession, Swift plugin `LAAuth`). The OAuth `state` starts with `la-iphone|`. Google returns to https://wearelifeadmin.com/, and a few lines at the top of shell.js spot that state and forward the hash to `lifeadmin://auth#…`, which the sheet hands back to the app. This needs no new OAuth client. Later, after Google verification, the plan is to switch to native Google Sign-In with an iOS client.

## 2. The tracker sheet

The app creates "Life Admin Tracker" in the user's Drive (drive.file scope). If they already have one, they pick it with the Google Picker. Tabs and headers:

| Tab | Columns |
|---|---|
| Renewals | Item, Who, Provider, Policy / reference, Due / renewal date, Days left, Last price (£), How it's paid, Status, Notes, Source, Renewal quote (£), Documents, Account link, Calendar, Shared |
| Monthly bills | Bill, Provider, Reference, Day of month, Latest amount (£), Contract end / type, Notes |
| To review | Found on, Payee, Amount (£), How often, Last seen, Question, Decision, Decided on, Kind, Due date, Provider, Shared |
| Change log | Date, Change, Detail |
| Status | Check, When, Detail (rows such as "Emails", "Calendar", "Next check") |
| Family | Person, What, Date, End date, Repeats, Kind, Notes, Reminder, Calendar, Shared (Kind: Profile, Event, Birthday, Anniversary, Holiday, Term, School, Reminder) |
| Presents | For, Present, Occasion, Price (£), Status, Where from, Added, Notes |
| Notes | Person, Title, Body, Updated, Shared |
| Share lists | List, Title, Key, Added, Role, (F) Ask |

**The "Shared" cells** hold Share me state as `status|who|email|askedAt|acceptedAt|doneAt|askId`, with status `off` (waiting), `acc`, `no` or `done`.

**Dates** are written as text like "12 Dec 2026". The app also reads plain-number Google dates (e.g. 46368) since 7 Dec.

## 3. Email sweep

**Automatic:** the scheduled Claude task at 06:37 UK every day (full prompt in 04). It searches Gmail for the last 14 months, skips anything already tracked, adds new finds to To review, and updates Status and Change log. It skips the day if the user already swept by hand. It only covers Darren's tracker for now, not other users.

**Manual:** on the website, the Sweep button now just says emails are checked automatically each morning and shows when. Inside the Claude copy, the button runs the same searches with Claude.

## 4. Calendar check (in the app)

Runs once a day when the app opens (`calSweepDue`), or from the **Check my calendar now** button on the front page sweep card. While it checks, the button turns green and pulses, then shows "✓ All checked" or "✓ Found N to check". It reads the user's calendars, skipping holiday, week-number and weather calendars, for the next 120 days. It skips Life Admin's own events and anything already tracked, and puts new family dates into To check for a yes or no.

## 5. Bank statements

The user drops a PDF on the home card, or shares one to the iPhone app, or emails it to themselves. pdf.js reads the text, and the AI step (via the Claude copy) finds recurring payments and adds them to To check. There's no bank linking, ever.

## 6. Reminders

The app adds events to the user's own Google Calendar: renewals 14 days before, plus dates and family items if switched on, so Google emails them. **Voice "Remind me":** the app parses phrases like "book the MOT on 3 March at 9" (en-GB speech), saves a Family row with Kind "Reminder" and Notes "At HH:MM", and creates a timed calendar event "⏰ …" with popup and email at 0 minutes. The iPhone app also schedules a phone notification for each calendar event the app creates.

## 7. Share me (hand one item to someone)

The edit menu on any card offers Share me. Pick the person, add a note, then send by WhatsApp or email. The app first creates an "ask" on the Worker (`POST https://api.wearelifeadmin.com/asks` with title, detail, from and to), and the message includes "Tap here to say yes 👇 https://api.wearelifeadmin.com/y/<id>". That page offers Yes / Not this time, then I've done it. The app checks answers when it opens, every 60 seconds and on return. The card turns green ("Jo's got it"), pink ("Jo can't this time", with "Ask someone else") or ticked ("Jo sorted it").

## 8. Share list

`lists.js` (`window.LAL`) talks to the Worker's ListDO. Create a list (title, items), invite by WhatsApp or copy the link (`https://wearelifeadmin.com/l.html#<id>`). The guest page `l.html` asks for a name, then lets them add, comment, tick, and say "I'll take it" or "Ask". The owner holds a delete key. Lists are recorded in the tracker's "Share lists" tab, with Role Mine or Joined. Lists can also be started from any card ("Send to Share list"), or typed and spoken in.

**New 8 Dec:** **Ask someone to do it all** sends one WhatsApp with the list link and a yes-link. Its state is kept in Share lists column F, and the badge shows waiting, got it, can't or sorted. **Save to Family** picks a person and an optional date. It adds a note to their Family page with an "Open the list" button, and with a date also adds a Family event so it shows in Dates.

## 9. Family pages

A page per person, with notes added by typing or the mic. Inside Claude the AI fills a heading like "Term dates" from what it knows. Family events with dates feed Dates, the 30-day strip and reminders.

## 10. Build and deploy (website + TLA)

The source lives in the working folder `lifeapp/` (backed up in each `version-N/la-source`). `sync_all.sh` runs `build_standalone.py`, which makes `docs/` for LA (adds shell.js, config, cache-busting, the install banner and the splash). It then runs TLA's `patch.py`, `make_tla_builder.py` and `build_tla.py`, which turn the LA source into TLA with demo emails and the demo statement. Committing and pushing each repo makes GitHub Pages publish in about a minute. GitHub had queue problems on 7 Dec evening: if a "pages build and deployment" run fails with startup_failure, push again or re-run it.

## 11. Hard save

Bump `VERSION` in `lifeapp/index.html` (e.g. 1.20 → 1.21), rebuild, then create `version-21/` in life-admin-app with `la-source/` (the lifeapp folder), `la-live-app/` (docs), `tla-source/`, `tla-live-app/` (the TLA repo), `worker/`, `logo/` and `apk-launcher/`, plus a RESTORE.md listing what's new. Commit and push both repos.

## 12. Worker deploy

Edit `worker/src/index.js` in life-admin-app and push. The GitHub Action deploys with the `CLOUDFLARE_API_TOKEN` secret. The sandbox can't reach api.cloudflare.com directly.

## 13. iPhone build

See 06.

## 14. Session timing in the app

Away for 60 seconds or more brings you back to the Light admin home. Away for 2 minutes or more reloads fresh. The welcome-screen replay also waits 60 seconds.
