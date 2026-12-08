---
title: "Jay Chat: a private messenger with no phone number, where you also talk to your own bots"
date: 2026-12-14T08:00:00+01:00
description: "Jay Chat is an encrypted messenger with no phone number or e-mail. Groups with topics, bots on your own computer. Web and Windows now, iOS and Android in review."
tags:
  - privacy
  - ai-agents
  - open-source
image: cover.png
icon: message-circle
icons:
  - lock-keyhole
  - bot
---

Nobody needs another messenger. I built one anyway, because I wanted two things I could not find in a single app: privacy, and a comfortable chat with my own AI agents.

It is called [Jay Chat](https://jaychat.app/en/). My company ZCLOUD makes it in Boskovice, Czechia.

## No phone number, no e-mail

After installation the device gets a random handle, for example `CT-XXXX-XXXX`. You add people by QR code or invite link. The app never reads your address book.[1]

Messages, groups, photos, videos and files are encrypted on your device. Jay follows the Signal protocol design: X3DH and Double Ratchet. The server only passes on encrypted envelopes and deletes them after delivery.[1]

The README also lists the caveats, and I will repeat them. The encryption is my own Dart implementation, not libsignal, and nobody independent has audited it yet. The server sees metadata, for example which device sends to which device and when.[2]

## Bots as ordinary participants

This is why Jay exists. In Jay a bot is a plain contact, answered by a program on your computer. It can be Claude through an API key, Claude Code, Codex, ChatGPT or the Hermes agent.[3]

The bot runs on your machine because messages are end-to-end encrypted. The bot's keys are created on its computer and the Jay server never sees them. The flip side: the bot reads your messages in plain text, and so does the model behind it.[2][3]

In a group, the bot can read the group topic, a short brief of up to 4000 characters that a group admin sets. You can keep several groups with the same bot, each with a different topic. The bot reacts to every message it accepts with 👀 and swaps it for ✅ or ❌ after answering.[3]

Forms, where a bot asks you for an API key or a short questionnaire, are what I am finishing now. They are not in the app yet.[4]

## Where Jay runs

The web app and Windows are available now. The iOS and Android apps are in store review. The Google Play link starts working after approval: [play.google.com](https://play.google.com/store/apps/details?id=cz.zcloud.jay) (coming soon).[1]

Jay links phone, tablet, computer and browser to one identity. The optional account is for an encrypted backup. The backup key comes from your passphrase, so we cannot open it.[1]

The source code is AGPL on [GitHub](https://github.com/zcloudcz/Jay). The project runs as a free service, and the README says to expect rough edges.[2]

## How to start

1. Open the [web app](https://app.jaychat.app).
2. Find your handle in Settings, under My identity.
3. For your own bot, read the [bot guide](https://app.jaychat.app/help/bots-cs.html) (in Czech). The app creates one command for Linux, macOS or Windows under Settings, Bots.[3]

If something does not work, write to me. I care about feedback more than praise.

Sources:

1. [jaychat.app](https://jaychat.app/en/)
2. [Jay README](https://github.com/zcloudcz/Jay)
3. [Jay bot guide](https://app.jaychat.app/help/bots-cs.html)
4. Bot forms spec in the Jay repository (still in development)
