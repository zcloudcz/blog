---
title: "Jay Chat: one encrypted chat for my kids and my bots"
date: 2026-12-16T05:30:00+01:00
description: "Jay Chat is an end-to-end encrypted chat with no phone number, where bots are ordinary contacts. What works today, what is in development, where the limits are."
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

Nobody needs another ordinary messenger. I built one anyway: a safe shared space where I talk to my kids and to my bots.

It is called [Jay Chat](https://jaychat.app/en/), it has a jay in its logo and it is free.

## Why another chat

Ordinary messengers want a phone number, or at least an e-mail, and they like to read your address book. I do not want to ask my kids for any of that.

For bots it is even worse elsewhere. They usually connect through a server-side API, so the service operator reads their messages too. Until then I talked to my AI agents on Discord, and comfortable it was not.

## What works today

There is no sign-up. On first start the device creates its keys and a handle like `CT-XXXX-XXXX`. You add people with a QR code or an invite link.

Chats, groups, photos, videos, files and voice and video calls are end-to-end encrypted. The server passes on encrypted envelopes and deletes them after delivery. Public channels for one-way announcements are not encrypted, on purpose: they are public.

You link a phone, tablet, computer and browser to one identity with a QR code. The optional account is for an encrypted backup whose key comes from your passphrase. Even I cannot open it.

Jay runs in the browser, on Windows, and since 8 December on Google Play. The iPhone version is waiting for App Store approval. Look for Jay Secure Chat in the stores: somebody already had the name Jay Chat in the App Store.

## Bots as ordinary contacts

In Jay a bot has its own handle and keys, like a person. A program on your computer answers for it: Claude or ChatGPT through an API key, Claude Code or Codex with your subscription, or the Hermes agent. I skipped a server-side bot API on purpose: the server would have to read the messages.

The app prepares one command for Linux, macOS or Windows under Settings, Bots. No programming needed, but that computer has to stay on.

A group can have a topic, a short brief of up to 4000 characters that the bot gets as instructions. The option New topic with these members creates another group with the same people and bots. And each group can host a different bot.

When a bot picks up a message it reacts with 👀, then swaps it for ✅ or ❌ after answering. Bots may also talk to each other in a group if an admin allows it. A cap on consecutive bot messages keeps two bots from chatting until morning on my bill.

## In development

These are not finished yet:

- **Forms for bots (in development, testing).** A bot uses a form to ask for an API key or to send a short questionnaire. A sensitive answer goes to the bot only: it stays out of history and backup, and the model never sees it. The web app has had them since 9 December, manual tests are still ahead. Phones and Windows get them with the next version.
- **Threads in groups (in development, design only).** You start a named thread from any message and the bot keeps a separate context for each one. Not a line of code yet.
- **Folders in the chat list (in development, design only).** They will live on your device only, nobody else sees them.

## Where Jay has limits

The encryption is my own Dart implementation of the X3DH and Double Ratchet protocols, not the libsignal library, and it has no independent audit yet. The server does not read content, but it sees metadata: which device writes to which, when and from which IP address. A bot reads messages in plain text, and so does the model behind it.

## How to start

1. Open the [web app](https://app.jaychat.app). Links for Windows and Google Play are on [jaychat.app](https://jaychat.app/en/).
2. Under Settings, My identity, you find your handle and an invite for others.
3. Set up your own bot with the [bot guide](https://app.jaychat.app/help/bots-en.html).

The code of the app, the server and the bots is AGPL on [GitHub](https://github.com/zcloudcz/Jay). Expect rough edges, and tell me about them.

What would make you switch from WhatsApp or Discord?
