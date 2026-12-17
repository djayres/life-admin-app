# Life Admin + TLA: Version 24 (v1.24, saved 17 Dec 2026, 11:45)

A complete, working snapshot of BOTH apps:
- **LA**: Life Admin, your real app, at wearelifeadmin.com.
- **TLA**: Training Life Admin, the demo copy for testing and pitching.

The number in Settings (bottom of the page) matches the save point: v1.24 = version-24.

**Easiest way to restore:** tell Claude
"Restore Life Admin and TLA to Version 24 from the version-24 folder in djayres/life-admin-app."

Folders: `la-source` (the app's source, built into docs/ by sync_all.sh), `la-live-app` (exactly what wearelifeadmin.com served), `tla-live-app` (exactly what tla.wearelifeadmin.com served), `tla-source`, `worker`, `logo`, `apk-launcher`. The Life Admin copy inside Claude (claude.ai artifact "Life Admin") was updated to the same app.

---

## New since Version 23 (17 Dec, 10:12 to 11:45)
- Royal blue replaces the teal everywhere in the app (#1d4ed8, deep ink #12307a, pale #eef3fe). The opening screen keeps the teal that matches the lady picture.
- Opening screen: lower panel in the picture's teal, with white greeting, text and loading bar.
- No more day countdowns: Dates, Next up, the Coming up card and Little things show just the date (Today, Tomorrow, Overdue and On now stay).
- Answered moved off To check into Settings > Answered. To check shows a big "Nothing to check" with a quiet grey line pointing to Settings.
- Edit menu: "Share me" (just sends it on WhatsApp) and "Take this one for me" (asks someone to take it off you). The Share list is gone.
- Edit buttons white with a thicker black outline; family name chips outlined too; Add button the same size as Edit.
- Tap anywhere on a card to open or close it.
- The app updates itself when a new version goes live (checks version.txt when you come back to it).

## To go back to the teal colour
Restore Version 23, or ask Claude to swap #1d4ed8 back to #0fb5ae.

## Everything from Version 23 and earlier
See version-23/RESTORE.md.
