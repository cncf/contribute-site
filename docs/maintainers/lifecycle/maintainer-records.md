---
title: Update CNCF Maintainer Records
description:
  Update your project's active maintainer roster and related CNCF records.
---

## Executive Summary

For projects using `.project`, update active maintainer membership in the
project's own `maintainers.yaml` file through the project's documented review
process. CNCF's public `.project` maintainer list is generated and should not be
edited directly. LFID profile details and project governance documentation are
separate records that maintainers must keep current independently.

## Prerequisites

- Permission to open a pull request in the project's `.project` repository, or
  knowledge of the project's documented process for maintainer changes.
- The GitHub handles or team names of the maintainers being added or removed.

## Update the Active Maintainer Roster

1. Follow your project's documented process for approving maintainer changes.
2. Update `maintainers.yaml` in the project's `.project` repository and open a
   pull request there.
   - In a single-project repository, the file is at the repository root.
   - In a multi-project repository, `org.yaml` lists projects and each project's
     `maintainers.yaml` is in its own directory.
3. After the change is merged, the CNCF maintainer list is updated by
   automation. Do not open a pull request to edit the generated
   [`.project` maintainer list](https://github.com/cncf/foundation/blob/main/project-maintainers-.project.csv).

The `.project`
[documentation](https://github.com/cncf/automation/tree/main/utilities/dot-project)
describes the repository layouts and metadata format.

### Which Teams Are Included

Team names in `maintainers.yaml` are free-form. Teams are included in CNCF
provisioning when `managed` is `true` or omitted; set `managed: false` to track
a team, such as an emeritus or alumni team, without granting CNCF resources.
Handle verification, mailing lists, Service Desk, and Copilot seats apply only
to managed teams.

Each maintainer entry must include at least one managed team with at least one
member. To remove a former maintainer from active provisioning, remove them from
the managed teams or move them to a team with `managed: false`. Keep emeritus
and alumni recognition in the project's public governance or maintainer
documentation.

Service Desk membership is handled separately. By default, every maintainer of a
qualifying project gets a seat. A `servicedesk`, `service-desk`, or
`service_desk` team can limit access to a subset of those maintainers. A handle
must appear in both an included maintainer team and the Service Desk team;
handles listed only under the Service Desk team are ignored. Without a Service
Desk team, all active maintainers of the project are included. An empty Service
Desk team, or one that lists no current maintainers, warns without revoking
existing access.

## Keep Other Records Current

The project roster, each maintainer's LFID profile, and the project's public
maintainer or governance documentation are separate records:

- Update your [LFID profile](https://openprofile.dev/) with your current name,
  primary email address, and affiliation. CNCF uses profile data for the name
  and affiliation shown in the generated list and to match your GitHub handle
  with CNCF services.
- Keep the project's public maintainer or governance documentation accurate.
- If affiliation attribution in Git history needs an update, follow the
  [cncf/gitdm guidance](https://github.com/cncf/gitdm?tab=readme-ov-file#addingupdating-affiliation).
- Contact
  [cncf-maintainer-changes@cncf.io](mailto:cncf-maintainer-changes@cncf.io) for
  help with Service Desk or project mailing-list access, or when a project is
  not yet represented in the `.project` list.

Projects that have not moved to `.project` remain in the
[legacy maintainer list](https://github.com/cncf/foundation/blob/main/project-maintainers.csv).
Existing maintainers can update their entry in `project-maintainers.csv` by pull
request, then email
[cncf-maintainer-changes@cncf.io](mailto:cncf-maintainer-changes@cncf.io) or
raise a Service Desk ticket so CNCF mailing-list access can be updated. Do not
add new projects to the legacy file; contact CNCF staff to have a project's
maintainer records set up.
