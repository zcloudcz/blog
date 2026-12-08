---
title: "Two agents, a reviewer and a shared memory. How I work today"
date: 2027-01-01T05:30:00+01:00
description: "What my development with AI agents looks like: who does what, how they hand work over, what they share and where I make the call. All in one picture."
tags:
  - ai-agents
  - workflow
  - devops
image: cover.png
icon: workflow
icons:
  - bot
  - git-branch
palette: navy
---

I have no colleagues, I have agents. For that to work, it has to be clear who does what and where I make the decisions. This is what it looks like today.

{{< picture src="workflow-en.png" mobile="workflow-en-mobile.png" alt="Diagram: I brief and approve, the agents Hermes Dev, Hermes Ops and Codex work on a shared foundation of Brain, GitHub, demo.zcloud.cz, Vaultwarden and Syncthing" >}}

## Me

I brief, decide and approve. I write in Discord, where every topic has its own channel, in [Jay](https://jay.zcloud.cz), or I just say it out loud to my assistant Jarvis.

## The agents

- **Hermes Dev** runs on its own laptop. It develops, opens pull requests and acts as my personal assistant. At night it triages dependency updates and prepares briefs for the morning, but it never merges anything on its own.
- **Hermes Ops** runs on a VPS. It takes care of servers, databases, deployment and the security audit. It is the only one touching the production database; Dev files a task for it.
- **Codex** is the second pair of eyes. It designs UI and reviews every code change. The reviewer is always a different model than the author.

## The shared foundation

The agents share one memory: **Brain**, notes in git. They can read everything, write only by appending to a log, and the entries get cleaned up once a day. Code goes through **GitHub** (branch, PR, CI), proposals for approval to **demo.zcloud.cz**, secrets come from **Vaultwarden** and files travel over **Syncthing**.

## The process

Request, analysis, brief, development with tests first, review by another model, verification, my approval, and only then production. No brief, no development, and nothing goes to production until I say so.

What helped me most was not a smarter model, but clear boundaries: who may do what, and where I have the final word.
