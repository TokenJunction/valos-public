# Dependency policy

This repository has **no runtime dependencies**. It is Markdown, one licence
file, three Node scripts that use only the Node standard library, and one CI
workflow. That is a deliberate position, not an accident: a documentation
repository that pulls in a toolchain is a repository that breaks for reasons
unrelated to its documents.

The policy below covers (a) the rule for this repository and (b) how the project
as a whole chooses and maintains dependencies in the repositories that do have
them.

## Choosing a dependency

A new dependency — a package, a service, a GitHub Action, a generator — is
accepted only when all of the following hold, and the pull request states them:

1. **A written reason.** What it does, why the standard library or the platform
   cannot do it, and what happens if it disappears. "It is popular" is not a
   reason.
2. **A licence we can live with.** Permissive licences (MIT, Apache-2.0, BSD,
   ISC) are fine. Copyleft obligations are considered case by case. Anything
   unlicensed, or with a custom non-OSI licence, is refused. The licence is
   recorded in `THIRD_PARTY_NOTICES` when the dependency ships.
3. **Evidence of maintenance.** A release in the last 18 months, a public issue
   tracker that gets answers, and more than one person with commit rights.
4. **A security history we checked.** No unpatched advisory in a version we would
   use, and a way to report a vulnerability upstream.
5. **A size and surface we can justify.** For a GitHub Action, that means a
   pinned major version and, where practical, a commit SHA. For a package, that
   means the dependency count it drags in is acceptable.
6. **A way out.** It is used behind a small adapter, or it is trivially
   replaceable, or the pull request explains why neither is possible.

For this repository there is a seventh, harder rule: **a dependency that would
need a token, a network call at build time, or write access to anything is
refused outright.** The documents must build from a clean checkout with no
credentials.

## Adding one

1. Open an issue naming the dependency and answering the six points above.
2. Wait for a maintainer's agreement before writing the pull request.
3. The pull request adds the dependency, the lockfile change, and the
   `THIRD_PARTY_NOTICES` entry in one commit.
4. Pin it: exact version for a package, major version plus a comment for an
   Action. No floating ranges in a repository whose output people cite.

## Updating

- **Security updates** are applied as soon as they are available and a check
  passes — same day, not next sprint. A fix that breaks a document is still a
  fix; the document is corrected.
- **Routine updates** are batched, reviewed like any other change, and land in a
  `PATCH` release if they alter nothing a reader can see.
- **A major-version bump** of a dependency gets its own pull request and a line
  in the release notes, because it is the change most likely to alter output.
- **Nothing is updated just to be current.** An update that changes a document's
  rendered output is a content change and is reviewed as one.

## How we keep watch

The project uses two complementary mechanisms, both of which run outside this
repository because this repository has nothing to scan:

- **Semgrep, in GitLab CI.** A Semgrep ruleset runs on the implementation
  repositories' merge requests, looking for common vulnerability patterns in the
  languages we actually write. It is a gate on the change, not a scheduled scan.
- **Dependabot, on GitHub.** Dependabot watches the dependency manifests in the
  GitHub-hosted repositories and opens update pull requests, which get the same
  review as a human's.

Neither covers a Markdown-only repository, so this one has its own three checks
in `.github/workflows/docs-check.yml` instead: link resolution, a secret and
internal-host scan, and a consistency check on
[docs/openssf-silver.md](docs/openssf-silver.md). The secret scan is the
equivalent control here — it is what stops a credential or an internal hostname
reaching a public document. The workflow is committed and configured for every
push; GitHub Actions currently refuses to start jobs on this account (a billing
lock), so in practice those checks are run locally before a push, and that gap is
recorded in the answer sheet.

**Known limitation.** These mechanisms report; they do not prove. A green
Dependabot dashboard means the manifests are current, not that the code is safe,
and Semgrep's ruleset is a finite list of patterns. Neither is a substitute for
review, and neither is described as one in our security documents.

## Removing a dependency

If a dependency stops being maintained, gets abandoned, or reports a
vulnerability we cannot wait out, it is removed or replaced rather than tolerated.
Removal follows the same review path as addition, and the
`THIRD_PARTY_NOTICES` entry is deleted with it.

## Transitive dependencies

A transitive dependency is still a dependency. For this reason, the rule for
packages is the same whether they are declared or pulled in: if a lockfile entry
changes, the change is visible in the diff and gets reviewed. A package that
silently adds twenty transitive packages is judged on those twenty, not on its
own description.
