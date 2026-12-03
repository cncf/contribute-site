---
title: 'Keeping GitHub Copilot Sustainable for CNCF Maintainers'
date: 2026-11-30
authors: [idvoretskyi, krook]
tags: [maintainers, services, projects]
---

Starting December 1, 2026, every CNCF maintainer using GitHub Copilot through
the CNCF program will have a monthly AI credit budget of $500, with higher
budgets available on request.

<!-- truncate -->

Since December 2025, GitHub has provided
[GitHub Copilot Enterprise](./2025-12-16-github-copilot-enterprise-for-maintainers.md)
to CNCF project maintainers at no cost. A few hundred maintainers have joined so
far, and they are using it for real work: reviewing pull requests, triaging
issues, modernizing codebases, and building new tooling for their projects. We
are grateful to GitHub for this support, and we want it to last.

Usage has grown much faster than either of us expected. Agentic workflows,
parallel agents, and frontier models can consume in a day what used to take a
month. A small number of accounts now drive most of the total consumption, while
the typical maintainer uses only a small fraction. When we looked at the
heaviest accounts, most of that usage was not deliberate: agents left running,
or stuck in a loop, with nobody noticing until the numbers came in. To keep the
program healthy as more maintainers join, CNCF and GitHub have agreed on a
simple set of guardrails.

## What is changing

Most maintainers will not notice a difference. In both October and November,
about 4 in 5 active users stayed under $500 of monthly usage, and the median
user was well below that. The budget is a ceiling, not a target: it stops a
runaway session at a known limit instead of letting it run unnoticed for days.

|            | Monthly AI credit budget                   | Who it applies to                                                  |
| ---------- | ------------------------------------------ | ------------------------------------------------------------------ |
| Default    | $500 per user (50,000 AI credits)          | Every maintainer in the program, automatically                     |
| Exception  | Up to $1,500 per user (150,000 AI credits) | Maintainers with a documented need, approved by CNCF, time-limited |
| Above that | Case by case                               | Reviewed jointly by CNCF and GitHub                                |

A few details:

- Budgets are per user, per calendar month, and reset on the first day of each
  month.
- When you reach your budget, Copilot AI credit usage pauses until the next
  month. Your seat, your settings, and your access to the rest of GitHub Copilot
  Enterprise are not affected.
- The program remains free for maintainers, and it remains opt-in through the
  CNCF Service Desk.

## If you need more

Some maintainers are doing work that needs a larger budget: large-scale
refactoring, language ports, or agent-driven automation for a whole project.
That work is welcome, and there is a path for it.

1. Open a request with the [CNCF Service Desk](https://servicedesk.cncf.io)
   (under the Program Management category).
2. Let us know which project you maintain, what you are building, and where the
   work happens in the open (repository, issue, or pull request links).
3. CNCF staff review the request and, if approved, raise your budget to up to
   $1,500 per month.

Every exception expires after 90 days by default and can be renewed with a brief
update on the work. Requests above $1,500 per month are reviewed together with
GitHub.

:::note

**One seat, one person.** Your Copilot seat is for your own work on your
project. Sharing it, pooling several seats behind one service, or routing other
people's requests through it goes against
[GitHub's Acceptable Use Policies](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies)
and puts the program at risk for everyone.

:::

## Getting more out of your budget

A budget goes much further with a few habits. One CNCF team member cut their own
spend by about a third while using Copilot more than before.

- **Let Copilot choose the model.**
  [Copilot Fusion](https://docs.github.com/en/copilot/concepts/models/copilot-fusion)
  and auto mode route each step to a suitable model: a stronger one for
  planning, a cheaper one for routine edits. Start there and override only when
  you need to.
- **Match the model to the task.** Frontier models are for hard reasoning.
  Formatting, boilerplate, and simple lookups do not need them.
- **Watch for runaway sessions.** Most of the largest bills we saw came from
  agents left running or stuck in a loop. Ten agents running overnight cost ten
  times as much as one. Scope each run, set a time limit, and stop those that go
  off track.
- **Check your own usage.** Look at the Usage section of the
  [Copilot Features](https://github.com/settings/copilot/features) setting
  panel. GitHub shows usage in AI credits, while budgets are set in dollars: 1
  AI credit = $0.01, so divide credits by 100 to get dollars. For example,
  12,000 credits is $120. See
  [GitHub's billing docs](https://docs.github.com/en/copilot/concepts/billing/usage-based-billing-for-organizations-and-enterprises).
- **Keep context small.** Short, focused sessions cost less and usually produce
  better results than one very long one.

## Not using these resources yet?

If you maintain a CNCF project and have not requested access, now is a good
time. Many of us do our best hacking over the holidays.

- **GitHub Copilot Enterprise:** request a seat through the
  [CNCF Service Desk](https://servicedesk.cncf.io).
- **Claude from Anthropic:** CNCF maintainers can request a
  [Claude access code](./2026-11-11-free-claude-ultra-for-cncf-maintainers.md)
  through the [CNCF Service Desk](https://servicedesk.cncf.io). If your work
  regularly needs more than your Copilot budget, especially long-running or
  frontier-model work, this is a good complement.

Thank you to GitHub for the continued support of the cloud native community, and
to every maintainer putting these tools to good use.
