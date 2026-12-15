---
title: "From request to production: how I work with AI agents today"
date: 2026-12-16T05:30:00+01:00
description: "Who is on my team of AI agents, why roles are just skills, how a change gets from request to production and what the agents may not do."
tags:
  - ai-agents
  - workflow
  - devops
image: cover-en.png
icon: workflow
icons:
  - bot
  - git-branch
palette: navy
---

In August I wrote here that I work alone with [a team of AI agents](https://blog.zcloud.cz/en/posts/solo-dev-with-ai-agent-team/). People come and go, and so do bots 🙂 It turns out I don't really need a whole team of agents. Splitting the work well is enough.


## Who is on the team

### Me
I give the requests and approve. Nothing more, nothing less.

### Hermes Dev
Runs on its own laptop. It is [Hermes Agent by Nous Research](https://hermesagent.com/), a harness, with Claude as the model and Codex as the fallback. It does research and development, opens pull requests, pretty much everything.

### Jarvis
Also Hermes Dev, just in the role of my personal assistant: mail, calendar, deadlines. Every workday at 7:30 it sends me a summary of what needs me and what happened overnight.

### Hermes Ops
The second Hermes, running on the production server. It looks after servers, databases, backups and deployments.

### Claude Code
Runs on my laptop. I use it for things I want to do myself, more personally. It never touches the server.

## Agents are just skills

Analyst, developer and reviewer are not separate agents. They are skills, procedures an agent loads depending on what it is doing. The work then goes to models:

- **Fable and Astra** do analysis and code review.
- **Sol, Opus and Sonnet** do the heavy lifting.
- **Codex** from OpenAI checks every code change and designs the UI. Why UI? Because Claude is about as good at graphics as I am. Hopeless.

The next step is always done by a different model than the previous one.

## The path of one change

1. **Analysis.** Spec, code and Brain. At most three questions come to me.
2. **Brief.** A request with testable criteria. No brief, no development.
3. **Development.** Every task in its own branch. First tests that must fail, then code.
4. **Review.** Against the brief, not just the diff.
5. **Approval.** Merging is my call. A change goes to production only after I say "release all the way to prod".

## Verification, nights and long runs

- **Verification.** Code review is not enough. Bigger changes are tested on a copy of production data and the agent clicks through the result in a browser itself.
- **Night shift.** At night the agents go through library updates, run the tests on them and prepare briefs. They never merge or deploy, I get it all in the morning overview.
- **Long runs.** When an agent's context fills up, it writes itself a handoff and carries on in a fresh window. With a clear head, but not from scratch.

## Shared memory

A Second Brain in git. Every machine has its own copy and turns it into vectors locally, so agents search by meaning, not just by words.

- **Reading:** everyone may read everything.
- **Writing:** only to the end of the daily inbox.
- **Once a day** new knowledge gets consolidated. Conflicts are decided by me, not by an agent.
- **A mistake becomes a rule.** When an agent gets something wrong, I do not just fix it in the chat. The fix goes into its skill, so next time it gets it right.

## What the agents may not do

- **The production database** is touched only by Hermes Ops.
- **No merge without review.** Merging goes only through a script that refuses without a passed review.
- **Credentials:** each has its own and sees only what I give it.
- **DNS and mail to an unknown address** wait for my OK.

## How we talk

Through Discord, where every topic has its own channel, or through Jay Secure Chat. More on that next time.

A rule in a document gets skipped by an agent now and then, a rule in a script does not.
