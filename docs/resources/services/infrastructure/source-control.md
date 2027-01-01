---
sidebar_position: 1
title: Source Control
description:
  GitHub Enterprise, organization management, and maintainer records for CNCF
  projects
---

**Provided by:** the CNCF.

## GitHub Enterprise

CNCF projects can use the CNCF's GitHub Enterprise account, so they benefit from
a paid GitHub plan at no cost. To have your organization added or to expand
hosted runner capacity, file a [Service Desk](https://servicedesk.cncf.io)
ticket. See [CI/CD](/resources/services/infrastructure/ci-cd) for build
capacity.

## GitHub project and team management

Each CNCF project decides how to manage GitHub invites and teams. Some are small
enough to do it manually, and others use automated tools:

- [CLOWarden](https://clowarden.io) for GitOps-based access control
- [GitVote](https://github.com/cncf/gitvote) for binding votes in issues and
  pull requests
- [Kubernetes org management](https://github.com/kubernetes/org)
- [Cilium team manager](https://github.com/cilium/team-manager)
- [GitHub Settings App](https://github.com/apps/settings)
- [GitHub Safe Settings](https://github.com/github/safe-settings)

## Maintainer records

If your project uses `.project`, update `maintainers.yaml` in the project's
`.project` repository. CNCF automation updates the public roster after the pull
request merges; don't edit the generated list. See
[Update CNCF Maintainer Records](/maintainers/lifecycle/maintainer-records) for
the steps, including the process for projects still using the legacy list.

## Project health checks

[CLOMonitor](https://clomonitor.io/) checks project repositories against best
practices. See [Project support](/resources/support).
