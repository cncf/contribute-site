---
sidebar_position: 5
title: Security
description:
  Security audits, scanning, and vulnerability handling support for CNCF
  projects
---

**Provided by:** the CNCF, plus access to the [OpenSSF](https://openssf.org/)
community through the Linux Foundation.

## Audits and testing {#security-audits}

- **Security audits** by independent third parties. File a ticket with the
  [Service Desk](https://servicedesk.cncf.io) to request one.
- **Fuzzing** and help integrating with
  [OSS-Fuzz](https://github.com/google/oss-fuzz).
- **Distributed systems safety research** through independent parties such as
  [Jepsen](https://jepsen.io/).

See [Fuzzing](#code-analysis-and-fuzzing) for details and examples.

## Fuzzing {#code-analysis-and-fuzzing}

Fuzzing is a technique for dynamically testing applications to find reliability
and security bugs. Several CNCF projects use fuzz testing to analyze their code,
including
[Envoy](https://github.com/envoyproxy/envoy/blob/main/docs/security/audit_fuzzer_adalogics_2021.pdf),
[Fluent Bit](https://github.com/fluent/fluent-bit/blob/master/doc-reports/cncf-fuzzing-audit.pdf),
[Vitess](https://github.com/vitessio/vitess/blob/main/doc/VIT-02-report-fuzzing-audit.pdf),
[Linkerd2-proxy](https://github.com/linkerd/linkerd2-proxy/blob/main/docs/reports/linkerd2-proxy-fuzzing-report.pdf),
[Prometheus](https://github.com/prometheus/prometheus/tree/main/promql),
[Kubernetes](https://github.com/kubernetes/kubernetes/tree/master/test/fuzz),
and more. The integration of fuzzing is often combined with
[OSS-Fuzz](https://github.com/google/oss-fuzz) (all of the just-mentioned
projects are integrated into OSS-Fuzz), which is a free online service that will
run your fuzzer continuously. We highly recommend integrating fuzzing into your
project, but the benefits of fuzzing vary from project to project.

Fuzzing works best with projects that have high code complexity, e.g. parsers,
decoders, etc. but can be used in many other projects. You can fuzz projects in
many languages, including C/C++, Go, Rust, Python, and TypeScript. OSS-Fuzz
supports
[TypeScript projects compiled to JavaScript](https://github.com/google/oss-fuzz/blob/master/docs/getting-started/new-project-guide/javascript_lang.md).

To give an understanding of the success fuzzing has achieved in various
projects:

- Envoy has invested significantly in fuzzing and OSS-Fuzz has reported more
  than
  [1000](https://bugs.chromium.org/p/oss-fuzz/issues/list?q=proj%3Denvoy%20Type%3DBug&can=1)
  bugs as well as
  [115](https://bugs.chromium.org/p/oss-fuzz/issues/list?q=proj%3Denvoy%20Type%3DBug-Security&can=1)
  security relevant bugs
- Fluent Bit has been fuzzed for slightly more than a year, and OSS-Fuzz has
  reported more than
  [200](https://bugs.chromium.org/p/oss-fuzz/issues/list?q=proj%3Dfluent-bit%20Type%3DBug&can=1)
  reliability issues and more than
  [100](https://bugs.chromium.org/p/oss-fuzz/issues/list?q=proj%3Dfluent-bit%20Type%3DBug-Security&can=1)
  security issues.

For an example where fuzzing was determined to have limited effects consider
[Cloud Custodian](https://github.com/cloud-custodian/cloud-custodian). Cloud
Custodian is a project written in Python and is very horizontal in its
architecture in that it does not have deep code complexities. This is an example
where fuzzing will have limited results as discussed in detail in a
[PR](https://github.com/cloud-custodian/cloud-custodian/pull/6832) on the Cloud
Custodian repository. However, Cloud Custodian still benefited from fuzzing
finding a bug in the code of Cloud Custodian where fuzzing could be applied,
but, in comparison to the other projects mentioned above Cloud Custodian is not
integrated into OSS-Fuzz.

The following properties indicate that your code is likely to benefit from
fuzzing:

- High code complexity
- Deep code paths
- Accepts untrusted input
- A reliability or security issue could have significant consequences for
  systems
- Is used as a library by other applications
- Projects in memory unsafe languages should have a high priority for being
  fuzzed (but fuzzing is not exclusive to memory unsafe languages)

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

See the [service catalog](/resources/services) for how to request each one.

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

Security contacts for projects that use `.project` are published on the
[CNCF security contacts page](/security).

## EU Cyber Resilience Act

The CNCF acts as an open source steward for its projects. A current security
contact helps adopters and the CNCF respond to vulnerability reports.
