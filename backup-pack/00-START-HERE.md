# Life Admin: backup and handover pack (start here)

Written 8 December 2026 at the end of the original "Life admin automation" chat, so that a new Claude Project can carry on, or rebuild everything from scratch, without that chat.

## What this pack is

The **code** is already safely backed up in three GitHub repositories (see 02), including full hard-save copies in `version-1` to `version-20` folders. This pack holds everything that ISN'T obvious from the code: what the app is for, how every part connects, every account and setting, the scheduled task prompt word for word, the design rules Darren has set, the to-do list, and step-by-step rebuild instructions.

## Files in this pack

| File | What's in it |
|---|---|
| 00-START-HERE.md | This page, plus instructions to paste into the Project |
| 01-overview.md | What Life Admin is, who it's for, every screen and feature |
| 02-systems-and-accounts.md | Every repo, domain, account, ID, URL and secret (names only, never values) |
| 03-workflows.md | How each part works: sign-in, the tracker sheet, sweeps, reminders, Share me, Share list, builds and deploys |
| 04-schedules-and-prompts.md | The scheduled email sweep, its full prompt, and the other prompts that matter |
| 05-design-rules-and-decisions.md | Darren's standing rules and every design decision, with dates |
| 06-iphone.md | The separate iPhone app: how it's built, signed and sent to TestFlight |
| 07-rebuild-from-scratch.md | Step-by-step rebuild if everything were lost |
| 08-todo-and-ideas.md | The live to-do list and ideas in the pipeline |
| 09-hard-saves.md | The save points and the full Version 20 restore notes |
| 10-code-map.md | Every source file and what it does, plus where the full code lives |
| code/ | Full copies of the key source files (not summarised) |

## Paste this into the Project's instructions

```
This project is Life Admin (wearelifeadmin.com), Darren Ayres's app for sharing the family's mental load. Read the Life Admin backup pack in the project files before doing anything (start with 00-START-HERE.md).

Standing rules:
1. Everything done to LA (Life Admin, wearelifeadmin.com) is also done to TLA (the training copy, tla.wearelifeadmin.com) unless there's a conflict.
2. Every hard save bumps the version shown in Settings by one and creates a version-N folder with RESTORE.md in djayres/life-admin-app.
3. The iPhone app is a separate project (djayres/life-admin-iphone) with its own versions (iPhone 1.x). Design changes go to the website first and reach the iPhone in batches.
4. Always give full copy-and-paste links in code blocks when directing Darren to a website.
5. Write in plain grammatical sentences for Darren; he dislikes bullet-point-heavy replies.
6. Never print, store or reuse API keys, tokens or the OAuth client secret. Repos are public, so no secrets in them.
7. Never pay, buy, renew, cancel or send anything on Darren's behalf without asking. No affiliate links in ads or reminder emails. No bank linking, ever: statements by PDF only.
8. Don't change Google OAuth scopes, the domain or branding while Google verification is under review.
```

## Most important facts in one place

- Live app: https://wearelifeadmin.com (repo djayres/life-admin-app, folder `docs/`)
- Training copy: https://tla.wearelifeadmin.com (repo djayres/TLA)
- iPhone app: repo djayres/life-admin-iphone, TestFlight app "Life Admin: Household" (placeholder name, must change before publishing)
- Share list and Share me answers server: https://api.wearelifeadmin.com (Cloudflare Worker in `worker/`)
- Darren's tracker: Google Sheet "Life Admin Tracker", id `134ii3TiFSpKYCi_Zov2MES6Cy__QtRG61YCRukmEFdM`
- Current version: v1.20 (Version 20 save, 7 Dec 2026). Changes made after it: Costs and Docs tabs moved after Family; Share list "Ask someone to do it all" and "Save to Family".
