---
title: "What it actually takes to put an app on the Play Store"
summary: "Signing keys, closed testing with 12 testers for 14 days, a delete-account page — the parts of publishing PillionGo nobody told me about."
date: 2026-11-28
category: Startup
emoji: "🚀"
color: emerald
tags: [android, flutter, play-store]
---

When I started building **PillionGo**, I thought "publishing" meant clicking an upload button. Writing the Flutter app was the part I expected to be hard. Getting it onto Google Play turned out to be a project of its own.

Here's what the release actually involved, in the order I hit it.

## 1. A release build is not a debug build

`flutter run` gives you a debug APK signed with a throwaway key. Google Play wants an **Android App Bundle (AAB)** signed with *your* upload key.

```bash
keytool -genkey -v -keystore upload-keystore.jks \
  -keyalg RSA -keysize 2048 -validity 10000 -alias upload
flutter build appbundle --release
```

The keystore and its passwords go in a `key.properties` file that **never** gets committed. Lose that key and updating your own app becomes painful — back it up somewhere safe.

## 2. Google sign-in breaks in release

Sign-in worked perfectly in debug, then failed the moment I installed the release build. The reason: Google sign-in checks the **SHA-1 fingerprint** of the key that signed the app. Debug, upload and Play's own app-signing key all have *different* fingerprints, and every one of them needs to be registered.

Lesson: when something works in debug but not in release, check signing first.

## 3. Closed testing: 12 testers, 14 days

New personal developer accounts can't go straight to production. Google requires a **closed test with at least 12 testers who stay opted in for 14 days**. That meant convincing friends to install an unfinished app — and keep it installed for two weeks.

It turned out to be useful, though: real people on real phones found bugs I never would have.

## 4. The store listing is its own checklist

- App icon, feature graphic and phone screenshots
- A privacy policy URL
- The Data Safety form (what you collect and why)
- A content rating questionnaire
- And because users can create accounts: a **public page where they can request account deletion**. I added a `/delete-account` page to the PillionGo website for that.

## What I'd tell myself before starting

> Start the Play Console setup the same week you start coding — not the week you finish.

The waiting periods (account verification, the 14-day test, reviews) are the slow part, and they run in parallel with development if you start early.

If you're about to publish your first app and you're stuck on any of these steps, feel free to reach out — I've been through all of them.
