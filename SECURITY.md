# Security policy

## Supported versions

This repository publishes documents, not software. The supported version is the
latest release tag on `main`; older tags remain readable and citable but are not
corrected. If a document is wrong, the fix lands in a new release and the
superseded tag says so in its release notes.

| Version | Supported |
| --- | --- |
| latest `v0.x` release | Yes |
| any earlier tag | No — cite it, do not rely on it |

The ValOS product implementation has its own supported versions and its own
lifecycle. They are not described here because this repository does not ship it.

## Reporting a vulnerability

**Please report privately. Do not open a public issue, pull request or
discussion for a security problem.**

1. **GitHub private advisory — preferred.** Open
   <https://github.com/TokenJunction/valos-public/security/advisories/new>.
   It is private between you and the maintainer, it keeps the report attached to
   the repository, and it gives us a place to prepare a fix and a published
   advisory together. If the form is unavailable, use email.
2. **Email — fallback.** Write to **keene.jos@gmail.com** with `SECURITY` in the
   subject line. Plain text is fine. If you want to encrypt, say so in a first
   message that contains no details and we will exchange a key; encryption is
   welcome but never required, and an unencrypted report is not treated as less
   serious.

A useful report says what you did, what happened, what you expected, and how
someone else could repeat it. A proof of concept helps but is not required.
If you are unsure whether something is in scope, report it — we would rather
triage a report twice than never see it.

## What we commit to

- **Acknowledgement and triage within 14 calendar days** of a report reaching us,
  including a first judgement of severity and whether it is in scope. If we are
  late, that is a failure on our side; a reminder is fair.
- **A private fix first.** We reproduce, fix, and only then publish, so that
  nobody is exposed by our own disclosure timing.
- **Credit by name** — or anonymously if you prefer, and we will not argue with
  the choice.
- **A published advisory** for anything that affects users, in the repository's
  security advisories, describing the affected versions and what to do.
- **Coordination on timing.** We aim to disclose within 90 days of the report,
  sooner if a fix is out, later only if a fix genuinely is not ready and we have
  told you why.
- **Honesty about the outcome.** If we decide a report is not a vulnerability, we
  say why, in writing, rather than closing it quietly.

## What we will not do

- **No bounty.** There is no monetary reward, no swag budget and no promise of
  payment for any report. This is a statement of fact, not a negotiating
  position: do not spend money on research expecting a payout.
- **No legal threat for good-faith research.** We will not pursue a report made
  in good faith under this policy. Stay within the scope below and do not touch
  other people's data.
- **No guarantee of a fix date.** We commit to acknowledgement, triage and
  coordination; we do not promise that a fix lands in a particular number of
  days.
- **No PGP requirement, no special portal, no NDA** before we will read a report.
- **No public bug tracker for vulnerabilities**, and we will not discuss an
  unfixed issue in public even if you open it there first.

## Scope

In scope for this repository:

- Anything in this repository that leaks a credential, key, token, internal
  hostname, private address, deployment detail, customer name or private
  algorithm.
- A document that states a security guarantee the system does not provide.
- A link, script or CI configuration in this repository that could be used to
  attack a reader, a contributor or the project's automation.

Out of scope here, and where to take it instead:

- **The ValOS product or the hosted service.** Report it to the same address if
  you have no other channel, and we will route it internally — but this
  repository cannot fix it, so the advisory will not be published here.
- **Third-party services** (GitHub itself, a model provider, a CDN). Report to
  that provider; tell us only if the issue affects ValOS users specifically.
- **Findings that need a compromised device, a leaked maintainer credential, or
  physical access.**
- **Volumetric denial of service, spam, or social engineering.**
- **Automated scanner output with no demonstrated impact.**

[THREAT_MODEL.md](THREAT_MODEL.md) describes the assets, actors, entry points
and mitigations this policy is built on, and repeats the out-of-scope list in
more detail.
