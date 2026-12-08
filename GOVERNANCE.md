# Governance

This document says who decides what, how a decision is made, and how the project
keeps running if a person cannot. It is deliberately short: the project is small
and a governance document that describes a committee nobody has met is worse
than none.

## Roles

| Role | Who | Responsibilities |
| --- | --- | --- |
| **Owner** | J Keene (Token Junction LLC), `@TokenJunction` on GitHub | Final decision-maker. Holds the repository, the release signing authority and the legal rights to the name. Cuts releases. Appoints and removes maintainers. |
| **Maintainer** | Currently the Owner, and nobody else — this is a known single-maintainer project, see [the gap](#known-gap-single-maintainer) | Triages issues within the published windows, reviews and merges pull requests, keeps the documents true, cuts releases, owns the security process in [SECURITY.md](SECURITY.md). |
| **Reviewer** | Any maintainer, plus anyone the Owner invites for a specific pull request | Reviews a change on its merits against [CONTRIBUTING.md](CONTRIBUTING.md#what-we-accept). A reviewer's approval is advice to a maintainer; only a maintainer merges. |
| **Contributor** | Anyone whose pull request is merged | Proposes and authors changes, signs off commits, responds to review. No ongoing obligation. |
| **Reporter** | Anyone who files an issue or a vulnerability report | Describes the problem. Receives the response times in [CONTRIBUTING.md](CONTRIBUTING.md#review-and-how-long-we-take) and [SECURITY.md](SECURITY.md). |

Everyone, in every role, is bound by [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## How decisions are made

**Lazy consensus, with an owner of last resort.**

1. Anyone opens an issue describing the change and the reason.
2. If nobody objects with a substantive reason within **7 calendar days**, the
   change may proceed. Silence is consent for small things; it is not consent
   for a change to a guarantee, a policy or this document.
3. Changes to a **published guarantee, a security policy, this document, or the
   licence** need an explicit approval from the Owner, not silence.
4. The Owner breaks ties and can decline any change, with a written reason.

Decisions are recorded where they happen — in the issue or the pull request —
not in a private channel. A verbal agreement that never appears in the
repository has not happened.

**What is not decided here.** The product's implementation, its pricing, its
customers and its roadmap are decided by Token Junction LLC and are out of scope
for this repository; see [ROADMAP.md](ROADMAP.md) for what that means in
practice.

**Changing this document.** Open a pull request with the `process/` branch
prefix, leave it open for at least 7 days for comment, and merge only with the
Owner's explicit approval.

## How releases are cut

A release is a versioned, tagged snapshot of these documents, cut by the Owner
or by a maintainer the Owner has delegated to. The full procedure, the tags, the
checksums and the signing commands are in [RELEASING.md](RELEASING.md).

- **Who may cut:** the Owner. Delegation is recorded in the release notes of the
  first release cut under it.
- **When:** within 10 business days of a merged change that alters an interface
  description or a guarantee; otherwise batched monthly.
- **What blocks a release:** a failing `scripts/check-*.mjs` check, an open
  security report that the release would affect, or missing signing material —
  in which case the release is not cut rather than cut unsigned and described as
  signed.

## Removal of a maintainer, and disputes

A maintainer who stops responding for 90 days, or who breaches the code of
conduct, may be removed by the Owner. A contributor who breaches the code of
conduct is handled under the enforcement ladder in
[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md#enforcement-guidelines).

If you disagree with a decision, say so in the issue thread with the reason.
If that does not resolve it, ask the Owner for a written ruling; the ruling is
posted in the thread. There is no appeal beyond that, and there is no arbitrator
— this is a small project, and the honest description of its governance is that
one person has the final word and has to defend it in public.

## Known gap: single maintainer

At the date of the latest release, this project has **one person** with commit
and release rights. That means:

- The bus factor is **1**, not the 2 the OpenSSF silver criteria look for.
- If the Owner is unavailable, issues and pull requests go unanswered past the
  published windows, and no release can be cut.

This is stated here rather than glossed over. The work needed to close it — a
second maintainer with repository admin, and a documented custody arrangement for
the release key — is tracked in [ROADMAP.md](ROADMAP.md#closing-the-governance-gap)
and recorded as an unmet criterion in
[docs/openssf-silver.md](docs/openssf-silver.md).

## Continuity

Ownership of the repository, the domain and the marks rests with Token Junction
LLC, so the legal entity outlives any individual's participation. Operational
continuity — that a named second person can merge and release within a week of
the Owner becoming unavailable — is **not** yet in place. See the gap above.
