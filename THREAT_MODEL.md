# Threat model

This is the threat model for **this repository** — `TokenJunction/valos-public` —
and it doubles as the project's assurance case: what we are protecting, who could
attack it, where the boundaries are, and why the mitigations we claim are the ones
we actually have.

It is written to be falsifiable. Where a mitigation is a policy enforced by a
person rather than a machine, it says so.

## 1. Scope

**In scope:** the public documents, their integrity and truthfulness; the
repository's contribution path; its release artefacts; the maintainers'
GitHub identities as they are used here.

**Out of scope:** the runtime security of the ValOS product, the hosted service,
customer data, and the private implementation repository. Those are governed by
their own documents and are not described here. A report about them reaches the
right team through [SECURITY.md](SECURITY.md), but nothing in this repository can
fix them.

## 2. Assets

| Asset | Why it matters | Where it lives |
| --- | --- | --- |
| **Truthfulness of the interface contract** | People build clients against it. A wrong verb, shape or refusal code costs someone real time. | The documents in this repository |
| **Absence of secrets** | A single leaked key, token, internal hostname or customer name in a public commit is a permanent disclosure — git history is forever, mirrors exist, and search caches. | Every file, every commit |
| **Contributor and maintainer identity** | An impersonated maintainer can merge a change or publish a release. | GitHub accounts, commit metadata |
| **Release integrity** | A reader must be able to tell whether an artefact is the one the project published. | Tags, archives, checksums, signatures |
| **Project reputation and legal standing** | The marks, the licence and the out-of-scope promises are what let a stranger rely on this repository. | Repo metadata, `LICENSE`, `NOTICE`-equivalent statements |
| **Maintainer availability** | One person holds every key; losing them stops the project. | Human, not machine |

## 3. Actors

| Actor | Capability | Motivation |
| --- | --- | --- |
| **Drive-by contributor** | Can open an issue or a pull request with arbitrary text | Wants a fix, a citation, or attention |
| **Malicious contributor** | Same, plus social engineering of the reviewer | Slip a secret-shaped or misleading change past review; add a dependency that exfiltrates; get a link into a document that readers trust |
| **Supply-chain attacker** | Can publish a package, an Action version, or a typosquat that we might adopt | Code execution in our CI, or in a reader's build |
| **Scraper or archivist** | Reads everything, permanently | Not hostile by default, but it makes every disclosure irreversible |
| **Impersonator** | Can create a lookalike account, repository or site | Redirect a reader to a fake contract or a phishing page |
| **Automated scanner** | Submits low-quality reports at volume | Noise that hides a real report |
| **Insider** | Has legitimate access to the private implementation | Accidental over-disclosure into a public document |
| **Platform adversary** | Can compromise GitHub, a maintainer's device or a maintainer's token | Take over the repository entirely |

## 4. Trust boundaries

```text
  reader  ──►  github.com/TokenJunction/valos-public   ──►  release assets
                    │            │
                    │            └──► GitHub Actions (checks only, no secrets)
                    │
                    ▼
             maintainer's device  ──►  (nothing: no private key exists yet)

  private implementation repo  ──X──►  this repository      [hard boundary]
```

1. **Public / private boundary.** The private implementation and this repository
   share no credentials, no CI secrets and no automated sync. A document reaches
   here by a human copying prose, deliberately, with review. Nothing is mirrored
   automatically.
2. **Reader / content boundary.** Everything here is untrusted input to a reader:
   documents must not contain executable content, tracking pixels, or instructions
   that a reader's tooling could act on.
