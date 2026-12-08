# 05 · Standing rules and design decisions

## Standing rules (always apply)

1. **LA and TLA move together.** Every change to Life Admin is also made to TLA unless there's a conflict (TLA has demo emails and a demo statement, and no real sweep).
2. **Hard saves bump the version.** Each hard save adds one to the Settings version number and creates `version-N/` with RESTORE.md (version-20 = v1.20).
3. **Only one Life Admin.** The real app is wearelifeadmin.com, and all work happens there. The hidden Claude copy is only the engine behind the AI features. Keep it and never think about it.
4. **The iPhone version is separate.** It lives in its own repo with its own versions. Design changes happen on the website first and reach the iPhone in batches, because GitHub's Mac builders are often busy.
5. **Copy-and-paste links.** When sending Darren to a website, always give the full link in a code block.
6. **Plain sentences.** Darren dislikes bullet-point-heavy, "AI-feeling" writing. Use short, grammatical sentences.
7. **Lady GIFs.** When Darren posts a GIF of the Life Admin lady, add it straight into the rotating banner without asking (crop to 512×227, play once, rest on a clean end frame) unless there's a problem.
8. **Permissions.** He prefers "always allow" over "allow once".
9. **Safety.** Never print or store API keys, tokens or the OAuth client secret. Never pay, buy, renew, cancel or reply on his behalf. No bank linking, ever. No affiliate links in ads or reminder emails.

## Design language (current)

- Clean and slick, like runway.com: white background, black writing, Inter, thin type for the second half of headlines ("Less admin. **More life.**" style).
- **All communication buttons** (Share me, WhatsApp, email, voice note, Share) are bright teal **#0fb5ae**.
- **Green** (#1f9a5b) means on, done or accepted: switches, the Done button, the busy state of "Check my calendar now".
- **Happy dates** (birthdays, anniversaries) are blush pink until shared and accepted, then green. The 30-day strip uses pink dots.
- **Coming up card:** keep the exact layout. The background is her skin tone #ecd6cb with deep brown writing #4a2c28 and a rosewood Compare deals button #7a4a43. History: black, then mink (7 Dec), then blush #fbe6ee ("too stark"), then a warmer blush, then skin tone (7 Dec 20:45).
- **The lady:** the public-domain "woman overwhelmed by a busy mind" picture is the main logo and loading screen. There are 34 animated banners in the Light admin rotation, and the newest is the lipstick smiley.
- Settings uses the same green switches throughout (Google Calendar was changed from a tick to a switch on 7 Dec).
- The app icon is a teal LA tile, and the TLA icon is green.
- The sign-in screen is orange, which Darren is happy with.

## Decisions log (dated)

- **Nov 2026:** started as Darren's life admin handover, tracking MOT, insurance, bills and contract end dates. Notifications by WhatsApp and Google Calendar.
- **Nov:** built as a standalone web app with its own Google sign-in (full screen, no Claude bar), not inside Claude.
- **Nov:** free public app, funded by Compare deals affiliate fees. Option to sell to a comparison site, and get in front of one fast.
- **Nov:** TLA training clone, a completely separate home-screen app with its own badge.
- **Nov:** iPhone-first design ambitions, but version 1 is built on Google (Gmail, Drive, Calendar). The iPhone app gets Siri later.
- **30 Nov:** reminders go through each user's own Google Calendar, 14 days before. Next up reminders are on by default.
- **30 Nov:** stores planned: Apple App Store, Google Play, Microsoft Store.
- **1 Dec:** bought wearelifeadmin.com, with hello@ forwarding to Gmail.
- **2 Dec:** the mission (see 01). A copy statement is enough, never bank access.
- **3 Dec:** the runway.com-style restyle. The Light admin and Deep admin layers. Teal comms buttons, pink happy dates. The hook moved to sharing the mental load.
- **4 Dec:** only one version of the app (no Claude-hosted copies to work in). Ads lead with family and school.
- **5 Dec:** automatic daily email sweep at 06:37 (no evening sweep). Calendar checked daily too, with finds going to To check.
- **7 Dec:** Share me auto-accept (yes-links) built. Calendar permission asked at first sign-in, with a green switch. "Check my calendar now" moved to the front page and turns green while it works. A 60-second away timer. The Coming up card in her skin tone. The iPhone app went into TestFlight. "Delete all my data" stays as typing DELETE.
- **7 Dec:** Costs and Docs tabs moved after Family.
- **8 Dec:** Share list gets "Ask someone to do it all" and "Save to Family". Next up for discussion: photo to project (kit lists) and affiliate link sign-ups.
- **Name ideas floated:** "Mothership", "withmewithoutme". The App Store name must replace "Life Admin: Household" before publishing.

## Advertising notes

- Instagram is the main channel. No founder-to-camera video: animated or AI video instead (the sofa family in comic chaos who download Life Admin and calm down; "Life admin never felt this good").
- Ads open on Light admin and then go into Deep admin.
- Track which ads bring people who actually use the Compare buttons.
- Demo ad video `ad2.mp4` is in the app ("Our ad" tab).
