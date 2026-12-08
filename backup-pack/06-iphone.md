# 06 · The iPhone app

## What it is

A separate project (repo **djayres/life-admin-iphone**) so it can't break the website. It's a Capacitor 7 iOS app (`com.wearelifeadmin.app`, display name "Life Admin") that carries its own copy of the website in `www/`, plus iPhone-only extras. Saves: iphone-1.0 (project created), iphone-1.1 (Apple sign-in sheet, phone reminders), iphone-1.2 (Face ID lock, share a PDF in), iphone-1.3 (first build live in TestFlight, 7 Dec 2026).

## How the web copy is made

`bash scripts/copy-web.sh [path to life-admin-app/docs]` copies the built website (leaving out CNAME, version folders, preview and tla), then `scripts/iphone-patch.py` changes it:
- adds `iphone.js` before `shell.js`;
- adds `viewport-fit=cover` and top safe-area padding, so the app sits below the clock and battery;
- hides the "add to home screen" banner;
- makes shell.js sign in through the native `LAAuth` plugin, with redirect https://wearelifeadmin.com/ and state prefixed `la-iphone|`;
- calls `LA_notify` whenever a calendar event is created, which schedules a phone notification.

The patch fails loudly if the website code changes shape, so if `copy-web.sh` errors, update the matching line in `iphone-patch.py`.

## iPhone-only features (iphone/iphone.js + ios/App/App/LAAuthPlugin.swift)

- **Google sign-in** through ASWebAuthenticationSession (callback scheme `lifeadmin`). The website's shell.js forwards the result.
- **Phone notifications** via @capacitor/local-notifications. Timed reminders go off at their time; renewals and dates give 14 days' notice.
- **Face ID lock:** a switch in Settings › Privacy (`la_faceid`). It locks on open and after 2 minutes away, and falls back to the passcode.
- **Share a PDF to Life Admin** from any app (CFBundleDocumentTypes com.adobe.pdf). It goes straight into the statement reader.
- The Swift plugin is registered by `MainViewController` (set as the storyboard's class). The file is added to project.pbxproj by hand.

## Building and TestFlight

- `ios-build.yml` builds on every push to main (a simulator build that checks it compiles).
- `testflight.yml` ("Send to TestFlight") is run by hand (`gh workflow run` or the Actions tab). It runs on `macos-26` (Xcode 26, which Apple requires), archives **unsigned**, then `xcodebuild -exportArchive` with `destination=upload` and automatic signing, using the App Store Connect API key (secrets ASC_KEY_ID, ASC_ISSUER_ID, ASC_KEY_P8). Apple signs it with cloud-managed certificates. The build number is the GitHub run number, and the marketing version is 1.2.
- Why unsigned: automatic signing at archive time needs a registered device, so we sign at export instead.
- After upload, Apple takes 10 to 20 minutes to process. The internal group "Family" gets new builds automatically.
- GitHub's Mac runners are often busy in the evenings, and a job that waits 15 minutes gets cancelled, so just run it again.
- Info.plist has ITSAppUsesNonExemptEncryption = false, NSFaceIDUsageDescription, arm64, and the PDF document type. The minimum iOS version is 15.
- Apple warning email: from April 2027 builds need the iOS 27 SDK / Xcode 27. That's handled once GitHub's runners have it.

## Before going public on the App Store

Choose the real App Store name (replace "Life Admin: Household"). Then: screenshots, description, privacy answers, the EU trader status (Business section in App Store Connect), age rating questions, and App Review (guideline 4.2: it already has native features: sign-in sheet, notifications, Face ID, share sheet). Later, after Google verification, consider native Google Sign-In with an iOS OAuth client, so the sheet doesn't appear every hour.

## Testers

Darren is the internal tester (djayres1@gmail.com). Jo is on Android, so she uses the website. To add an iPhone tester: App Store Connect › the app › TestFlight › Family › Testers + (internal testers must be on the team; otherwise use an External group, which needs Apple's beta review).
