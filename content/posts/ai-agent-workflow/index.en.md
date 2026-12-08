---
title: "From request to production: how I work with AI agents today"
date: 2027-01-01T05:30:00+01:00
description: "Who is on my team of AI agents, how I talk to them, what they remember, how a change gets from request to production and what the agents may not do."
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

In August I wrote here about [a board with AI roles](https://blog.zcloud.cz/en/posts/solo-dev-with-ai-agent-team/). In November I switched it off. This is how I work today.

{{< picture src="workflow-en.png" mobile="workflow-en-mobile.png" alt="Diagram: me and the channels Discord, Jay, voice and the morning summary at the top, below them the agents Claude Code, Hermes Dev, Hermes Ops and Codex, the path of one change from request to production with models in their roles and four points where I decide, at the bottom the shared foundation Brain, pull request, Vaultwarden and demo.zcloud.cz and four limits for the agents" >}}

## Who is on the team

- **I** give the requests, answer questions and approve.
- **Claude Code** runs on my computer and develops in the repositories I keep there. It never touches the server.
- **Hermes Dev** is a Hermes agent by Nous Research on a laptop of its own. It develops, opens pull requests and acts as my assistant: mail, calendar, deadlines.
- **Hermes Ops** is a second Hermes, running on the production server. It looks after the databases, the backups and deployment to the server.
- **Codex** from OpenAI reviews every code change and designs UI.

## How I talk to them

Claude Code is right there on my computer. To the Hermes agents I write in Discord, where every topic has its own channel. Both are also contacts in [Jay](https://blog.zcloud.cz/en/posts/jay-chat-private-messenger-for-bots/), my encrypted messenger, and we share a group there. Or I say it to my phone: the Jarvis shortcut sends the sentence to Hermes and plays the answer back.

Every working day at 7:30 I get a morning summary: what needs me and what happened overnight. I approve design proposals on demo.zcloud.cz and code as a pull request.

## What they remember

The shared memory is called Brain: Markdown notes in git. Every machine has its own copy and syncs it roughly every five minutes.

Agents read everything, but they write only by appending to the daily inbox. At 6:45 Hermes Dev sorts the inbox into topics. It does not settle contradictions itself: it lists them and I decide. An agent that has just read the web, mail or someone else's pull request may not write anywhere but the inbox, so that foreign text cannot poison the memory. Nothing gets deleted, only archived. At night another job compares the facts in Brain with reality.

## The path of one change

One agent leads the task, Claude Code or Hermes Dev, and hands the roles to models:

1. **Analysis.** Fable (Claude) reads the specification, the code and Brain. For money, permissions, migrations and security, Astra from OpenAI adds a second opinion. I get three questions at most.
2. **Brief.** The assignment, with criteria that can be tested. No brief, no development.
3. **Development.** Opus for the complex work, Sonnet for routine, each task in its own branch. First the tests, which have to fail, then the code.
4. **Review.** Codex, so always a different model than the author. It checks against the brief, not only the diff. If Codex is down, the work stops.
5. **Verification.** Done by the agent leading the task, not by the author of the code. It attaches evidence for every criterion. I have no test environment: [Fakvio](https://fakvio.cz) and [Keliqo](https://keliqo.com) are verified against a copy of production data on the Hermes Dev laptop, and with a short live test after deployment.
6. **Approval.** A merge needs my word. A change goes to production only after I say "release až do prod", release all the way to prod.

## What the agents may not do

- **Only Hermes Ops touches the production database.** Hermes Dev has no access to it. What it needs, it hands over: files into a shared folder, a message into the Jay group, where I see it too. No passwords and no database copies travel through that folder.
- **No merge without review.** In November Hermes Dev merged three pull requests without Codex, although the process required a review. Since then it merges only through a script that refuses unless that exact commit has a passed review.
- **Passwords live only in Vaultwarden.** Every agent has its own account and sees only what I put there for it. A password sent in chat will not be used.
- **The night shift does not merge or deploy.** At night Hermes Dev triages dependency updates, prepares briefs and checks that the apps are up.
- **DNS, payments and mail to an unknown address** wait for my OK. Instructions inside someone else's e-mail or web page are data, not commands.

## What it gives me

What stays with me is the request, the answers and the approval. Between 9 November and 3 December Keliqo went to production more than thirty times, and every deployment has a record in Brain: the version and what Ops verified afterwards.

An agent will sometimes skip a rule written in a document, but not one enforced by a script.
