# 01 · Life Admin overview

## What it is

Life Admin is a free app that carries a family's "mental load": renewals, bills, birthdays, school letters, family dates and the jobs nobody remembers until it's too late. It started as Darren's own life admin handover in November 2026 and became a public app at **wearelifeadmin.com**.

**Mission (Darren, 2 Dec 2026):** bring life back to one central point; use AI with a light touch (minimal Google permissions, never handing everything to big AI); never let AI near people's banks (a copy statement is enough); reduce the mental load; keep users safe and informed; keep it fun; always be completely honest with users.

**The hook:** sharing the family's mental load, not "life admin" as such. Ads lead with family and school moments (nativities, party invites, concerts), not MOT and insurance.

**Strapline:** "Less admin. More life."

**Business idea:** free to use, funded by affiliate fees when people renew or switch through the Compare deals buttons (MoneySuperMarket, Compare the Market and so on). Option to sell to a comparison site. Affiliate links never go in ads or reminder emails (MoneySuperMarket's terms ban promoting via Meta and email).

## Who uses it now

Darren (Android phone, iPhone via TestFlight, Windows laptop). His wife Jo (Android, uses the website). Shared with his brother Paul and his friend Guy (both iPhone). Each person has their own private Life Admin; nobody sees anyone else's.

## Where the data lives

Each user's data lives in **their own Google Drive**, in a Google Sheet called "Life Admin Tracker" and a "Life Admin Documents" folder that the app creates. The app talks straight from the phone to Google. There is no Life Admin database holding people's data. The only server is the small Cloudflare Worker for Share list and "Tap here to say yes" answers.

## The two layers

**Light admin** (the calm home screen, default): the lady banner (34 rotating animated banners), "Less admin. More life.", a greeting, "Your next 30 days" day strip with pink dots for dates, a "Nothing today. Next: …" line, the **Coming up** card (swipe through, e.g. "1 of 9"), a "Remind me" voice box and a few tiles.

**Deep admin** (the full app). Tabs in order (since 7 Dec 2026): **Next up · To check · Dates · Share list · Family · Costs · Docs · Settings · Our ad**.

## Features

**Coming up card.** Title, "Renews in N days · Provider", "Last time: £x", Compare deals, Done, Share me (teal) and Details, with swipe dots underneath. Background is a soft warm nude taken from the lady's skin on the loading picture (#ecd6cb) with deep brown writing (#4a2c28) and a rosewood Compare deals button (#7a4a43). Overdue cards stay red and the "Nothing due" card stays light grey. Darren doesn't want this layout changed.

**Next up.** Renewals and bills with due dates, red/green status, Compare deals, Done, Share me.

**To check.** Things the sweeps found (emails, calendar, bank statements) waiting for Darren's yes or no.

**Dates.** Birthdays, anniversaries and school dates. Happy dates show blush pink until shared and accepted, then green.

**Share list.** Shared lists such as birthdays, Christmas presents and kit lists. Invite people by WhatsApp; they can add items, comment and say "I'll take it" with no account. New (8 Dec): "Ask someone to do it all" and "Save to Family".

**Family.** A page per person with notes (term dates, presents and so on), filled in by typing or speaking.

**Costs.** Monthly bills and running costs.

**Docs.** Documents saved to the Life Admin Documents folder in Drive.

**Settings.** Account, notification switches (Next up, Dates and Family reminders, email 14 days before), the Google Calendar switch, About us, Spread the word, Delete all my data (type DELETE), and the version number (currently 1.20).

**Our ad.** The Instagram-style advert video and a Share Life Admin button.

**Sweeps.** A daily automatic email sweep at 06:37 UK (a scheduled Claude task), a daily Google Calendar check (in the app, plus a "Check my calendar now" button on the front page), and bank statement reading from a dropped-in or emailed PDF.

**Reminders.** Events go into the user's own Google Calendar 14 days before, so Google emails them. Voice "Remind me" reminders become timed calendar events. The iPhone app also sets phone notifications.

**Share me.** Hand one card to someone over WhatsApp or email with a "Tap here to say yes" link. The card turns green when they accept, pink if they say no, and ticked when it's done.

**Welcome slides.** Six slides: Running a home is a lot / Let us carry the mental load / Never miss a birthday / It doesn't all have to be you / Never overpay on a renewal / Less admin. More life.

**TLA (Training Life Admin).** An identical demo copy at tla.wearelifeadmin.com. It uses fake emails and a fake bank statement, and is used for testing, pitching and recording ads. It resets via "delete everything".
