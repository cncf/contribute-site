---
title: Security Guidelines for New Projects
sidebar_label: Security Guidelines
---

## Introduction

Tackling security requirements can be a daunting task, especially in the Cloud Native landscape. There are several resources available to assist the community in their security journey, such as the resources and publications by the CNCF Technical Advisory Group for Security, OpenSSF Best Practices Working Group, and many others.

Security Guidelines for New Projects aims to provide recommendations for new projects to ensure they follow the minimum measures to secure their projects and build incrementally as their maturity grows. These security guidelines can be grouped into the following categories:

1. Securing code repositories
2. Self assessment
3. SECURITY.md
4. Incident management
5. Badging

![](./SecurityGuidelines.png)

**Figure 1**. An overview of security guidelines for new projects

These guidelines are heavily influenced by the contributions of the CNCF Technical Advisory Group for Security, particularly the Cloud Native Security Whitepaper[[1]] and Software Supply Chain Security Best Practices Whitepaper[[2]] and the tooling for these guidelines can be referred to in the CNCF Cloud Native Security Map[[3]].

**Note**

This paper refers to GitHub as the source code management repository due to its popularity in the Open Source ecosystem, however the same guidelines are applicable to any other source code management service as well.

## Goals

This guide aims to outline the minimal security measures for sandbox or early maturity CNCF projects to ensure security measures are included as early as possible for the development and source code management of the project while increasing their awareness of resources to iteratively build secure practices as they enhance the maturity of the project.

## 1. Securing Code Repository

The foundation of a project is its source code and it is essential to ensure the integrity of the source code. Source code repositories such as GitHub allow contributions from numerous members from all across the world in a single repository which is a boon in itself, however if not leveraged securely, it can be a bane. The key to doing so is protecting the repository where the source code lies and introducing changes to the repository in a controlled and secure manner.

This section outlines several measures that can be taken to ensure authorized members have access to the code repository, changes are suggested, suggested changes are reviewed, and changes are introduced to the repository in a secure and controlled manner.

It should be noted that secure device management is assumed - if you have a remote access trojan on your laptop, many of these countermeasures are subverted.

## 1.1 Access management

### Enable Role Based Access Control (RBAC)

Define roles and associated access controls based upon the different personas interacting with the code repositories. The roles should be assigned following least privilege on a need-to know basis based on their assigned responsibilities. For example, GitHub provides roles such as Owner, Maintainer, Developer, Reviewer, Approver, and Guest. Each role should then be given fine-grained permissions with regards to repository access control.

### Strong Authentication mechanisms

Strong authentication mechanisms are key to ensure accounts are not susceptible to several attacks including but not limited to account takeover. We highly recommend the use of password-protected SSH keys or a personal access token (PAT).

However, for certain non-code intensive projects which specifically require accommodation that cannot be made possible using recommended methods (such as access to Github.com via browser), we recommend the use of unique and complex passwords (complexity in terms of a combination of alphanumeric, special characters as well as length). For details regarding configuring an authentication mechanism for GitHub, please refer to GitHub's documentation [GitHub Docs - About authentication to GitHub](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/about-authentication-to-github).

### Two Factor Authentication/Multi-factor Authentication

Introducing an additional factor such as "something you have" or "somewhere you are" in the authentication process proves to be of higher effectiveness than relying on one factor "something you know" such as passwords. It is required to configure two factor or multi-factor authentication for your accounts, especially for any privileged accounts. For details regarding configuring a 2FA for GitHub, please refer to GitHub's documentation [GitHub Docs - Securing your account with two-factor authentication (2FA)](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa).

## 1.2 Branch protection

Branches in a source code repository provide a constrained area to develop features without affecting the other areas of the project. There will be certain branches which ought to be protected from unintended changes which impair code integrity. This is where branch protection helps.

Branch protection provides functionality that allows a policy based approach to protecting particular branches. Policies such as who can make changes to certain branches, whether push/force push are permitted, merges with/without certain checks are permitted, whether delete operations are permitted and so on should be reviewed and configured based on the requirements of the project. For details regarding configuring protected branches for GitHub, please refer to GitHub's documentation [GitHub Docs - About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/defining-the-mergeability-of-pull-requests/about-protected-branches).

