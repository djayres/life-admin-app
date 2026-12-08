# 04 · Schedules and prompts (word for word)

## Scheduled task: "Life Admin morning email sweep"

- Id: trig_01PWbJyHDRMxwsQY7dya8ahr (created 5 Dec 2026)
- Schedule: `CRON_TZ=Europe/London 37 6 * * *` (every day at 06:37 UK)
- Model: claude-opus-5-5. Approval: automatic. Notifications: none (silent unless it fails twice).
- Connectors it needs: Gmail and Google Sheets (it was created with Drive, Docs, Slides, Sheets, Gmail, Claude Docs, Claude Code Remote and Spotify attached).
- Last checked: ran successfully 8 Dec 2026 06:37.

**To recreate it:** in a Claude chat, ask Claude to "create a scheduled task called Life Admin morning email sweep, every day at 06:37 Europe/London, with this prompt", and paste the prompt below exactly.

### The prompt (exact)

```
Daily automatic email sweep for the user's Life Admin app (wearelifeadmin.com). Do the same job the app's "Sweep my emails now" button does, using the Gmail and Google Sheets connectors, and write the results into his tracker so the app shows them. Work silently: no message to the user unless it fails twice in a row, then one short plain line saying the morning email sweep didn't run and why. Never change anything except the rows described below.

Tracker: Google Sheet "Life Admin Tracker", spreadsheetId 134ii3TiFSpKYCi_Zov2MES6Cy__QtRG61YCRukmEFdM. Tabs: Renewals, Monthly bills, To review, Family, Status, Change log.

1. Skip check: read 'Status'!A1:C20. If the "Emails" row's When (column B, d/m/yyyy hh:mm) is already today (UK), stop: the user swept by hand.

2. Already tracked (so you don't add duplicates): read 'Renewals'!A:C (Item, Who, Provider), 'Monthly bills'!A:B (Bill, Provider), 'To review'!A:L (column B Payee = anything already found, decided or not), 'Family'!A:F (Person, What; ignore rows whose Kind is "profile").

3. Gmail: run search_threads for each of these queries, each with " newer_than:14m -category:promotions" appended, pageSize 20, THREAD_VIEW_SUMMARY; keep each thread once and note date | sender | subject | snippet:
MOT (due OR reminder OR expires)
insurance (renewal OR "renewal date" OR "policy schedule" OR "auto renew")
(energy OR electricity OR gas) (tariff OR "fixed until" OR "end date" OR switch)
(broadband OR mobile OR SIM OR "TV licence") (contract OR bill OR renewal)
("direct debit" OR subscription OR membership) (confirmation OR renewal OR "will renew")
("vehicle tax" OR DVLA OR "council tax" OR water) (bill OR "direct debit" OR renewal)
(HMRC OR "self assessment" OR "payment on account") (tax OR return OR reminder)
(birthday OR anniversary OR "save the date" OR "you're invited" OR party) -category:social
(school OR nativity OR concert OR "parents evening" OR "non-uniform" OR "sports day" OR "school trip" OR "term dates" OR INSET) (date OR invite OR reminder OR letter)
Open a thread with get_thread only when the snippet hints at a concrete date or amount but doesn't give it.

4. Decide what's new, exactly as the app does: find REAL recurring commitments for this UK household (MOT due dates; car/home/pet/travel insurance renewals; energy/broadband/mobile contracts and end dates; subscriptions; memberships; vehicle tax; council tax; water; school fees; HMRC Self Assessment deadlines 31 Jan and 31 Jul if he does Self Assessment). Ignore marketing and comparison-site adverts (comparethemarket, confused.com, moneysupermarket, gocompare, newsletters) unless they state a concrete renewal date for HIS policy. Also find important dates for real people in his life and the kids' school life (birthdays, anniversaries, weddings, parties and party invitations, school plays, nativities, concerts, trips, non-uniform days, parents' evenings, term dates) with a concrete date; ignore brand birthday offers. Merge duplicates, keep the latest date, skip anything already tracked (step 2). Max 20 items.

5. Append each new item as one row to 'To review' (after the last used row, columns A to K): A Found on = today dd/mm/yyyy; B Payee = short name, e.g. "Car insurance: Admiral" or "Ellie's nativity" or "Sam's birthday"; C Amount (£) = number or blank; D How often (e.g. Yearly, Monthly, or blank); E Last seen = date of the email dd/mm/yyyy; F Question = one short plain sentence to him, e.g. "Your Admiral car insurance renews on 03/02/2027 (£412). Track it?" or "School nativity on Thu 10 Dec at 2pm. Add it to your dates?"; G Decision blank; H Decided on blank; I Kind = renewal (yearly/termly due date), bill (monthly) or date (personal or school date); J Due date dd/mm/yyyy or blank; K Provider = company or sender.

6. Status: update the "Emails" row in 'Status' to: A "Emails", B now as d/m/yyyy hh:mm UK with no leading zeros on day and month (e.g. 5/12/2026 6:41), C "Gmail searched (N emails); X new to check" or "Gmail searched (N emails); nothing new". Update the "Next check" row's column B to tomorrow at 06:37 in the style "Sunday 6/12/2026 06:37" (add the row if it's missing).

7. Change log: append one row to 'Change log': today dd/mm/yyyy, "Email sweep", "N emails read; X new to check (automatic morning sweep)".
```

## Darren's other scheduled tasks (not Life Admin; listed so nobody touches them by mistake)

LGEN swing morning check (weekdays 07:30), RNS and news morning check (weekdays 07:06), Market news daytime check (weekdays 12:47 and 16:47), L&G results-day beat/miss verdict (weekdays 07:02), LGEN weekly scorecard (Saturdays 10:13), Plymouth weather refresh (daily 08:55). They belong to his trading projects.

## AI prompts inside the app

The app's AI prompts (email sweep, bank statement reading, Family notes) are written in `index.html` itself. Search for `sample.json(` to find each one. They run only inside the Claude copy (the sweep engine artifact), because the public website has no AI of its own.

## Planned prompt: photo to project (not built yet)

> The user has photographed a document and asked: "<their question, e.g. a kit list for Jennifer's Ten Tors walk>". Read the photo. Return a list title, a short note, the list items (one short line each, grouped if helpful), and any dates, times, costs and contacts found. Return JSON only.

Tested by hand on 8 Dec 2026 with Jennifer's Ten Tors training walk letter (Hele's School CCF, Saturday 12 Dec 2026). It produced a 28-item kit list plus drop-off 06:30 at Hele's back gate, collection 16:45 to 17:45, £5 minibus and the CCF mobile number. Open decision: run this through Claude, or a small AI service of our own (pence per photo, instant).

## Reply sent to Google (OAuth verification), 7 Dec 2026

It confirmed the checklist audit and justified each scope: drive.file for the user's own tracker and folder; calendar.events to add reminder events and read the next four months of events to suggest missed family dates (calendar.events.owned can't read others' invites, and read-only can't create); calendar.calendarlist.readonly for calendar names only. It gave the video link, the privacy policy, and test steps (sign in with any Google account; Settings › Google Calendar switch; Deep admin › Check my calendar now). The draft is in Darren's Gmail, in the thread "[Action Needed] Your Google APIs Verification Request".
