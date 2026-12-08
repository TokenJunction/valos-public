# Roadmap

This is what the public repository intends to do for the next twelve months —
from December 2026 through November 2027 — and, just as importantly, what it
intends not to do. It is a plan, not a promise of dates, and it is updated when
reality changes rather than left to rot.

Quarters are calendar quarters. Every item names the thing that will be true when
it is done.

## Now: 2027 Q1

| Item | Done when |
| --- | --- |
| **Publish the SDK client here** | The queue client and its tests live in this repository under a permissive licence, with no private imports, and `README.md` runs end to end against a test server. |
| **Publish machine-readable schemas** | `schemas/` holds JSON Schema for every request, response and refusal code the interface documents, and the documents are generated from or checked against them. |
| **Earn the OpenSSF passing badge** | An application exists at bestpractices.dev for this repository, and the badge is linked from the README. |
| **Enforce the style automatically** | A Markdown linter runs in CI next to the link, secret and badge-count checks, and a failing lint blocks a merge. |

## Next: 2027 Q2

| Item | Done when |
| --- | --- |
| **File the silver application** | Every criterion in [docs/openssf-silver.md](docs/openssf-silver.md) is answered with evidence that resolves, and the remaining unmet items are closed or explicitly accepted. |
| **A second maintainer** | A named person other than the Owner has repository admin and release rights, is listed in [GOVERNANCE.md](GOVERNANCE.md), and has cut at least one release. |
| **Signing keys in place** | A release key exists, its public half is published in this repository, and the first signed tag and signed checksum file are verifiable with the commands in [RELEASING.md](RELEASING.md). |
| **An interface changelog** | Every change to a documented verb, shape or refusal code appears in `CHANGELOG.md` with the version it landed in. |

## Later: 2027 Q3 and Q4

| Item | Done when |
| --- | --- |
| **Versioned interface documentation** | Each release's interface description is readable at its tag, and a reader can diff two versions without reading git history. |
| **A worked integration example** | A small, runnable example outside the SDK — a script or a page — shows the full path from a request to a result and back, and runs in CI. |
| **Accessibility review of the rendered documents** | The rendered pages pass an automated accessibility check and a manual pass of headings, link text and contrast, with the result recorded in this repository. |
| **Continuity rehearsal** | The second maintainer cuts a release and publishes an advisory unaided, and the runbook is corrected from what went wrong. |

## What we intend not to do

Saying no is part of a roadmap. These are out of scope for this repository for
the foreseeable future, and a pull request that assumes otherwise will be
declined with a pointer here:

- **Publish the product implementation.** The ValOS implementation stays private
  and proprietary. This repository describes its public interface; it does not
  contain it, and "open-sourcing the core" is not on this roadmap.
- **Host anything.** This repository is documents. There is no service, no
  endpoint and no demo deployment here, and no plan to add one.
- **Publish deployment topology, internal hostnames, credentials or customer
  data.** Not later, not partially.
- **Run a bounty programme.** See [SECURITY.md](SECURITY.md#what-we-will-not-do).
- **Offer support contracts, SLAs or certification claims** from this
  repository. The support commitments that do exist are the response windows in
  [CONTRIBUTING.md](CONTRIBUTING.md#review-and-how-long-we-take) and
  [SECURITY.md](SECURITY.md), and nothing more.
- **Translate the documents** in the next year. If that changes, this line
  changes first.
- **Accept a change to a published guarantee** without the Owner's explicit
  approval, which is the rule in [GOVERNANCE.md](GOVERNANCE.md#how-decisions-are-made).

## Closing the governance gap

Two roadmap items above — a second maintainer and signing keys — are the ones
that turn the two unmet governance criteria in
[docs/openssf-silver.md](docs/openssf-silver.md) into met ones. They are listed
first in Q2 for that reason: the OpenSSF silver badge cannot honestly be claimed
while one person holds every key and no signed release exists.

## How this roadmap changes

Open an issue with the change and the reason. Additions to "what we intend not to
do" need the Owner's explicit approval under the governance rules; anything else
follows the normal review path in [CONTRIBUTING.md](CONTRIBUTING.md).