We recommend that any change to the repository should be introduced as part of a pull request and should go through a review process prior to merging. At least two individuals, of which one should have write access to the branch (preferably maintainers), and both of whom are independent of the request must review and approve the request and then the change is to be merged to the project. For projects with small teams where requiring two reviewers is not feasible, it is sufficient to require only a single reviewer. For projects that have a large codebase, the implementation of Code Owners (e.g. via GitHub CODEOWNERS file) is recommended to automatically request reviews to maintainers that are responsible for specific sub-modules or features. For details regarding pull request reviews for GitHub, please refer to GitHub's documentation [GitHub Docs - About pull request reviews](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews)

## 1.3 Managing Contributions

### Issue template

Any ideas, bugs or enhancement suggestions reported to the project need to be tracked, and can then be discussed, triaged and prioritized/de-prioritized for implementation. GitHub Issues are one such avenue that allows tracking and managing ideas until they are brought to fruition. We recommend the following template for proposing changes to the project [CNCF TAG Security Project Resouces - Issue Template](https://github.com/cncf/tag-security/blob/main/community/resources/project-resources/templates/ISSUE_TEMPLATE.md).

### Commit signing

Any code committed to the source code repository associated with the project is recommended to be signed to help ensure the integrity of the code and establish identity of the author(s). Git inspired SCMs like [Github](https://docs.github.com/en/authentication/managing-commit-signature-verification/signing-commits), [Gitlab](https://docs.gitlab.com/ee/user/project/repository/gpg_signed_commits/), and [Bitbucket](https://confluence.atlassian.com/bitbucketserver/using-gpg-keys-913477014.html) all provide different mechanisms to sign & enforce git commits.

As the security maturity increases, it is a recommended security practice to store the private signing keys on a hardware token (HSMs or YubiKeys) and the adoption of secure key distribution method(s) is encouraged.

### Secret scanning (recommended)

It is critical to ensure no sensitive information is exposed as part of the source code, the documentation or any configuration in the source code repository. It may sometimes accidentally escape even the vigilant eyes of the contributor and reviewers, hence we recommend automating this activity and implementing secret scanning as part of the continuous integration process in the source code repository.

There are several tools and projects aimed at providing secret scanning services, including but not limited to the ones mentioned in the section "Develop" of the Cloud Native Security Map[[3]]. GitHub also provides its own secret scanning service, you can find more details of this service at [GitHub Docs - Keeping secrets secure with secret scanning](https://docs.github.com/en/code-security/secret-scanning)

### Code scanning (recommended)

Code scanning is an automated security test to identify vulnerabilities and errors in the source code without actually compiling or executing the code. This is a key testing strategy to shift security testing left and we recommend configuring code scanning and utilizing its insights in your projects. There are several tools (both commercial and open source) available to perform the code scanning or an array of languages and technologies. GitHub also provides code scanning functionalities, which can be seen in their documentation - [GitHub Docs - About code scanning](https://docs.github.com/en/code-security/code-scanning/introduction-to-code-scanning/about-code-scanning).

In addition to scanning your code for identifying vulnerabilities and errors, managing the vulnerabilities dependencies is also important. [Dependabot](https://github.com/dependabot) is one tool that helps in managing vulnerabilities in dependencies by automatically raising a pull request to update vulnerable versions to secure versions of that dependency. These pull requests can be then analyzed, and further action can be taken. Further details of Dependabot and configuring it in your project code repository can be found at [GitHub Docs - Automatically updating dependencies with known vulnerabilities with Dependabot security updates](https://docs.github.com/en/code-security/dependabot/dependabot-security-updates).

For further information on securing the code repository, we recommend reviewing the **GitOps section** of the [CNCF Cloud Native Security Whitepaper](https://github.com/cncf/tag-security/blob/main/community/resources/security-whitepaper/v2/cloud-native-security-whitepaper.md#gitopsnew-in-v2) and the **Control Environments** sections of the CNCF Software Supply Chain Best Practices paper[[2]]

## 1.4 CI/CD pipeline protection (GitHub Actions)

Workflows run with the repository `GITHUB_TOKEN`, with repository and environment secrets, and often with release or cloud credentials. A compromised workflow or third-party action can change code, publish artifacts or leak credentials without any change going through review. In March 2025, version tags of the `tj-actions/changed-files` action were changed to point to a malicious commit, and workflows that referenced the action by tag printed their CI/CD secrets to the workflow logs (CVE-2025-30066). The measures below reduce this exposure. They apply to every file under `.github/workflows/`, including workflows added by bots or copied from templates.

### Pin third-party actions by commit SHA

Reference each third-party action by its full-length commit SHA and keep the version in a comment, for example `uses: owner/action@<full-length-commit-sha> # v1.2.3`. A mutable tag or branch can be moved to different code, while a commit SHA cannot. Dependabot and Renovate can keep pinned actions up to date by updating the SHA and the comment together. Organization and repository administrators can enforce pinning with the **Require actions to be pinned to a full-length commit SHA** policy and can limit which actions are allowed. GitHub also documents workflow dependency lockfiles as a further option. For details, see [GitHub Docs - Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use) and [GitHub Docs - Managing GitHub Actions settings for a repository](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository).

### Default the `GITHUB_TOKEN` to read-only

Under **Workflow permissions** in the repository or organization settings, choose the restricted setting, which gives the `GITHUB_TOKEN` read access to contents and packages only. Leave **Allow GitHub Actions to create and approve pull requests** disabled unless a workflow needs it. In each workflow, set a top-level `permissions` key to `{}` or to `contents: read` and grant write scopes only in the jobs that need them. An action can read the token through the `github.token` context even when the workflow does not pass it in, so the job permissions are the real limit. When a workflow needs access that the `GITHUB_TOKEN` cannot provide, prefer a GitHub App installation token to a maintainer's personal access token. For details, see [GitHub Docs - Use GITHUB_TOKEN for authentication in workflows](https://docs.github.com/en/actions/tutorials/authenticate-with-github_token).

### Use OIDC instead of stored cloud credentials

For cloud providers and registries that support OpenID Connect (OIDC), let the job exchange its OIDC token for short-lived credentials instead of storing long-lived keys as secrets. The job needs the `id-token: write` permission. On the provider side, restrict the trust policy with the `sub` claim to the exact repository and to the branch, tag or environment that is allowed to deploy, for example `repo:<org>/<repo>:environment:release`. A condition that matches a whole organization, or every ref of a repository with a wildcard, lets far more workflows assume the role than intended. Repositories created after 15 July 2026 use a default subject format that includes owner and repository IDs, so check the format before writing the condition. For details, see [GitHub Docs - OpenID Connect](https://docs.github.com/en/actions/concepts/security/openid-connect) and [GitHub Docs - Security harden deployments](https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments).

### Treat pull requests and event text as untrusted input

Workflows triggered by `pull_request_target` and `workflow_run` are privileged: they can have write access to the repository and can read its secrets. Do not check out, build or test pull request code in these workflows. Use `pull_request` for building and testing contributions, and keep `pull_request_target` for jobs that only label, comment or triage. Enable approval for workflow runs on fork pull requests from outside contributors, so that a maintainer looks at the change before it runs.

Fields such as issue and pull request titles and bodies, comment bodies, branch names and commit messages are controlled by the person who created the event. Do not place them directly in a `run:` script with `${{ }}` expressions, because the value becomes part of the script. Pass the value through an intermediate environment variable and quote it in the script. For details, see [GitHub Security Lab - Preventing pwn requests](https://securitylab.github.com/resources/github-actions-preventing-pwn-requests/), [GitHub Security Lab - Untrusted input](https://securitylab.github.com/resources/github-actions-untrusted-input/) and [GitHub Docs - Approving workflow runs from forks](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/approve-runs-from-forks).

### Protect release workflows with environments

Run jobs that publish releases, push images or deploy in a GitHub environment with required reviewers, **Prevent self-review** enabled, and deployment branches or tags limited to release refs. Store release credentials as environment secrets, so that jobs outside the environment cannot read them. Required reviewers are available for public repositories on all current GitHub plans. For details, see [GitHub Docs - Managing environments for deployment](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments).

### Add approval gates for workflows that run AI agents

Some projects run AI agents from workflows to triage issues, review pull requests or propose code changes. These agents read the same untrusted event text described above, and that text can carry instructions aimed at the agent (indirect prompt injection). Give agent jobs the smallest token permissions and no release or cloud credentials. Run them only on events from trusted actors, or after a maintainer approves the run. Route every change an agent proposes through a pull request that a maintainer reviews, and never let an agent job approve or merge its own output. For background, see [OWASP GenAI Security Project - LLM01 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/).

### Check workflows automatically

OpenSSF Scorecard (see [section 6](#6-openssf-security-scorecards)) reports on several of these measures through its `Dangerous-Workflow`, `Token-Permissions` and `Pinned-Dependencies` checks. Workflow linters such as [zizmor](https://docs.zizmor.sh/) and [actionlint](https://github.com/rhysd/actionlint) detect script injection and other risky patterns in workflow files and can run as a required status check on every pull request. Scorecard's `Pinned-Dependencies` check also accepts a version such as `uses: owner/action@v1.2.3` when that version is backed by a published immutable release, and it does not check whether Dependabot or Renovate is configured. Projects that require full-length commit SHAs need an additional check on the `uses:` lines of their workflows, and the `Dependency-Update-Tool` check covers the updater.

### Checklist

- [ ] Every third-party action is pinned to a full-length commit SHA, and Dependabot or Renovate keeps the pins current.
- [ ] The default `GITHUB_TOKEN` permission is read-only, and each job declares only the permissions it needs.
- [ ] Cloud and registry access uses OIDC with a trust policy scoped by the `sub` claim, and no long-lived cloud keys are stored as secrets.
- [ ] No `pull_request_target` or `workflow_run` workflow checks out or runs pull request code.
- [ ] No `run:` script interpolates event text directly; values pass through quoted environment variables.
- [ ] Fork pull request workflows from outside contributors need maintainer approval before they run.
- [ ] Release and deployment jobs run in a protected environment with required reviewers.
- [ ] Workflows that run AI agents have minimal permissions, no release credentials, and a human review step before any privileged action.
- [ ] Scorecard and a workflow linter run on every pull request.

### References for this section

1. [GitHub Docs - Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use)
2. [GitHub Docs - Use GITHUB_TOKEN for authentication in workflows](https://docs.github.com/en/actions/tutorials/authenticate-with-github_token)
3. [GitHub Docs - OpenID Connect](https://docs.github.com/en/actions/concepts/security/openid-connect)
4. [GitHub Docs - Managing environments for deployment](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments)
5. [GitHub Advisory Database - CVE-2025-30066, tj-actions/changed-files](https://github.com/advisories/GHSA-mrrh-fwg8-r2c3)
6. [GitHub Security Lab - Keeping your GitHub Actions and workflows secure, Part 1 and Part 2](https://securitylab.github.com/resources/github-actions-preventing-pwn-requests/)
7. [OpenSSF Scorecard - Checks](https://github.com/ossf/scorecard/blob/main/docs/checks.md)
8. [OWASP GenAI Security Project - LLM01 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

## 2. Self-assessment

CNCF Technical Advisory Group for Security states that the self-assessment is the initial document for projects to begin thinking about the security of their project, determining gaps in their security, and preparing any security documentation for their users.

A security self-assessment is a great start for a new project to think ahead about the security measures that are important for the project, and also to understand the gaps in the current implementation in a proactive manner, and plan for mitigating them.

Self-assessment dives into the following aspects of the project to understand the current maturity and the gaps in security implementation or the documentation aspects.

1. Background and overview of the project
2. Project architecture
3. Project metadata
4. Goals and Non-goals
5. Actors and Actions
6. Compliance and Regulatory requirements
7. Secure development practices
8. Resolving security issues

A template to perform the self assessment is available at [CNCF TAG Security Project Resouces - Self-assessment](https://github.com/cncf/tag-security/blob/main/community/assessments/guide/self-assessment.md). All the assessments (self-assessment and joint assessment) conducted by TAG Security can be found at TAG Security GitHub repository. As an example, self assessments are available within the dedicated project folders at [Assessments folder of the CNCF TAG Security GitHub repository](https://github.com/cncf/tag-security/tree/main/community/assessments/projects). Further sections (SECURITY.md in particular) in this document provide some of the pointers to address the gaps and create the necessary process & documentation.

## 3. SECURITY.md

Awareness and processes are a big part of enforcing security in any project. A SECURITY.md file in your repository should talk about the security considerations of the project, and the efforts undertaken to ensure that there are policies and processes in place to report vulnerabilities to the project maintainers, and for project maintainers to notify the community of the status of the vulnerabilities. It should also list the dedicated personnel responsible to address these vulnerabilities in a timely manner. In GitHub, the SECURITY.md file creates a security policy, and when someone creates an issue in your repository, they will see a link to your project's security policy. Further information regarding security policy is available at [GitHub Docs - Adding a security policy to your repository](https://docs.github.com/en/code-security/getting-started/adding-a-security-policy-to-your-repository).

CNCF Technical Advisory Group for Security maintains a number of templates to assist projects in addressing these sections, which can be found at [CNCF TAG Security GitHub repository, under Project Resouces folder](https://github.com/cncf/tag-security/tree/main/project-resources). A special thank you to Google's OSS vulnerability guide folks for making the Security TAG aware of this collection of resources upon which much of this content was built on.

Disclaimer: These resources are designed to be helpful to projects and organizations, they require customization and configuration by the project intending to use them. It does not prevent security issues from being found in a project, will not automatically resolve them, and does not place CNCF Security TAG as the responsible party. If changes are made to these templates, projects are not required to pull in a new update.

## 3.1 Security considerations

This document is an outcome of the self-assessment which articulates all the measures taken in the project to tackle the security goals of the project, including but not limited to ensuring its confidentiality, integrity and availability - as well as compliance with any laws or regulations. This may also be the place for security bulletins and to list out the known vulnerabilities and patches available to mitigate them.

## 3.2 Security contacts

This document states who are the personnel to reach out to in case of any security questions regarding the project, including but not limited to the triaging and handling of incoming security issues or security reports. Security contacts could be external participants and are not limited to being the maintainers of the projects. A template for this document is available at [CNCF TAG Security Project Resouces - Security Contacts](https://github.com/cncf/tag-security/blob/main/community/resources/project-resources/templates/SECURITY_CONTACTS.md)

**NOTE**

CNCF could help create a mailing address (through service desk ticket) should projects need one to assist with managing their security reporting or reporting.

## 3.3 Report vulnerabilities

Vulnerabilities are sensitive information and exposure of information regarding vulnerabilities without the availability of a patch generates unintended risk for all the consumers of this project, hence it should be handled with caution.

At a minimum, the vulnerability reporting policy projects should include is as follows, A template for this document is available at [CNCF TAG Security Project Resouces - Reporting a Vulnerability](https://github.com/cncf/tag-security/blob/main/community/resources/project-resources/templates/SECURITY.md#reporting-a-vulnerability):

1. The medium to report vulnerabilities - Email, Web form etc.
2. Disclosure timeline
3. Point of contact or mailbox (if any)
4. Bug bounty programs (if any)

In addition to the vulnerability reporting policy, the defined process or co-ordinate the disclosure in a secure manner is highly recommended. There are several methods to accomplish this including encrypting vulnerability reports with GPG keys among others, and projects could leverage them based on their need.

GitHub provides an easy to use, established platform to coordinate the vulnerability disclosure between the maintainers and the reporter in a private manner. Further information on the coordinated disclosure of security vulnerabilities in Github is available at [GitHub Docs - About coordinated disclosure of security vulnerabilities](https://docs.github.com/en/code-security/security-advisories/guidance-on-reporting-and-writing/about-coordinated-disclosure-of-security-vulnerabilities).

## 3.4 Embargo Policy

The vulnerabilities reported to the project are then handled by the security point of contact(s) and the rest of the stakeholders of the project. It is important to define a policy the stakeholders need to abide by in order to restrict the unauthorized disclosure of vulnerabilities. An Embargo policy is created for this purpose and at a minimum it should include:

1. The stakeholders - security contacts, project maintainers and any others
2. What is covered under this policy
3. What is unacceptable or acceptable behavior
4. Medium to report violations of the policy (accidental or otherwise)
5. The consequences of any violations
6. Disclosure timeline

A template for this document is available at [CNCF TAG Security Project Resouces - Embargo Policy](https://github.com/cncf/tag-security/blob/main/community/resources/project-resources/templates/embargo-policy.md)

## 3.5 Security notifications

The vulnerabilities may need to be reported to certain stakeholders, and for this purpose, an embargo notification template can be utilized. The embargo notification at the minimum should include the information stated below:

1. Purpose of the notification
2. Summary of the notification
3. Vulnerability name along with Common Vulnerability Enumeration (CVE), if any
4. Affected versions of the project
5. Severity of the vulnerability
6. Proof of Concept
7. Mitigation or Remediation for the vulnerability along with the fixed versions
8. Timeline of events associated with this notification
9. Any additional information relevant for this notification

A template for this notification is available at [CNCF TAG Security Project Resouces - Embargo](https://github.com/cncf/tag-security/blob/main/community/resources/project-resources/templates/embargo.md)

## 4. Incident Response

Incident response defines the processes that aid in solving a security issue. This issue may be an internal finding or one that was reported by an external party, in which case it includes the processes between the vulnerability reporting and embargo notification.

Incidence response primarily states how the vulnerability is triaged, replicated, and notified. The incident response process should include the following at a minimum:

1. Identification of the security issue or an incident
  1. What are the affected components?
  2. What type of an issue is it?
  3. How complex is this issue?
  4. How severe is the impact?
  5. What use of interaction and privilege is needed?
  6. Is there an exploit available?
2. Acknowledge the receipt of this problem
3. How can the issue be reproduced or replicated?
  1. If a CVE is already present, request the CVE
4. Patch publication and Notification

In addition to the above, you could also consider adding relevant timelines, including but not limited to third party disclosure timelines. A template for the incident management process is available at [CNCF TAG Security Project Resouces - Incident Response](https://github.com/cncf/tag-security/blob/main/community/resources/project-resources/templates/incident-response.md)

## 5. OpenSSF best practices badging

The [Open Source Security Foundation (OpenSSF)](https://openssf.org/) Best Practices badge is a way for Free/Libre and Open Source Software (FLOSS) projects to show that they follow best practices[[5]]. This initiative allows projects to voluntarily self-certify, at no cost, by using their web application[[5]] to explain how they follow each best practice. These badges are a great way to showcase the efforts towards securing the project.

The criteria of best practices badging is defined at [Badging Criteria - BadgeApp](https://bestpractices.coreinfrastructure.org/en/criteria/0). We recommend that all projects obtain a best practices badge and that projects determine the desired badging level early in the development cycle and include it in the project milestones, to ensure efforts towards security as accounted for, managed and tracked. As adoption increases and the project becomes more critical, also consider increasing the badging level. As an example of defining this activity, you could consider passing a bronze/silver badging level prior to the "x" release of the project and aim to attain gold badging level within a defined timeframe.

## 6. OpenSSF Security Scorecards

The OpenSSF Scorecards[[6]] project helps quickly assess your project for risky practices. You can run the tool via the CLI manually or integrate it into your build [via a GitHub Action](https://securityscorecards.dev/#using-the-github-action). There are a variety of checks that are executed by default and the tool is even extensible to allow you to add your own checks. The CNCF highly recommends that projects enable this tool by default and it is integrated into CNCF onboarding tools such as CLOMonitor[[7]] or external tools such as deps.dev and more.

## References

1. [CNCF Cloud Native Security Whitepaper][1]
2. [CNCF Software Supply Chain Best Practices Whitepaper][2]
3. [CNCF Cloud Native Security Map][3]
4. [OpenSSF Badge program][4]
5. [CNCF TAG Security Publications][5]
6. [OpenSSF Scorecards][6]
7. [CLOMonitor][7]

## Contributors

- Ragashree M C
- Chris Aniszczyk

## Reviewers

- Andrew Martin (CNCF TAG Security Co-Chair)
- Brandon Lum (CNCF TAG Security Co-Chair)
- Emily Fox (CNCF TOC Security Liaison)
- Justin Cormack (CNCF TOC Security Liaison)
- Faisal Razzak
- Justin Cappos
- Marco De Benedictis
- Sergey Pronin
- Shlomo Zalman Heigh

## Acknowledgements

This paper is influenced by the publications of CNCF Technical Advisory Group for Security, particularly the Cloud Native Security Whitepaper[[1]] and Software Supply Chain Security Best Practices Whitepaper,[[2]] and CNCF Cloud Native Security Map[[3]], programs and initiatives by OpenSSF[[4]] [[6]]. Our sincere gratitude for the contributors of these programs and publications, and to Emily Fox for suggesting the creation of this paper, to the contributors and reviewers of this paper.

[1]: https://github.com/cncf/tag-security/blob/main/community/resources/security-whitepaper/v2/cloud-native-security-whitepaper.md
[2]: https://github.com/cncf/tag-security/blob/main/community/working-groups/supply-chain-security/supply-chain-security-paper/CNCF_SSCP_v1.pdf
[3]: https://cnsmap.github.io/
[4]: https://bestpractices.coreinfrastructure.org/en
[5]: https://github.com/cncf/tag-security/blob/main/community/publications/README.md
[6]: https://securityscorecards.dev/
[7]: https://clomonitor.io/