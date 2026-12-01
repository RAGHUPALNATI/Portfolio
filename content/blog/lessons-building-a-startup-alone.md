---
title: "7 things I learned building a startup alone"
summary: "No team, no investors, one laptop. The honest lessons — including the bug that only happened after Google Play touched my app."
date: 2026-11-26
category: Life
emoji: "🧠"
color: rose
tags: [startup, lessons, life]
---

Building PillionGo alone taught me more than any course I've taken. Here are the lessons that stuck — no fancy advice, just what actually happened.

## 1. Ship small, ship often

My first version wasn't pretty. But it worked, and people could use it. Every week after that, it got a bit better. If I'd waited for "perfect", it would still be sitting on my laptop.

## 2. Your friends are your first users (and your harshest testers)

Before the Play Store, I sent test builds to friends on WhatsApp. They found bugs I would never have found — because they used the app the "wrong" way. That's the right way, by the way. Real users always do the unexpected.

## 3. The scariest bugs show up after release

My favourite pain: Google sign-in worked perfectly on my phone. Then the app went through Google Play, and sign-in broke with a cryptic error. The reason? Google Play re-signs your app with its own keys — and I had to register *every* signing key fingerprint with Google, including an old one Play was still using. No tutorial mentioned that. Now I always check.

## 4. You are the support team

When something breaks, nobody else is going to answer the message. That changed how I write code — clear error messages, logs I can actually read, and an admin portal so I can fix problems without touching the database at 2 AM.

## 5. Boring stuff matters

Privacy policy page. Account-deletion page. Server security updates. Backups. Nobody claps for these, but without them you can't launch — Google Play literally won't let you.

## 6. Talk to people more than you code

Some of my best features came from one conversation. Some of my "great ideas" nobody wanted. Ask first, build second.

## 7. Take breaks (I'm still learning this one)

Late nights feel productive, but my best fixes always came after sleep. Go for a walk. Eat something that isn't Maggi. The bug will still be there — and you'll fix it faster.

---

If you're building something alone right now: it's hard, but it's so worth it. Keep going. And if you want someone to talk to about it, write to me.
