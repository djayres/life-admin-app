# Life Admin + TLA: Version 22 (v1.22, saved 16 Dec 2026, 16:30)

A complete, working snapshot of BOTH apps:
- **LA**: Life Admin, your real app, at wearelifeadmin.com (teal "LA" icon).
- **TLA**: Training Life Admin, the demo copy for testing and pitching (green "TLA" icon).

Earlier snapshots are in `version-1/` to `version-22/`. The number in Settings (bottom of the page) matches the save point: v1.22 = version-22.

**Easiest way to restore:** tell Claude
"Restore Life Admin and TLA to Version 22 from the version-22 folder in djayres/life-admin-app."

Folders: `la-source` (the app's source, built into docs/ by sync_all.sh), `la-live-app` (exactly what wearelifeadmin.com served), `tla-live-app` (exactly what tla.wearelifeadmin.com served), `tla-source` (patch.py and the TLA builder), `worker` (the api.wearelifeadmin.com connector), `logo`, `apk-launcher`.

The iPhone app is a separate project (djayres/life-admin-iphone) with its own saves (iPhone 1.0 to 1.3) and hasn't had these changes yet.

---

## New since Version 21

**Gmail, read on the device**
- One-tap day one on the live app for testers: Let's get started > Allow Google > Having a look > I found N. Emails are read in the browser on the device (rules finder, plus Chrome's built-in AI where available). Nothing is sent to our servers.
- Settings has a Gmail on/off switch (testers only for now). Privacy page has a Gmail (read only) row.
- Google verification for gmail.readonly SUBMITTED 15 Dec (demo video https://youtu.be/oPOxpFalKYw). Reviewer route: https://wearelifeadmin.com/?gmailtest. Google may ask for a CASA security assessment.

**To check**
- Comparison, cashback, quote and money-tips senders (Comparethemarket, Confused, MoneySuperMarket, GoCompare, Uswitch, MoneySavingExpert, TopCashback, Quidco, ClearScore, ClickMechanic and others) are blocked by name in the app and in the 6:37am automatic check, and can never be added. No word-guessing.
- Newsletters, articles, vague titles and anything with no date and no price are tidied away (hidden, marked "Tidied" in the Sheet, never deleted).
- Duplicate check: same date and mostly the same words counts as the same thing, across To check, renewals, bills and Family.
- Cards say "Due ... · Tap to see more"; opened, they show the email it came from and an "Open the email" button.
- "Show me" at the end of day one lands on To check (Deep admin).
- Renewal prices: "Fetch latest price" and the email check read prices on the device and offer them in To check (from the other chat, merged).

**Look and feel**
- Selected tab, Light/Deep switch, selected day, family name and on/off switches: bright teal. To check is grey unless you're on it, with a teal count bubble.
- One soft pink (#f6d5d4): Coming up card, Share button, "Shared with ... waiting" labels, Check my emails/calendar buttons.
- Coming up card: dark chocolate writing (#2e1d1b), short title (e.g. "Pet insurance") with the detail smaller underneath, tighter card; Compare deals is dark chocolate with pink letters; round teal arrows under the cards.
- Edit buttons: one orange pill (#ffb066, the top-bar orange) everywhere, no pencil, same size.
- Heart in the Share pink, outlined. Settings, Docs and paperclip tweaks from the other chat.
- Renewal progress line removed for good.

**Family and Dates**
- Family: names on the first row (selected in teal), then a smaller row with Share list and Search. Search is no longer a top tab.
- Dates: past dates drop off (today stays; holidays under way say "On now · until ..."). Search still finds old ones. Copies of the same event show once (Fletewood = Adeline, Hele's = Jennifer).

**Data clean-up on 16 Dec (Darren's Sheet)**
- Six junk items added by taps during the 15 Dec recording were removed from Monthly bills and marked Tidied in To review.

## Decisions (see TODO.md)
Outlook/Hotmail next after Gmail approval, then a "Not on Gmail?" screen; EE teal and powder blue parked; keep to one chat for app changes (two chats were building at once on 16 Dec and were merged).

## Everything from Version 21 and earlier
See version-21/RESTORE.md.
