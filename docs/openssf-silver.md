# OpenSSF Best Practices — silver answer sheet

This is the project's own answer sheet for the
[OpenSSF Best Practices silver badge](https://www.bestpractices.dev/en/criteria/1).
It exists so the answers can be read, checked and argued with in public, instead
of living only in a web form.

`node scripts/check-badge-counts.mjs` parses the table below and fails if the
declared totals stop matching the rows, so this page cannot quietly drift.

## Read this first: what is being assessed

The badge is applied for **this repository, `TokenJunction/valos-public`**, which
publishes the public interface descriptions and the project's process documents
and **produces no software**. That framing decides most of the answers below:

- Criteria about software we do not produce — build systems, installation,
  compiler warnings, cryptography, memory safety — are answered **N/A** with the
  reason given, rather than borrowed from the private implementation. We cannot
  cite evidence for code we do not publish, and inventing evidence is worse than
  an N/A.
- Where the private implementation does something that matters to a reader, the
  answer says so in prose, but it is not counted as met.
- Nine criteria are genuinely **unmet**. They are listed with the work needed at
  the end, under [Gaps](#gaps) — including the two that make a silver claim
  impossible today (a single maintainer, and no signed release) and one that is
  outside our control as things stand: GitHub Actions will not start a job on this
  account, so the test suite exists but has never reported a result.

If you think a criterion marked N/A should apply to this project, say so in an
issue. The answer sheet is a claim, and claims are meant to be challenged.

**Verified on:** 2026-12-08, against `main` as prepared for the 0.1.0 snapshot.
No tag has been cut yet, which is why `signed_releases` below is unmet rather than
merely unsigned.

## Criteria

| # | Criterion | Answer | Justification | Evidence |
| --- | --- | --- | --- | --- |
| 01 | `achieve_passing` | Unmet | The silver level requires a passing-level badge first, and no application has been filed: creating one needs the owner to sign in to bestpractices.dev with a GitHub account. Until that is done, this sheet is the preparation, not the application. | [criteria](https://www.bestpractices.dev/en/criteria/1) |
| 02 | `contribution_requirements` | Met | `CONTRIBUTING.md` states six requirements a contribution must satisfy — public-safety, relevance, truthfulness with a citable mechanism, self-containedness, style plus passing checks, and DCO sign-off — and says a pull request that fails them is closed with a reason. | [CONTRIBUTING.md#what-we-accept](https://github.com/TokenJunction/valos-public/blob/main/CONTRIBUTING.md#what-we-accept) |
| 03 | `dco` | Met | Every commit must carry a `Signed-off-by` trailer asserting the Developer Certificate of Origin 1.1. The project does not merge without one and will not add it on a contributor's behalf. Enforcement is maintainer review; there is no automated check yet. | [CONTRIBUTING.md#sign-off](https://github.com/TokenJunction/valos-public/blob/main/CONTRIBUTING.md#sign-off-developer-certificate-of-origin) |
| 04 | `governance` | Met | `GOVERNANCE.md` defines the roles, the lazy-consensus decision rule, the 7-day comment window, the owner-of-last-resort rule, who may cut a release, and how the document itself changes. | [GOVERNANCE.md](https://github.com/TokenJunction/valos-public/blob/main/GOVERNANCE.md) |
| 05 | `code_of_conduct` | Met | Contributor Covenant 2.1 is at the repository root, in the standard location, with a real, monitored contact address and the four-step enforcement ladder. | [CODE_OF_CONDUCT.md](https://github.com/TokenJunction/valos-public/blob/main/CODE_OF_CONDUCT.md) |
| 06 | `roles_responsibilities` | Met | Five roles — owner, maintainer, reviewer, contributor, reporter — each with its responsibilities, plus the person currently holding each one. It also states plainly that owner and maintainer are the same person today. | [GOVERNANCE.md#roles](https://github.com/TokenJunction/valos-public/blob/main/GOVERNANCE.md#roles) |
| 07 | `access_continuity` | Unmet | The legal entity outlives any individual, but operationally one person holds commit, release and repository rights. If that person is unable to continue, nothing can be merged or released within a week, because no second person has access. This is stated in the governance document rather than glossed over. | [GOVERNANCE.md#known-gap](https://github.com/TokenJunction/valos-public/blob/main/GOVERNANCE.md#known-gap-single-maintainer) |
| 08 | `bus_factor` | Unmet | The bus factor is 1. Adding a second maintainer with admin and release rights is a Q2 roadmap item, and the gap is repeated in the threat model. | [GOVERNANCE.md#known-gap](https://github.com/TokenJunction/valos-public/blob/main/GOVERNANCE.md#known-gap-single-maintainer) |
| 09 | `documentation_roadmap` | Met | `ROADMAP.md` covers December 2026 to November 2027 by quarter, with a "done when" test per item, and a separate list of what the project intends not to do. | [ROADMAP.md](https://github.com/TokenJunction/valos-public/blob/main/ROADMAP.md) |
| 10 | `documentation_architecture` | N/A | This repository produces no software, so there is no architecture of project software to document. The architecture of the ValOS product is deliberately not published here. What the repository does document is the public interface contract. | [README.md#scope](https://github.com/TokenJunction/valos-public/blob/main/README.md#what-is-in-this-repository-and-what-is-not) |
| 11 | `documentation_security` | Met | `SECURITY.md` states exactly what a user can and cannot expect: the reporting channels, the 14-day acknowledgement window, the 90-day disclosure target, credit, and — explicitly — no bounty, no fix-date guarantee, no NDA and no legal threat for good-faith research. `THREAT_MODEL.md` adds the out-of-scope list. | [SECURITY.md](https://github.com/TokenJunction/valos-public/blob/main/SECURITY.md) |
| 12 | `documentation_quick_start` | Unmet | The README describes the queue interface and a real call, but no runnable client or example is published in this repository, so a new user cannot execute a first call from here. The README says so instead of pretending otherwise. Publishing the SDK client is a Q1 roadmap item. | [README.md#using-the-public-sdk](https://github.com/TokenJunction/valos-public/blob/main/README.md#using-the-public-sdk) |
| 13 | `documentation_current` | Met | Reviewed against the repository on 2026-12-08, at the content prepared for 0.1.0. A release is blocked by a failing check, and any change to an interface description updates the documents in the same pull request, so a stale page is a release blocker rather than a known defect. | [RELEASING.md#after](https://github.com/TokenJunction/valos-public/blob/main/RELEASING.md#6-after-the-release) |
| 14 | `documentation_achievements` | Met | The README carries a status-and-achievements section that currently states no badge has been awarded, commits to linking one within 48 hours of an award, and links this answer sheet. | [README.md#status-and-achievements](https://github.com/TokenJunction/valos-public/blob/main/README.md#status-and-achievements) |
| 15 | `accessibility_best_practices` | Met | The documents use one H1 per page, ordered headings, meaningful link text, no images, no colour-only meaning and no emoji structure, so they survive a screen reader and a plain-text reader; `CONTRIBUTING.md` makes that the review rule. This repository publishes no rendered site of its own. | [CONTRIBUTING.md#style](https://github.com/TokenJunction/valos-public/blob/main/CONTRIBUTING.md#style-for-markdown) |
| 16 | `internationalization` | N/A | The repository contains no software and generates no user-facing text, so there is nothing to internationalise and no human-readable text to sort. The documents are English prose rendered by GitHub. | [README.md#scope](https://github.com/TokenJunction/valos-public/blob/main/README.md#what-is-in-this-repository-and-what-is-not) |
| 17 | `sites_password_security` | N/A | Neither this repository nor any site it publishes authenticates external users, so it stores no passwords. There is no account system here to protect. | — |
| 18 | `maintenance_or_update` | N/A | There are no software versions to maintain. A document release is a snapshot: every tag stays readable and citable, and a correction lands in a new release rather than in a silently edited old one. | [SECURITY.md#supported-versions](https://github.com/TokenJunction/valos-public/blob/main/SECURITY.md#supported-versions) |
| 19 | `report_tracker` | Met | GitHub Issues is enabled on the repository, and `CONTRIBUTING.md` routes anything larger than a typo through an issue before a pull request, with a triage commitment in business days. | [issues](https://github.com/TokenJunction/valos-public/issues) |
| 20 | `vulnerability_report_credit` | N/A | No vulnerability report has been received or resolved in the last 12 months; the public repository was created on 2026-12-08. The credit commitment for future reports is documented. | [SECURITY.md#what-we-commit-to](https://github.com/TokenJunction/valos-public/blob/main/SECURITY.md#what-we-commit-to) |
| 21 | `vulnerability_response_process` | Met | `SECURITY.md` documents the whole response process: GitHub private advisories first, email second, the 14-calendar-day acknowledgement and triage window, the private-fix-first rule, credit, the 90-day disclosure target, and what the project explicitly will not do. | [SECURITY.md#reporting-a-vulnerability](https://github.com/TokenJunction/valos-public/blob/main/SECURITY.md#reporting-a-vulnerability) |
| 22 | `coding_standards` | Met | The only authored language here is Markdown, and `CONTRIBUTING.md` sets its style guide — heading levels and case, wrap width, mandatory language tags on code fences, tables for enumerable facts, relative links inside the repository — and requires contributions to follow it. | [CONTRIBUTING.md#style](https://github.com/TokenJunction/valos-public/blob/main/CONTRIBUTING.md#style-for-markdown) |
| 23 | `coding_standards_enforced` | Unmet | The style is enforced by review, not by a tool. CI runs the link, secret and badge-count checks but no Markdown linter, so a style violation can be merged if a reviewer misses it. Wiring `markdownlint-cli2` into the existing workflow is a Q1 roadmap item. | [ROADMAP.md#now](https://github.com/TokenJunction/valos-public/blob/main/ROADMAP.md#now-2027-q1) |
| 24 | `build_standard_variables` | N/A | No native binaries are produced and there is no build system, so there are no compiler or linker variables to honour. | — |
| 25 | `build_preserve_debug` | N/A | There is no build or installation system; the documents are the artefacts. | — |
| 26 | `build_non_recursive` | N/A | There is no build system and no subdirectory builds. | — |
| 27 | `build_repeatable` | N/A | Nothing is compiled or generated. A release archive is produced with `git archive` from a tag, which is byte-identical for a given commit and is checksummed. | [RELEASING.md#checksums](https://github.com/TokenJunction/valos-public/blob/main/RELEASING.md#4-checksums) |
| 28 | `installation_common` | N/A | Nothing is installed: the repository is read, cloned or downloaded. There is no package, service or binary to install or uninstall. | — |
| 29 | `installation_standard_variables` | N/A | There is no installation system, so `DESTDIR` and similar conventions do not apply. | — |
| 30 | `installation_development_quick` | N/A | There is nothing to install for development either: a contributor needs Node 18 or later and no packages, because the checks use only the Node standard library. | [README.md#verifying](https://github.com/TokenJunction/valos-public/blob/main/README.md#verifying-this-repository) |
| 31 | `external_dependencies` | N/A | The repository declares no dependencies. `DEPENDENCY_POLICY.md` records the rule that produced that state, and any future dependency must appear in a manifest and a notices file. | [DEPENDENCY_POLICY.md](https://github.com/TokenJunction/valos-public/blob/main/DEPENDENCY_POLICY.md) |
| 32 | `dependency_monitoring` | N/A | There are no dependencies in this repository to monitor. For the repositories that do have them, the policy records that Semgrep runs in GitLab CI and Dependabot runs on GitHub, and it states the limits of both. | [DEPENDENCY_POLICY.md#watch](https://github.com/TokenJunction/valos-public/blob/main/DEPENDENCY_POLICY.md#how-we-keep-watch) |
| 33 | `updateable_reused_components` | N/A | No externally-maintained component is reused here, so there is nothing to identify or update. | — |
| 34 | `interfaces_current` | N/A | The repository has no technology stack and no deprecated API surface of its own; the interface it documents is versioned by release tag. | — |
| 35 | `automated_integration_testing` | Unmet | `.github/workflows/docs-check.yml` defines three checks for every push to `main` and every pull request — link and anchor resolution, a secret/internal-host/address scan, and consistency of this answer sheet — but no job has ever started: the check run on `main` carries the annotation "The job was not started because your account is locked due to a billing issue". So there is no automated report yet, only a committed workflow and three checks that pass when run locally under Node 20 and Node 24. Nothing more is claimed. | [docs-check.yml](https://github.com/TokenJunction/valos-public/blob/main/.github/workflows/docs-check.yml) |
| 36 | `regression_tests_added50` | N/A | No software bugs are fixed in this repository. A documentation defect is fixed by correcting the document and, when the defect was mechanical, by adding the check that would have caught it — the link and secret scans exist for exactly that reason. | [CONTRIBUTING.md#what-we-accept](https://github.com/TokenJunction/valos-public/blob/main/CONTRIBUTING.md#what-we-accept) |
| 37 | `test_statement_coverage80` | N/A | There are no statements to cover: the repository holds documents and three small scripts, and no coverage tool is configured or claimed. | — |
| 38 | `test_policy_mandated` | N/A | No software functionality is added to this repository, so there is no new code for a test policy to cover. The three checks are the repository's regression net. | [README.md#verifying](https://github.com/TokenJunction/valos-public/blob/main/README.md#verifying-this-repository) |
| 39 | `tests_documented_added` | N/A | For the same reason: the instructions for change proposals ask for a passing check, not for a new test, because no software is produced here. | [CONTRIBUTING.md#what-we-accept](https://github.com/TokenJunction/valos-public/blob/main/CONTRIBUTING.md#what-we-accept) |
| 40 | `warnings_strict` | N/A | Nothing is compiled, so there are no compiler warnings to configure or treat as errors. | — |
| 41 | `implement_secure_design` | N/A | The repository produces no software, so there is no implementation to apply design principles to. The principles it applies to its own process — least privilege, fail closed, minimised surface, defence in depth — are recorded in the threat model. | [THREAT_MODEL.md#design](https://github.com/TokenJunction/valos-public/blob/main/THREAT_MODEL.md#6-secure-design-principles-applied-here) |
| 42 | `crypto_weaknesses` | N/A | The repository implements no cryptography and selects no algorithms. The only hash it names is SHA-256, for release checksums. | — |
| 43 | `crypto_algorithm_agility` | N/A | No cryptographic algorithm is chosen or used by this repository, so there is nothing to be agile about. | — |
| 44 | `crypto_credential_agility` | N/A | The repository processes no authentication credentials and no private keys. When a release key exists, the process requires it to live outside the repository and outside CI. | [RELEASING.md#signing](https://github.com/TokenJunction/valos-public/blob/main/RELEASING.md#5-signing-not-yet-in-force) |
| 45 | `crypto_used_network` | N/A | The repository ships no network code. The documents instruct readers to use HTTPS URLs, and no insecure protocol is suggested anywhere. | — |
| 46 | `crypto_tls12` | N/A | No TLS is implemented or configured by this repository. | — |
| 47 | `crypto_certificate_verification` | N/A | No TLS client or server is implemented by this repository, so there is no certificate verification to configure. | — |
| 48 | `crypto_verification_private` | N/A | No HTTP headers carrying private information are sent by any code in this repository. | — |
| 49 | `signed_releases` | Unmet | No signing key exists and no release has been signed. `RELEASING.md` says so in its first paragraph, documents both the GPG and the keyless Sigstore paths, gives the exact commands, and requires an unsigned release to be labelled unsigned. A SHA-256 checksum file is published, but a checksum proves integrity, not authorship. Nothing here is described as signed. | [RELEASING.md](https://github.com/TokenJunction/valos-public/blob/main/RELEASING.md) |
| 50 | `version_tags_signed` | Unmet | Tags are annotated, not signed, for the same reason: there is no key. The release instructions forbid using `-s` before a public key is published, because an unverifiable signature is worse than a clearly unsigned tag. | [RELEASING.md](https://github.com/TokenJunction/valos-public/blob/main/RELEASING.md) |
| 51 | `input_validation` | N/A | The repository processes no untrusted input at runtime; its inputs are pull requests, which are validated by review and by the three checks rather than by an allowlist in code. | — |
| 52 | `hardening` | N/A | No software is produced, so there is nothing to harden. The workflow deliberately holds no secrets and requests no write scope, which is the equivalent posture for the automation that does exist. | [docs-check.yml](https://github.com/TokenJunction/valos-public/blob/main/.github/workflows/docs-check.yml) |
| 53 | `assurance_case` | Met | `THREAT_MODEL.md` is the assurance case: assets, actors, explicit trust boundaries, entry points with the mitigation and who enforces it, the secure design principles applied, the known weaknesses and accepted risks, and the out-of-scope list. It is written to be falsifiable and says where a mitigation is a person rather than a machine. | [THREAT_MODEL.md](https://github.com/TokenJunction/valos-public/blob/main/THREAT_MODEL.md) |
| 54 | `static_analysis_common_vulnerabilities` | Unmet | No static analyser runs over this repository's three Node scripts. A FLOSS tool exists for the language, so this cannot be claimed as N/A. Semgrep runs in GitLab CI for the implementation repositories but does not cover this one. | [DEPENDENCY_POLICY.md#watch](https://github.com/TokenJunction/valos-public/blob/main/DEPENDENCY_POLICY.md#how-we-keep-watch) |
| 55 | `dynamic_analysis_unsafe` | N/A | No memory-unsafe language is used anywhere in this repository; there is no native code, no fuzzing target and no scanner to point at. | — |

**Totals: 14 met, 9 unmet, 32 not applicable — 55 criteria.**

## Gaps

Concrete work, in the order that unblocks the most. Nothing here is a wish: each
item names the artefact that will exist when it is done.

| Gap | Criteria | Work needed | Owner |
| --- | --- | --- | --- |
| **G1. Passing badge not filed** | `achieve_passing` | The owner signs in to bestpractices.dev with GitHub, creates the project for `TokenJunction/valos-public`, answers the passing-level questions, and posts the badge URL back here. This is the prerequisite for every other answer and it needs a human sign-in. | Owner |
| **G2. No signing key** | `signed_releases`, `version_tags_signed` | Generate the release key (or enable keyless Sigstore signing in the release workflow), publish `RELEASE-KEY.asc` in the repository, cut the first signed tag and signed checksum file, then update this sheet and the notice at the top of `RELEASING.md`. | Owner |
| **G3. Single maintainer** | `access_continuity`, `bus_factor` | Add a second person with repository admin and release rights, list them in `GOVERNANCE.md#roles`, have them cut one release, and record that release in the notes. The second person also needs to be able to open advisories and publish them. | Owner |
| **G4. No runnable quick start** | `documentation_quick_start` | Publish the queue client and its tests in this repository under the repository licence, with no private imports, plus a worked example that CI executes against a stub server. The README section then stops saying "not published yet". | Maintainer |
| **G5. Style not machine-enforced** | `coding_standards_enforced` | Add `markdownlint-cli2` (or an equivalent) with a committed configuration to `docs-check.yml`, fix the existing violations it finds, and make a failing lint block a merge. | Maintainer |
| **G6. No static analysis of the scripts** | `static_analysis_common_vulnerabilities` | Run Semgrep with its JavaScript ruleset over `scripts/` in the same workflow, pin the ruleset version, and fail the job on a finding. | Maintainer |
| **G7. CI never runs** | `automated_integration_testing` | Resolve the account's billing lock, or run the workflow somewhere jobs can start, then confirm a green run of `docs-check` on `main` and link the run here. The checks themselves already pass locally, under both Node 20 and Node 24. | Owner |

Two further items would make the sheet stronger but are not counted as gaps
because no criterion depends on them: automating the DCO check, and an
accessibility audit of the rendered pages.

## What is needed from the owner

Gaps G1, G2, G3 and G7 cannot be closed by an automated change. They need a person
with the GitHub account and the legal authority: a sign-in to the badge
application, a key decision (or a Sigstore decision) with the key generated and
its public half published, a second named maintainer, and GitHub Actions able to
start a job on this account. Until those four are done, this project is honestly
**not** eligible for silver, whatever the rest of the table says.
