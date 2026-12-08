# ValOS — public interface and project documents

ValOS (also written **ValhallaOS**) is an AI-cloud operating system that you talk
to. You describe an outcome. A coordinator called **Zeus** decides what the
current policy allows, picks an eligible model or worker that can do the work,
and returns an answer together with a record of what happened. Models, queues
and workers are replaceable adapters behind stable interfaces, so the product is
not tied to one vendor, one model or one cloud.

This repository is the public, citable surface of that project. It is the place
to read the interface contract, the schemas, and the way the project is run.
It is deliberately *not* the product.

## What is in this repository, and what is not

**In scope**

- The public interface contract: the task-queue surface (verb names, request and
  response shapes, refusal codes) and the guarantees that go with it.
- Schemas and interface descriptions that a client, an integrator or a security
  reviewer can rely on.
- The project's process documents: contribution, review, release, dependency,
  security and governance policy, the roadmap, and the threat model.

**Out of scope — and it must stay that way**

- Any credential, key, token or signing material.
- Internal hostnames, private network addresses, deployment topology, account
  identifiers, or infrastructure configuration.
- Customer data, customer names, or anything derived from a customer's use.
- Private algorithms, ranking logic, model prompts, or the implementation source
  of the product.

If you find something in this repository that belongs in the list above, treat
it as a security issue and report it privately — see [SECURITY.md](SECURITY.md).
Do not open a public issue for it.

## Status

Pre-1.0. This repository contains documentation and interface descriptions and
**no software**: there is no build, no install step and no runtime dependency.
Every release here is a versioned snapshot of the documents, so the copy you
cite stays readable at its tag. See [ROADMAP.md](ROADMAP.md) for what is planned
and [RELEASING.md](RELEASING.md) for how a snapshot is cut.

## Where the docs live

| Document | What it answers |
| --- | --- |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to file an issue, propose a change, branch, commit, and what a good pull request looks like — plus the response times we commit to. |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | The behaviour we expect of each other, and how to report a problem. |
| [SECURITY.md](SECURITY.md) | How to report a vulnerability privately, what we will and will not do, and the supported versions. |
| [GOVERNANCE.md](GOVERNANCE.md) | Who decides what, which roles exist, and how a decision is made. |
| [ROADMAP.md](ROADMAP.md) | What we intend to do — and not do — over the next year. |
| [RELEASING.md](RELEASING.md) | The signed release process, with checksums and the exact commands. |
| [DEPENDENCY_POLICY.md](DEPENDENCY_POLICY.md) | How a dependency is chosen, justified and kept current. |
| [THREAT_MODEL.md](THREAT_MODEL.md) | Assets, actors, entry points, trust boundaries, mitigations, and what is out of scope. |
| [docs/openssf-silver.md](docs/openssf-silver.md) | The OpenSSF Best Practices answer sheet: every Silver criterion, our honest answer, and the evidence URL. |

## Using the public SDK

The client for the task queue is one small object with four verbs plus a stream.
It talks to the ValOS API; the only thing that changes between environments is
the base URL. This is the contract the SDK implements, in full:

```text
catalog()                 the verbs this client ships with, from the local table
catalog({ live: true })   the same question asked of the server, to check the
                          deployment offers what the client ships with
enqueue(action, payload)  -> { task, traceparent }
status(taskId)            -> { task }
list({ limit })           -> { limit, tasks }
trace(taskId)             -> { task, audit }
tick({ limit })           server-side drain verbs; origin only
watch({ signal, onSnapshot, onTask, onError })
```

A call looks like this:

```js
// `createClient` ships in the SDK package. See "Availability" below.
const odin = createClient({
  baseUrl: 'https://valos.live',
  token: process.env.ODIN_TOKEN
});

const { task, traceparent } = await odin.enqueue('loki.search', { query: 'pgvector' });
const one = await odin.status(task.id);
```

`watch` keeps one stream open for you. The server closes each connection on its
own deadline and the client reconnects with a short backoff, so the caller sees a
continuous stream; only a task whose status, attempt count, lease or error
actually changed is re-sent. `reconnect: false` stops after the first connection
ends, which is what a test or a one-shot script wants.

Every call carries a W3C `traceparent` header, so a queue write started from a
script appears as a single trace across the coordinator, the origin and the
worker. Pass your own header to join an existing trace instead.

### What the client will not do

Every verb is checked against the executor's own capability table **before** a
request is made. The client is a second lock, not a way around the first: the
server enforces the same table. A prohibited verb is refused with
`ODIN_PROHIBITED_ACTION` (HTTP 403), an unknown one with `ODIN_UNKNOWN_ACTION`
(HTTP 404), and a write verb needs its own name echoed back as `confirm` before
it can be queued. There is no "call any URL" mode and there will not be one.

### Availability

The SDK client and the machine-readable schemas are **not published in this
repository yet**. [ROADMAP.md](ROADMAP.md) tracks that work. Until it lands, the
contract above is what you can read and cite here, and the implementation
repository stays private. Nothing on this page is a promise of availability,
latency or cost: a queue write can be delayed, retried or refused by policy.

## Verifying this repository

There is nothing to compile, but there are three checks, and
`.github/workflows/docs-check.yml` runs them on every push and pull request:

```bash
node scripts/check-links.mjs        # every internal link and heading anchor resolves
node scripts/check-secrets.mjs      # no key, token, internal host or address shape
node scripts/check-badge-counts.mjs # the OpenSSF answer sheet's totals add up
```

They need Node 18 or later and no packages. If a check fails on a document you
touched, fix the document.

One caveat, stated rather than hidden: as of 8 December 2026 GitHub Actions does
not start jobs on this account — GitHub reports the account as locked over a
billing issue — so the workflow is committed but has never executed. Until that
is resolved, run the three commands yourself; none of them needs the network. The
gap is tracked in [docs/openssf-silver.md](docs/openssf-silver.md#gaps).

## Contributing

Issues and discussions are open to everyone; pull requests are reviewed by a
maintainer. The short version: open an issue before a large change, sign off
your commits, keep one change per pull request, and expect a first response
within five business days. [CONTRIBUTING.md](CONTRIBUTING.md) has the detail and
the exact commitments.

## Reporting a security problem

Privately, through GitHub's private advisory form for this repository or by
email. [SECURITY.md](SECURITY.md) explains both, the fourteen-day
acknowledgement and triage window, and what we will and will not do. There is no
bounty.

## Status and achievements

No badge or award has been granted to this project yet. When one is, it is
linked here — and this paragraph is replaced within 48 hours of the award, as
the OpenSSF badge programme requires.

- OpenSSF Best Practices: not yet awarded. The application is prepared in
  [docs/openssf-silver.md](docs/openssf-silver.md).

## License

The documents in this repository are licensed under the MIT License; see
[LICENSE](LICENSE). The ValOS product implementation is separate, private and
proprietary, and nothing here grants any right to it. ValOS and ValhallaOS are
marks of Token Junction LLC.