3. **Contributor / maintainer boundary.** A pull request crosses it only through a
   human review. See [CONTRIBUTING.md](CONTRIBUTING.md#review-and-how-long-we-take).
4. **CI / secrets boundary.** The workflow in this repository holds no secrets and
   requests no write scope. A compromised pull request gets the runner's default
   read token and nothing else.
5. **Identity boundary.** Commit identity is asserted by the
   `Signed-off-by` trailer ([CONTRIBUTING.md](CONTRIBUTING.md#sign-off-developer-certificate-of-origin)) and
   proven by nothing. Only a signed tag proves authorship of a release, and no
   signing key exists yet — see the gap in section 7.

## 5. Entry points and mitigations

| Entry point | Threat | Mitigation | Enforced by |
| --- | --- | --- | --- |
| Pull request | A secret, internal hostname or customer name is committed | `scripts/check-secrets.mjs` on every push and pull request once CI can start, and run locally before a push while it cannot; the out-of-scope list in [CONTRIBUTING.md](CONTRIBUTING.md#what-we-accept); human review | Machine + human |
| Pull request | A false guarantee or a plausible-looking wrong schema is merged | Requirements list; reviewer must be able to name the mechanism behind a claim | Human |
| Pull request | A dependency or Action is added that runs code in CI | [DEPENDENCY_POLICY.md](DEPENDENCY_POLICY.md); pinned versions; no secrets in the workflow to steal | Human |
| Issue or discussion | Spam, harassment, doxxing | [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) enforcement; GitHub's own controls | Human |
| Issue | A vulnerability report is filed in public | [SECURITY.md](SECURITY.md) asks for private reports; a public one is redirected and, if it is real, the public copy is minimised | Human |
| Security advisory | Report is dropped through neglect | 14-day acknowledgement and triage window, stated publicly and measurable | Human, with a public clock |
| Release | An artefact is swapped or corrupted in transit | SHA-256 checksum published beside the archive ([RELEASING.md](RELEASING.md#4-checksums)) | Machine |
| Release | The tag was created by someone other than a maintainer | Protected tag rules on GitHub; signed tags **not yet available** | Platform + gap |
| Commit metadata | An author claims an address or identity they do not own | DCO trailer is a statement, not proof; the project does not rely on it as proof | None (accepted risk) |
| Outbound link | A reader is sent to a lookalike or a page that later changes meaning | Links are to stable upstreams, reviewed on change; no link shorteners | Human |
| Maintainer account | Token theft, device compromise | GitHub 2FA on maintainer accounts; no personal access tokens with repo write stored in this repository | Platform + human |
| Automated scanner output | Noise triaged as signal, or a real report lost in the noise | Report quality bar in [SECURITY.md](SECURITY.md#scope); scanner dumps without impact are closed with a reason | Human |

## 6. Secure design principles applied here

This repository is small, so the principles are applied literally:

- **Least privilege.** The CI job has no secrets, no write scope, and runs three
  read-only scripts. The publish path is a human with a key, not an automation
  with a token.
- **Fail closed.** A failing check blocks a merge. A release with a failing
  check, an open security issue, or missing signing material is not cut
  ([GOVERNANCE.md](GOVERNANCE.md#how-releases-are-cut)).
- **Minimise attack surface.** No build step, no dependencies, no generated
  output, no executable content in the documents.
- **Defence in depth.** A secret has to survive the author, the CI scan, and the
  reviewer; a claim has to survive the reviewer and, later, a reader who checks
  it.
- **Keep it verifiable.** Every claim in [docs/openssf-silver.md](docs/openssf-silver.md)
  cites a URL in this repository, and the link check proves the URL resolves.
- **Be honest about the weak parts.** The gaps below are published rather than
  omitted, because a threat model that lists only mitigated risks is a
  marketing document.

## 7. Known weaknesses and accepted risk

| Weakness | Consequence | Status |
| --- | --- | --- |
| One maintainer, one set of keys | No merge or release if that person is unavailable; bus factor of 1 | Accepted for now, tracked in [ROADMAP.md](ROADMAP.md#closing-the-governance-gap) |
| No signing key, so no signed tag or release | A reader cannot cryptographically prove who cut a release; a checksum only proves integrity | **Open**, stated plainly in [RELEASING.md](RELEASING.md) |
| DCO trailer is unverified | A determined contributor can sign off work they had no right to submit; the project has no automated check | Accepted; copyright disputes are handled on report |
| Secret scanning is pattern-based | An unusual credential shape, or a secret split across lines, can pass | Accepted; review is the second control |
| CI cannot start on this account (billing lock) | The three checks do not run automatically, so review and a local run are the only gate | **Open**, listed in the answer sheet's gaps |
| GitHub is a single point of failure | Account or platform compromise defeats every control above | Accepted; it is the platform we are on |
| Documents are copied everywhere once read | A wrong claim, once quoted, cannot be recalled | Mitigated only by review and by correcting and releasing a fix |

## 8. Explicitly out of scope

- **Runtime security of the ValOS product and the hosted service.** Not described
  here, not fixable here.
- **Customer data and customer environments.** Never present in this repository.
- **Denial of service** against GitHub, the repository, or a reader's network.
- **Physical access**, compromised devices, or a maintainer acting maliciously.
- **Availability of third-party services** the documents link to.
- **Compliance attestations.** Nothing here is a SOC 2, ISO 27001 or similar
  claim, and no badge is claimed before it is awarded.
- **Bounties.** There is no reward programme; see
  [SECURITY.md](SECURITY.md#what-we-will-not-do).

## 9. How this document stays true

Reviewed at every release that changes an interface description, a policy, or the
repository's automation. If a mitigation in section 5 stops existing, that is a
defect in this document and in
[docs/openssf-silver.md](docs/openssf-silver.md), and both change in the same
pull request.
