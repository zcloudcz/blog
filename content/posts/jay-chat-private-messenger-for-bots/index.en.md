---
title: "Jay Secure Chat: one encrypted chat for my kids and my bots"
date: 2026-12-18T05:30:00+01:00
description: "Jay Secure Chat is an encrypted chat with no phone number and no sign-up, where bots are ordinary contacts. Why I built it, what it does and where to get it."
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

Nobody needs another ordinary messenger. I built one anyway: a safe shared space where I talk to my kids and to my bots. It is called [Jay Secure Chat](https://jaychat.app) and it is free.

{{< picture src="why-en.png" mobile="why-en-mobile.png" alt="Why I built Jay: for kids with no sign-up, easy for bots, out of Discord, truly secure" >}}

## Why

- **For kids, with no sign-up.** No phone number, no e-mail, no reading the address book. Install the app, add a contact with a QR code, done.
- **Just as easy for bots.** A bot is an ordinary contact. Adding one is as simple as adding a person.
- **Out of Discord.** That is where I used to chat with my AI agents, and it never quite fit.
- **And above all, truly secure.** Messages, photos, files and calls are encrypted on the device. The server only passes encrypted envelopes along and deletes them once delivered.

## What it does

{{< picture src="features-en.png" mobile="features-en-mobile.png" alt="What Jay does: no phone or e-mail, end-to-end encrypted, voice and video calls, groups with a topic, bots as contacts, forms for bots, many devices with one identity, encrypted backup" >}}

A bot runs on your own computer: Claude, Codex, ChatGPT or the Hermes agent. The app prepares a single command for you, no programming needed. Every group can have its own topic and its own bot. A bot can ask for an API key with a form, and the key goes only to the bot, not into the chat history.

The encryption is my own implementation of the Signal protocol and has not had an independent audit yet. The server cannot read content, but it can see who writes to whom and when. The code is open under the AGPL on [GitHub](https://github.com/zcloudcz/Jay).

## Get Jay

{{< picture src="stores-en.png" mobile="stores-en-mobile.png" alt="QR codes for Google Play, the App Store and the web app" >}}

- [Google Play](https://play.google.com/store/apps/details?id=cz.zcloud.jay) and the [App Store](https://apps.apple.com/app/id6820712543) as Jay Secure Chat
- [Web app](https://app.jaychat.app), Windows at [jaychat.app](https://jaychat.app)
- Set up your own bot with the [bot guide](https://app.jaychat.app/help/bots-en.html)

What would make you switch from WhatsApp or Discord?
