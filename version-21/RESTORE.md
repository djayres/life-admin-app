# Life Admin + TLA: Version 21 (v1.21, saved 14 Dec 2026, 12:30)

A complete, working snapshot of BOTH apps:
- **LA**: Life Admin, your real app, at wearelifeadmin.com (teal "LA" icon).
- **TLA**: Training Life Admin, the demo copy for testing and pitching (green "TLA" icon).

Earlier snapshots are in `version-1/` to `version-21/`. The number in Settings (bottom of the page) matches the save point: v1.21 = version-21.

**Easiest way to restore:** tell Claude
"Restore Life Admin and TLA to Version 21 from the version-21 folder in djayres/life-admin-app."

The iPhone app is a separate project (djayres/life-admin-iphone) with its own saves (iPhone 1.0 to 1.3). It copies its app from this one, and hasn't had any of the changes below yet.

---

## New since Version 20
- Settings shows Life Admin 1.21.
- **Tab order**: Costs and Docs moved after Family.
- **Share list** is no longer its own tab. It is the first tab inside Family, in mint green, ahead of each person. Lists gained "Ask someone to do it all" and "Save to Family".
- **New Search tab** (where Share list used to be). Say it (microphone) or type it, e.g. "look in my emails for Jennifer's Duke of Edinburgh". It searches everything saved in Life Admin; for email it opens Gmail with the search filled in (inside Claude it searches Gmail directly); for WhatsApp it explains how to search and copies the words. A "Bring something in" box takes a pasted message and asks "Where would you like this to go?" with Next up, Family (a person's notes) or A project (a Share list), one marked Suggested with a one-line reason.
- **WhatsApp share message** from the Share button now reads: "Love this app. Life Admin, use it to run all of my life admin. Stays on top of my diary, bills, all of the family stuff. Have a look."
- **New day one (TLA only for now, switched on by window.LA_NEWONB in tla/patch.py; off on the live app)**: Let's get started > Google Allow > tracker made automatically > "Which AI do you use?" (Claude free, ChatGPT Plus or Pro, Grok paid, I don't use one > Get Claude, it's free) > connect steps (connect Gmail in the AI, add the Life Admin connector) > "Let's find your first things" opens the AI with "Sweep my emails into Life Admin" ready > I'm back > "I found N things". Remembers where the person got to if they leave to download Claude. Preview on TLA with ?newday. The connector itself is not built yet (yellow "just for show" note on TLA).
- Notes: Jennifer's Ten Tors kit list saved in Family.

## Decisions recorded in TODO.md (14 Dec)
Launch free; fix search and onboarding first; no Life Admin-paid AI (people use their own AI, or download free Claude); Gmail connector works on free Claude, so our connector never reads Gmail itself; banks stay PDF by default, Plaid/Open Banking optional later.

## Everything from Version 20 and earlier
See version-20/RESTORE.md.
