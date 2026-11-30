# Life Admin: Version 2 (iPhone) plan

Agreed 30 Nov 2026. Version 1 is Google and Android, to prove the app works using the Gmail link we already have. Version 2 is iPhone-first, since most of Darren's target users are on iPhone.

## Ground rules
- Build for iPhone first from here on, and make it a proper App Store app, not a home-screen web page.
- Keep the privacy promise: no bank login, and people's data stays theirs.

## What goes in Version 2
1. **Native App Store app**
   - Wrap the existing Life Admin build as a native iPhone app, with Apple-specific code where needed.
   - Needs an Apple Developer account (about £79 a year), which Darren pays himself, and App Store review.
2. **Siri AI integration** (added 30 Nov 2026)
   - Apple's new Siri AI is open to all developers from iOS 27.3, through App Intents and Spotlight.
   - Examples of what people could say:
     - "When's my car insurance due?"
     - "Add my gym membership to Life Admin"
     - "What renewals are coming up?"
     - "Mark the MOT as booked"
   - Siri AI understands the user's emails, including iCloud Mail, so it could pass renewals and statements to Life Admin. That gets round the problem that iCloud Mail can't be read directly.
   - It only works for App Store apps, not web apps.
3. **Statements on iPhone**
   - Share to Life Admin from banking apps. Web apps can't appear in the iPhone Share list, but App Store apps can.
   - Option: a personal Life Admin email address (for example name.k7f3@in.lifeadmin.app) for forwarding statements and renewal letters from any email app.
     - PDFs are encrypted on arrival, so only the user's phone can open them.
     - They're deleted after reading, or after 7 days.
     - Needs a domain (about £10–20 a year) and the Cloudflare service.
4. **Apple sign-in and iCloud storage** as an option alongside Google, for iPhone users without a Google account.
5. **Notifications and Face ID**, which App Store apps get.

## Before starting
- Decide on the domain name.
- Apple Developer account.
- Privacy policy updated for anything that touches our servers.
