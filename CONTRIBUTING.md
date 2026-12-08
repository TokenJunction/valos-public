# Contributing to ValOS public documents

Thanks for reading this far. This repository holds public interface descriptions
and project process documents, and it is meant to be improved by people outside
the company — a wrong schema, an unclear guarantee, or a stale process page is a
real bug.

## Before you start

- **Small fix** (typo, broken link, unclear sentence): open a pull request
  directly. No issue needed.
- **Anything else** — a new document, a changed interface description, a change
  to a policy or a guarantee — **open an issue first** and wait for a maintainer
  to agree on the shape. It is cheaper for everyone than a rejected pull
  request, and it gives the change a place to be discussed in public.
- **A security problem**: stop, and follow [SECURITY.md](SECURITY.md). Never
  open a public issue or pull request for a vulnerability.

## What we accept

A contribution is acceptable when all of the following are true. This list is
the requirement, not a formality — a pull request that fails it is closed with a
reason rather than merged.

1. **It belongs in public.** Nothing from the out-of-scope list in the
   [README](README.md#what-is-in-this-repository-and-what-is-not): no
   credentials, keys or tokens; no internal hostnames, private addresses or
   deployment topology; no customer names or customer-derived material; no
   private algorithms or implementation source.
2. **It is about this repository.** The public interface, the schemas, or the
   project's process. Product features and product bugs belong with the product,
   not here.
3. **It is true, and the evidence is citable.** If you describe a guarantee,
   name the mechanism that provides it. Do not document an intention as if it
   were behaviour.
4. **It is self-contained.** A reader arriving from a search engine should not
   need an account, a token or a private document to understand the page.
5. **It follows the style below**, and `node scripts/check-links.mjs`,
   `node scripts/check-secrets.mjs` and `node scripts/check-badge-counts.mjs`
   pass.
6. **You sign off your commits** (see below) and you are legally allowed to
   contribute the text.

## Sign-off (Developer Certificate of Origin)

Every commit must carry a `Signed-off-by` line. It is your statement that you
wrote the contribution, or have the right to submit it, under the project's
license — the [Developer Certificate of Origin 1.1](https://developercertificate.org/).

```bash
git commit -s -m "docs: clarify the tick verb's scope"
```

That produces:

```text
Signed-off-by: Your Name <you@example.com>
```

Use your real name and a reachable address. We do not merge commits without a
sign-off, and we will ask you to amend rather than merge with one added for you.
(`git commit --amend -s` adds it to the last commit; `git rebase --signoff main`
adds it across a branch.) There is no CLA to sign.

## Branch and commit style

`main` is the only long-lived branch and it is always releasable.

| Change | Branch name |
| --- | --- |
| Documentation fix or new page | `docs/<short-slug>` |
| Correction to an interface or schema description | `spec/<short-slug>` |
| Process, governance or policy change | `process/<short-slug>` |

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/):
`type(scope): summary` in the imperative mood, lowercase, no trailing full stop,
72 characters or fewer in the subject. Types we use: `docs`, `spec`, `process`,
`fix`, `chore`.

```text
docs(security): state the 14-day triage window explicitly
spec(queue): correct the confirm requirement for write verbs
process(governance): add the release-manager role
```

The body explains **why** the change is needed, not what the diff does. Reference
the issue it closes: `Closes #12`. One logical change per commit; a pull request
may hold several commits if each stands alone, and is squash-merged otherwise.

## What a good pull request looks like

- **Title** is a Conventional Commit subject; it becomes the squash commit.
- **Body** has three short parts: what changed, why, and how you checked it. If
  you could not check something, say so — that is useful information, not a
  weakness.
- **Scope** is one change. Unrelated tidy-ups go in their own pull request.
- **Links** are relative for files in this repository and absolute for anywhere
  else, and they resolve. Run the link check before you push.
- **Claims** are verifiable. "The queue refuses unknown verbs with HTTP 404" is
  reviewable; "the queue is robust" is not.
- **Screenshots and personal data** are not needed and are usually a reason to
  ask you to remove them.
- **Draft pull requests** are welcome. Mark one ready when you want review.

## Review, and how long we take

One maintainer reviews. The review looks at the requirements list above, the
style, and whether the change is true; it is not a popularity contest and not a
line-by-line rewrite of your voice.

These are commitments, not aspirations:

| Event | Commitment |
| --- | --- |
| New issue is triaged (labelled, or a question asked) | within **5 business days** |
| New pull request gets a first review | within **5 business days** |
| A review you have addressed gets a re-review | within **5 business days** |
| Anything labelled `security` | **14 calendar days** to acknowledge and triage — see [SECURITY.md](SECURITY.md) |
| A release is cut after a merge that changes the interface | within **10 business days** |

Public holidays and holidays taken by a single-maintainer project are the honest
exception; the maintainer says so in the issue thread when it happens. If a
thread has gone quiet past these windows, comment on it — that is not rude, it
is the reminder mechanism.

**Review outcomes** are one of: *approved and merged*, *approved with nits*
(you may merge after them), *changes requested* (with the reason), or *declined*
(with the reason, and usually a pointer to where the change does belong). We do
not merge silently and we do not leave a pull request without an answer.

## Style for Markdown

- One `#` H1 per file, matching the file's purpose. Headings are sentence case,
  ATX style (`## Like this`), and do not skip levels.
- Soft-wrap prose near 90 columns; do not hard-wrap inside a link or a code
  span.
- Fenced code blocks always declare a language (`bash`, `js`, `json`, `text`).
- Tables for enumerable facts; prose for reasoning.
- Spell out an acronym the first time it appears on a page.
- Prefer a relative link (`SECURITY.md`, `docs/openssf-silver.md`) for a file in
  this repository, and a full URL otherwise.
- No emoji as structural markers, no colour-only meaning, no images that carry
  information without alt text — the documents must survive a screen reader and
  a plain-text reader.

## Where changes are announced

Merged changes to an interface description are noted in the next release's
release notes. Process changes are announced in
[Discussions](https://github.com/TokenJunction/valos-public/discussions). Watch
the repository if you want either.

## Code of conduct

By taking part you agree to [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Reports go
to the contact named there and are handled privately.
