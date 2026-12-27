---
title: Advanced Contribution Topics
description:
  Review pull requests and build experience for a scoped reviewer role.
sidebar_position: 4
---

Reviewing pull requests (PRs) helps projects catch problems and gives you a way
to contribute in an area you already know. Start with a change you can verify,
share what you learned, and use that work as evidence if you later pursue a
reviewer role.

## Choose a pull request to review

1. Start with a project you have used or contributed to. Read its contributing
   guide for review conventions and any requirements for running tests.
2. Look for an open PR that touches a feature or document you know. Read the
   linked issue, the diff, and any existing review comments.
3. Pick one question you can answer. Does a new link open the intended guide? Do
   the new input fields appear when the form first opens? A focused review can
   help even when you only have time to check part of the change.

## Verify the change and share your findings

Use the project's preview or test instructions when available. Record the
preview or commit you checked, the steps you ran, and what happened. Explain how
the result affects the reader or user. If you can verify a small fix, include a
suggested edit. If you could only inspect the diff, say what still needs a test.

For example, a reviewer of a CNCF contributor guide found that two references to
Technical Oversight Committee (TOC) review materials pointed to moved files.
Each reference appeared twice. The reviewer confirmed where the files had moved
and supplied both replacement links so the author could update all four
occurrences. See the
[review comment](https://github.com/cncf/contribute-site/pull/439#issuecomment-7619852410).

When a finding applies to a specific line, leave it there so the author can find
it while reviewing the diff. Use the PR conversation for observations that span
multiple files. Mention which checks passed alongside any problems you found,
and avoid posting feedback that another reviewer has already raised.

## Build toward a reviewer role

Anyone can provide feedback in projects that welcome public reviews. The
project's governance determines whose reviews count toward approval and what
permissions each role carries. For example, the
[Argo Workflows contribution guide](https://github.com/argoproj/argo-workflows/blob/main/docs/CONTRIBUTING.md#reviewing-prs)
welcomes reviews from anyone and describes designated Reviewer and Approver
roles that can be scoped to an area such as the UI or documentation.

If you want to take on a formal reviewer role, start with the project's
contributor ladder or governance guide. Concentrate on an area where you can
review consistently, and keep links to representative contributions and reviews.
Useful evidence might include a review that caught a regression and led to a new
test, or a documentation review that verified a corrected quickstart. When you
are ready, ask a maintainer about the project's nomination and sponsorship
process.

For help opening and following up on your own PRs, see the
[contributor FAQ](faq.md).
