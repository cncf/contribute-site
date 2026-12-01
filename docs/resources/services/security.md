---
title: Security
description:
  Security audits, scanning, and vulnerability handling support for CNCF
  projects
---

**Provided by:** the CNCF, plus access to the [OpenSSF](https://openssf.org/)
community through the Linux Foundation.

## Audits and testing

- **Security audits** by independent third parties. File a ticket with the
  [Service Desk](https://servicedesk.cncf.io) to request one.
- **Fuzzing** and help integrating with
  [OSS-Fuzz](https://github.com/google/oss-fuzz).
- **Distributed systems safety research** through independent parties such as
  [Jepsen](https://jepsen.io/).

See [Code analysis and audits](./audits/index.md) for details and examples.

## Scanning and tooling

- A CNCF [FOSSA](https://fossa.com/) instance and CNCF [Snyk](https://snyk.io/)
  tenancy for license and vulnerability scanning
- LFX Security
- [Kusari Inspector](https://docs.kusari.cloud/docs/Inspector/) for dependency
  visibility
- [Minder](https://github.com/mindersec), an OpenSSF project, for consistent
  repository security settings
- [HackerOne](https://www.hackerone.com/) for bug bounties
- [Docker Hardened Images](/blog/2026/01/21/docker-hardened-images-for-cncf-projects),
  free for CNCF projects

See the [service catalog](./index.md) for how to request each one.

## Vulnerability handling

### How do I file a security CVE as a project?

We recommend that projects use
[GitHub Security Advisories](https://help.github.com/en/github/managing-security-vulnerabilities/about-github-security-advisories#cve-identification-numbers).
As a backup, you can submit a CVE using the
[MITRE CVE submission form](https://cve.mitre.org/cve/request_id.html). The CNCF
is currently not a CVE Numbering Authority (CNA).

### How do I create a security disclosure process, e.g., a SECURITY.md file?

We recommend that CNCF projects create a security disclosure process to make it
easier for adopters to report issues. There is no one set way. You can look at
other CNCF projects for examples:

- [Envoy SECURITY.md](https://github.com/envoyproxy/envoy/blob/main/SECURITY.md)
- [etcd security README](https://github.com/etcd-io/etcd/blob/main/security/README.md)

Google has also put together a set of templates that may be useful:
[Google OSS Vulnerability Guide](https://github.com/google/oss-vulnerability-guide).

Security contacts for projects that use `.project` are published on the CNCF
security contacts page.

## EU Cyber Resilience Act

The CNCF acts as an open source steward for its projects. A current security
contact helps adopters and the CNCF respond to vulnerability reports.
