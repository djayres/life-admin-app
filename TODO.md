# Life Admin: to-do list

## NUMBER 1 (16 Dec): read ALL the person's calendars, not just Google
Darren: "Top of our list of things to do is to build in calendars, other calendars."
Why: his "Citadel dinner w Mike" (Sat 19 Dec) was saved only in Samsung Calendar, so Life Admin never saw it. The website can only read Google Calendar (browsers can't see phone calendars).
Plan: in the Android app (Capacitor, djayres/life-admin-app build-android.yml) ask "Allow Life Admin to see your calendars?" and read every calendar on the phone on the device (Android CalendarContract: Samsung local, Google, Outlook/Exchange, anything synced). Same on the iPhone app with EventKit (adds iCloud). Results go to To check exactly like the Google sweep, with the duplicate check. Nothing leaves the device. Website keeps Google Calendar; later add Outlook calendar alongside Outlook mail.

## TOP PRIORITY (15 Dec): make Share the load far more prominent
Darren: Share the load needs to be much more prominent. Rebuild it as a headline feature, not a side option, and remove the current weak version. Where it shows today: onboarding slide 4 ("It doesn't all have to be you"), the Share me button on cards, and the Share list page (lsHome). To decide: which of these goes, and where the new version lives (own tab, home screen, first-run).
Darren 15 Dec: the onboarding slide is fine. The problem is what happens on the page itself (the Share list page and Share me). Talk it through Wed 16 Dec at 9am before building.

## PRIORITY 2 (15 Dec): colours feel off
Darren wants a brighter teal and yellow: "think EE mobile" (bold, bright, confident). Today the app's main colours are a teal (#0fb5ae), a dark green (#0f3d24), mint (#7fd1ae) and pinks (#ff4d8d, #ec4899), with no yellow at all. Talk through on 16 Dec alongside Share the load: show a few palette options side by side before changing anything.

## DECISION 14 Dec (later): one-tap day one, emails read on the device
The connector route (pick your AI, paste an address) was too clunky. New plan: Life Admin reads Gmail itself, on the person's device, with one Google Allow at sign-in (Gmail added to Calendar and Drive). Finds come from the device's own built-in AI where there is one (Chrome's Gemini Nano via window.LanguageModel now; Apple's on-device model in the iPhone app later) or from rules (rulesFind in index.html). Nothing is sent to us or any AI company. Day one: Let's get started > Allow Google > Having a look > I found N. Built on TLA (LA_ONETAP). The AI-choice screens and the connector (api.wearelifeadmin.com/mcp, live) stay as an optional extra for later, e.g. in Settings. Still to do for the live app: add gmail.readonly to sign-in and apply for Google restricted-scope verification (on-device only, aiming to avoid the paid security assessment), and the Gmail reading code in shell.js.

## DECISION 14 Dec (afternoon): onboarding and AI
Flow: "Let's get started" > Allow Google > "Which AI do you use?" (Claude, ChatGPT Plus, Grok; Gemini later when it reaches the UK; Copilot can't take connectors) > one more Allow (the Life Admin connector) > straight into the first sweep ("I found 9 things"). NO Life Admin-paid AI fallback: Darren will not pay for customers' sweeps. Anyone without a suitable AI is recommended to download free Claude and is onboarded from there. Build order: onboarding screens, then the connector (small server on api.wearelifeadmin.com, sign in with Google). Settled 14 Dec: Anthropic's Gmail connector page (https://claude.com/docs/connectors/google/gmail) says Gmail works on every Claude plan, Free included. So the person's own Claude reads their Gmail and our connector only files what it finds. No Gmail permission for us, no extra Google verification. Free Claude has no scheduled tasks, so free users sweep by asking Claude; automatic daily sweeps need a paid Claude plan.

## DECISIONS 14 Dec (Darren's chat with a friend who tried the app)
Launch free, get people onboarded first, and work out a premium tier later. Two things to fix before the App Store: (1) Search: finding things and bringing them in (first version built 14 Dec), and (2) onboarding, which must be ground down to as few taps as possible. No list of 50 jobs on day one: give at most about 12 of the most important things on day one and a few more on day two, and automate as much as possible up front (connect, sweep, show "I found X" before asking for anything). Banks: keep "we never put our fingers in your bank, drop in your PDF statement" as the default, with a short how-to per bank. Darren will look at Plaid (and Open Banking for banks like Monzo) as an optional "connect your bank" for the banks that allow it. WhatsApp: no way in for reading chats; it can only send, so people share or paste messages in. AI: the dream is still a template app that plugs into whatever AI the person already uses (Claude, Copilot, Gemini, Grok) through a connector, without pushing people to download Claude. Data protection: check what is actually in place (privacy policy, DPIA, children's data, since school and children's events are stored) versus what was only done for Google's review, and fill the gaps. Marketing: social media (TikTok, YouTube, WhatsApp), keeping the current illustrated look.

## STATUS UPDATE (9 Dec, from the Life Admin project chat)
Google OAuth verification APPROVED 8 Dec 18:56 (project life-admin-516013). Any new scope or consent-screen change needs fresh verification. iPhone build 1.2 (8) is live in TestFlight, not yet submitted for App Store review. The submission pack is drafted. Still needed: the final app name, a fresh Gmail for Apple's reviewer (2-Step off), and access to App Store Connect. Decision: go with Option B, a Life Admin connector (MCP) so each user's own AI does the reading; Claude first (the only one ready in the UK). Option A (our own AI via the Claude API, about 3 to 4p per user a month on Haiku) stays as a fallback. Costing: https://claude.ai/artifact/1Uu65vx2Ghz9wFMSBVXLDZ Research: https://claude.ai/artifact/3Zmu63Di1fyfLvJ6aQz4aq

## NEXT CHAT (Darren, 8 Dec): talk plugins (the Life Admin connector)
Talk only, no building until agreed. The plan agreed on 28 and 29 Nov: a Life Admin connector (plug-in) people add to the AI they already use (Claude, ChatGPT, maybe Copilot and Gemini; check each one's current rules first), so their own AI reads their emails with their own permission and puts finds into Life Admin. Includes a "Sweep with your AI" button. Found 8 Dec: for anyone but Darren the email sweep and statement reading don't work (they rely on Darren's own Claude), and the app wrongly tells them "emails checked automatically". Also discuss reading bank statements on the phone without AI.

## NEXT TO TALK ABOUT (Darren, 7 Dec): affiliate link sign-ups
Talk through signing up for affiliate links (comparison sites such as MoneySuperMarket, Compare the Market, uSwitch, via their affiliate networks) for the "Compare deals" buttons: which schemes to join, what each needs, how the links go into the app, and the rules (no affiliate links in ads or reminder emails).

## NEXT TO TALK ABOUT (Darren, 8 Dec): photo to project with a kit list
Take a photo of a letter or kit list (first example: Jennifer's DofE kit list, Darren to send the pictures) and drop it into Life Admin. The app asks "What do you want from this?" (for example "a kit list for Jennifer's expedition"), reads the photo, and turns it into a project: a ticked checklist of the kit, plus any dates it spots (expedition dates, deadlines) going into Dates and Family. Probably built on Share list, so the list can be shared with Jennifer or Jo to tick off together.

## FIRST JOB (Darren, 5 Dec): review the email check and how it opens
Darren doesn't think the email check is working properly. Review the whole email sweep end to end: how it opens and starts, what it reads, what it finds, and what lands in To check. Fix whatever is wrong, in LA and TLA.
- 5 Dec, part 1 done: tapping "Sweep my emails now" on wearelifeadmin.com opened the whole app in Claude, which then just sat there, so the sweep never ran and the date stayed on Friday. The Claude copy now starts the sweep by itself as soon as it opens (unless today's is already done), jumps to To check, and the app shows the new date when you come back. Same in TLA.
- 5 Dec, part 2 done: automatic sweep built as a scheduled Claude task "Life Admin morning email sweep", every day at 06:37 UK. Same searches as the app plus a school-events search (nativity, concerts, trips, parents' evening); new finds go to To review, Status "Emails" and "Next check" update, Change log gets a line. Skips if he already swept by hand that day. Darren's tracker only for now (not other users).
- Was still to do: the brief Claude chat screen before the app is Claude's own way of opening an app link and can't be removed from our side. The proper fix is a sweep that runs by itself (e.g. a scheduled Claude task each morning writing into the tracker), so nobody has to open anything. Discuss with Darren.

## DONE 7 Dec (v1.18): Share me auto-accept
Share me messages (WhatsApp and email) now carry "Tap here to say yes" https://api.wearelifeadmin.com/y/<id>. The page offers Yes / Not this time, then I've done it. The app checks answers on open, every minute while open, and when you come back to it: card turns green ("Jo's got it"), pink ("Jo can't this time", with Ask someone else), or ticked ("Jo sorted it"). Worker: AskDO in worker/src/index.js. Older shares without a link still use the manual "said yes".

## (was) NEXT JOB (Darren, 3 Dec): Share me auto-accept on WhatsApp
Goal: Jo says yes and the card turns green on its own, no "said yes" tap.
Plan:
1. Share me message (WhatsApp and email) gets a short link: "Tap here to say yes: wearelifeadmin.com/y/k7x2" (short, so it isn't ugly).
2. A tiny Cloudflare Worker on wearelifeadmin.com/y/* shows a clean Yes / Not this time page (logo, teal) and records the answer (Cloudflare KV): who, item id, yes/no, time. No account needed for Jo.
3. The app checks for answers when it opens (and every minute while open) and flips the card to mint green "Jo's got it · time", or back with "Jo can't this time".
4. Same link later lets Jo tap "Done" so it gets the tick.
Needs from Darren: a Cloudflare API token (Workers + KV edit) for the wearelifeadmin.com account. Privacy page: add a line about the answer being stored briefly.
Tested 3 Dec: WhatsApp send works (message arrived in Jo's chat, formatted), and the voice note arrived as an audio file.


Updated 1 Dec 2026. Backup point: `version-9/` (v1.9, last apricot look). Every hard save bumps the Settings version number by one (v1.10 next).

## First job, Tue 1 Dec
- ~~"5 steps and you're away" walkthrough~~ built 1 Dec (card on Next up + tab tour); tweak after Darren tries it. Now 3 steps (sign in, statement, To check) + welcome lines + "shown around?" yes/no
- Later: walkthrough step 4, turn on reminders (left out to keep onboarding short)

## To discuss (1 Dec)
- Share me v1 live (2 Dec): sends an email from you; you tap "said yes" to turn it green. NEXT: discuss automatic connect (Calendar invite accept → green on its own). Claude-hosted copies of LA/TLA not yet updated with Share me / Family tab.
- Storm & mink restyle (1 Dec) tried and rolled back: Darren felt it knocked the fun out. Keep the warmth; any future polish should be lighter-touch.
- **New layout (parked 1 Dec)**: "Life, sorted." headline, next-7-days strip, big Coming up card (Done + Hand it over), Money / Family / To check tiles, bottom tab bar Today · Money · ＋ · Family · You. Dress in storm & mink, not the bright mock-up colours.
- **Share me (was Hand it over)** (1 Dec idea): link one partner; offer a single card or family date; they accept (card turns mint green, shows who and when); they mark it done (you see that too). Nobody sees anything you haven't offered. Likely built on a Google Calendar invite + a small shared "Handovers" sheet, so no server.
- DONE 7 Dec (v1.19): voice reminders: "Remind me" button on Light admin and a mic on Dates. Say it, check it, save; it goes in Dates (Kind Reminder) and, with Calendar on, Google alerts you on the day at that time.
- (was) **Voice reminders (important):** hold down a mic button anywhere in the app and say e.g. "remind me to book an MOT for my wife's car"; it becomes a reminder/to-do (who, what, when), filed in the right place. Build in TLA too.
- New tabs for the Life Admin automation project: a Family tab, a Clubs tab, and a Holidays tab (or call it Travel)

## Noted 1 Dec (to fix later)
- CHECKED 7 Dec: a fresh TLA install now shows the welcome slides.
- (was) Fresh TLA install on tla.wearelifeadmin.com skipped onboarding and opened straight on Next up (it found the existing TLA Demo Tracker in Drive). A new install should show the welcome slides and the 3 steps.
- DONE 1 Dec: sign-in now asks only for drive.file ("only the files you use with this app"); Sheets scope dropped; TLA demo emails built in. "Find my tracker in Google Drive" (Google Picker) shows once Darren adds a Picker API key (config.js LA_PICKER_KEY). Darren to update Google Cloud > Data access to list drive.file (remove drive + spreadsheets) before submitting verification.

## Pick up here (1 Dec, evening)
- Google verification: domain verified, Branding set, Data access = openid/email/profile + drive.file (non-sensitive) + calendar.events (sensitive), Picker API key added, Calendar API enabled.
- NEXT: retake the demo video (first take missed: privacy click, ticking the Drive box, adding a document, Calendar permission via Settings > Turn on email reminders, event on 20 Jan 2027). Then upload Unlisted to YouTube, Claude drafts the per-permission justifications, submit for verification.
- Darren's MOT was marked Done in the test take: now due 26 Nov 2027 (correct).

## Next up (in order)
1. ~~**Privacy policy and "Keep your AI private" page.**~~ Live 1 Dec at djayres.github.io/life-admin-app/privacy.html (also TLA/privacy.html), linked from the sign-in screen and Settings. Darren to read it. Contact is now hello@wearelifeadmin.com. Domain wearelifeadmin.com bought 1 Dec on Cloudflare (Email Routing: hello@ forwards to Darren's Gmail). Moved 1 Dec: LA at https://wearelifeadmin.com, TLA at https://tla.wearelifeadmin.com (GitHub Pages CNAME, Cloudflare DNS only). Google sign-in origins added; Search Console domain verified (TXT record, keep it); Branding home page + privacy link + authorised domain set. Not yet submitted for verification: narrow to drive.file first.
2. **Google sign-in verification, with narrower permissions.** Removes the "unverified app" warning. Include both Calendar permissions (`calendar.events` and `calendar.calendarlist.readonly`, for the weekly calendar check).
3. **Microsoft Store (Windows).** Free individual developer account (ID and selfie check). Package the existing app with PWABuilder ("Package For Stores"). Our first live store launch.
4. **Google Play (Android).** One-off $25 developer fee. Same PWABuilder route (Android package).
5. **App Store (iPhone): version 2.** $99 a year. Proper iPhone app (see `PLAN-v2-iPhone.md`): Siri, phone notifications for reminders, iCloud Mail.
6. **Clickbait:** attention-grabbing hooks for Life Admin ads and posts (no affiliate links in ads).

Store listings for each: screenshots, short description, icon.

## Ideas parked (3 Dec)
- **One Life Admin only (4 Dec):** the Claude-hosted copies of LA were deleted. The real app is wearelifeadmin.com; update and save as we go. (TLA still has a Claude copy.)
- **Design rule:** all comms buttons (Share me, WhatsApp, email, voice note, Share the app) are bright teal #0fb5ae; WhatsApp keeps its logo. Everything else stays black, white and grey. Score ring stays bright green. Happy dates (birthdays, anniversaries, weddings, parties) are blush pink until shared and accepted, then green.
- **Hook is shifting to "sharing the family's mental load"**, not just life admin. New main logo (overwhelmed woman, public-domain picture from publicdomainpictures.net) is in as the app tile, splash and icons. Darren may want the full-size original from that site for sharper icons.
- DONE 7 Dec (v1.19): welcome slides restyled (6 slides, white, thin type, lady pictures, mental-load and Share message).
- (was) **Review the 5 welcome slides**: they still have Foxy, the sunny face etc. Restyle to the new look and the mental-load message. Darren's dotted-print pictures are ready to use: panel1/2/3.webp (tall: cream, pink, grey) in the app folder. Slide 1 and the loading screen already use the teal print (hero.webp).
- **Light admin banner**: dotted-print strip (banner1/2/3.webp: cream, pink, grey) that changes each time you come back, plus a greeting ("Afternoon, Darren. How's your afternoon going?"). Next: rotate little sayings, ideas, mementos and pictures in that banner.

## Waiting on Darren
- **Weekly calendar check (added 3 Dec):** (1) In Google Cloud > Google Auth Platform > Data access, add the scope `calendar.calendarlist.readonly` (sensitive, read-only) next to `calendar.events`, before we submit verification. (2) In the app, Settings > "Check all my calendars" once, so the check includes the Family calendar, not just the main one. Show this in the retaken demo video too.
- **Turn on Google Calendar for email reminders:** enable the Google Calendar API in Cloud project `life-admin-516013`, and add the `calendar.events` scope under Google Auth Platform > Data access. Then test it on Mum's birthday.
- **Cloudflare:** account made 1 Dec (owns wearelifeadmin.com). Still need an API token for the AI relay and click tracking.
- **ICO registration:** Darren pays the fee; Claude prepares the answers.

## Then
- **Click tracking and ad attribution:** which ads bring people who actually tap Compare (needs Cloudflare).
- **Number-plate lookup:** type a reg and MOT and tax dates fill themselves in.
- **GOAT campaign and tagline tests**, led by "Mental load, gone."
- **Vignettes** once the artwork arrives (Pom walk-on cameo, header art).

## Loose ends
- Test reading emailed statements in Claude (Sweep, then Always allow).
- DONE 7 Dec: TLA demo emails now include a nativity, a party invite and parents' evening; the demo sweep finds up to 5 dates.
- Re-record the ads in the new look.
- DONE 7 Dec: install banner says "Already installed? Open Life Admin from your home screen instead."

## Business notes
- Referral fees are mostly paid per completed sale, not per click. Rough rates seen: MoneySuperMarket car £4.20 and home £3.50; Compare the Market car £25 per policy; GoCompare about £3 per click-out.
- A direct deal with one comparison site is worth far more than open affiliate links. See `marketing/AD-RULES.md`: no affiliate links in ads or reminder emails.

## Share list (5 Dec, v1.17)
- New Deep admin tab "Share list" (after Dates, before Family). Start a list, type or talk items in (commas, new lines or "next" split them), invite by WhatsApp, anyone with the link adds, comments, ticks off, or taps "I'll take it". Per item "Ask someone" sends a WhatsApp ask with the link. Edit menu on any item has "Send to Share list" (new list from it, or add to an existing one).
- Guest page: wearelifeadmin.com/l.html#<id> (no sign-in; asks their first name once).
- Lists live in a Cloudflare Worker + Durable Object: worker/ in this repo, deployed by .github/workflows/deploy-worker.yml to api.wearelifeadmin.com. Owner's list ids and delete keys are in the tracker tab "Share lists".
- NEEDS: repository secret CLOUDFLARE_API_TOKEN (Darren creates it in Cloudflare, "Edit Cloudflare Workers" template, account + wearelifeadmin.com zone; pastes it into GitHub > Settings > Secrets and variables > Actions). Then re-run "Deploy share-list server". The same Worker can then also do Share me auto-accept.

## Google verification (7 Dec 2026)
- SUBMITTED 7 Dec 11:44. Branding verified (name, teal LA logo, homepage, privacy). App published to Production. Data access (calendar.events, the only sensitive scope; calendarlist.readonly counted non-sensitive) under review. Demo video: https://youtu.be/w_jRjJA6vCA (unlisted). Justification text saved in the console.
- Waiting on Google: watch djayres1@gmail.com for questions from Google's review team and reply quickly. Don't change scopes, domain or branding while it's under review.
- Next: restyle the sign-in screen (still the old orange look) to the white design.

## 15 Dec 2026: Gmail verification submitted
- gmail.readonly submitted to Google for review (video https://youtu.be/oPOxpFalKYw). Branding already verified. Data access now "under review". Google may ask for a CASA security assessment; we asked for it to be waived as all Gmail reading is on the device. Darren decides if it costs money.
- Reviewer route: https://wearelifeadmin.com/?gmailtest turns on the Gmail option for any account.
- NEXT after Gmail: Outlook/Hotmail (Microsoft Graph Mail.Read, on the device, same pattern). Then a "Not on Gmail? Here's how to start" screen in day one. iCloud via the iPhone app later.

## 16 Dec 2026: done today (all live on LA and TLA)
- To check: comparison / cashback / quote / money-tips senders blocked by name (app + 6:37am automatic check); never addable. No word-guessing (real insurers use "quote" too).
- Duplicate check (same date + mostly same words) for To check, Family, Dates; school names map to the child (Fletewood = Adeline, Hele's = Jennifer). Copies hidden, not deleted.
- 6 junk items removed from Monthly bills (added by taps during 15 Dec recording).
- To check cards: Tap to see more, shows the email it came from + Open the email.
- Colours: selected tab / Light-Deep / selected day teal; one soft pink #f6d5d4 (Coming up card, Share, shared labels); Edit = orange pill #ffb066 everywhere, no pencil; heart red.
- Family: names row + sub row (Share list, Search); Search off the top row.
- Coming up card: short title, details smaller, tighter; round arrows under it (not on the 30-day strip).
- Renewal progress line removed for good. Dates: past dates drop off; ongoing holidays say "On now · until ...".
- Gmail restricted-scope verification SUBMITTED 15 Dec (reviewer link https://wearelifeadmin.com/?gmailtest). May need CASA; Darren decides on cost.

## Still on the list
- Outlook/Hotmail on the device (after Gmail approval), then "Not on Gmail?" screen; iCloud via iPhone app.
- Colour: EE teal (#019BA5) and powder blue options parked ("hold tight on the teal").
- Two chats were editing the app at once on 16 Dec: merged. Pick one chat for app changes, or pull + merge docs/ before every build.
- Live rollout after Google approves Gmail; iPhone TestFlight batch; DPIA / Children's Code; Plaid research; next hard save (Version 22) when asked.
- Phone calendars (16 Dec): the website can only see Google Calendar. The Android app (and iPhone app via EventKit) should ask for calendar permission and read ALL calendars on the phone on the device (Samsung Calendar local, Google, Outlook, iCloud). Found because Darren's "Citadel dinner w Mike" was saved only to Samsung Calendar.
