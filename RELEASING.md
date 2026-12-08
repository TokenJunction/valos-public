# Releasing

This repository publishes documents. A release is a tagged snapshot of them, a
checksum file, and a signature over that file — in that order of certainty, which
matters, because the honest state of signing here is:

> **No signing key is configured for this repository as of 8 December 2026, and
> the first release (0.1.0) is prepared but not yet cut. Nothing in this
> repository has been cryptographically signed.**

That is a fact about the project, not a placeholder. The process below is the
process we will run; sections 4 and 5 are marked as **not yet in force** where
they depend on a key that does not exist. When the key exists, this paragraph is
deleted, the first signed tag is named here, and
[docs/openssf-silver.md](docs/openssf-silver.md) changes from unmet to met with
the tag URL as evidence. Until then nobody should describe a ValOS public release
as signed.

## 1. Preconditions

- [ ] You can push to `TokenJunction/valos-public` and create tags.
- [ ] `main` is green: `node scripts/check-links.mjs`,
      `node scripts/check-secrets.mjs` and `node scripts/check-badge-counts.mjs`
      all exit 0 on the commit you are about to tag.
- [ ] No open security advisory is affected by this release.
- [ ] You know the next version number (see section 2).
- [ ] If you intend to sign: `gpg --list-secret-keys` shows the release key and
      it is the key published in this repository.

## 2. Version numbers

Document releases use `MAJOR.MINOR.PATCH` with a `v` prefix on the tag:

| Change in the release | Bump |
| --- | --- |
| A documented verb, shape, refusal code or guarantee changes incompatibly | `MAJOR` (and stay in `0.x` while the interface is pre-1.0 — the break is called out in the release notes) |
| A new document, a new section, a clarified guarantee that does not change behaviour | `MINOR` |
| A correction that changes no claim: typo, broken link, wording | `PATCH` |

While the version is `0.x`, a `MINOR` bump may carry an interface change; it must
say so in the first line of the release notes.

## 3. Cut the tag

From a clean checkout of `main`, at the commit that passed CI:

```bash
git switch main
git pull --ff-only
git status --short          # must print nothing
VERSION=0.1.0               # the version you are releasing
git tag -a "v${VERSION}" -m "ValOS public documents v${VERSION}"
git push origin "v${VERSION}"
```

(To sign the tag, replace `-a` with `-s`; see section 5. Do not use `-s` unless
the key exists and its public half is published — an unverifiable signature is
worse than a clearly unsigned tag.)

## 4. Checksums

The archive is generated from the tag, not from a working tree, so the checksum
describes exactly what a reader downloads:

```bash
VERSION=0.1.0
PREFIX="valos-public-${VERSION}"
git archive --format=tar.gz --prefix="${PREFIX}/" -o "${PREFIX}.tar.gz" "v${VERSION}"
sha256sum "${PREFIX}.tar.gz" > SHA256SUMS
cat SHA256SUMS              # publish this exact line
```

Then, on a second machine or a fresh clone, verify the file you are about to
publish is the file you built:

```bash
sha256sum -c SHA256SUMS
```

Publish `${PREFIX}.tar.gz` and `SHA256SUMS` as release assets. The release notes
state the version, the date, the tag, the commit SHA, the checksum line, and one
sentence per change with a link to the pull request that made it.

What a reader does with them:

```bash
curl -fsSLO https://github.com/TokenJunction/valos-public/releases/download/v0.1.0/valos-public-0.1.0.tar.gz
curl -fsSLO https://github.com/TokenJunction/valos-public/releases/download/v0.1.0/SHA256SUMS
sha256sum -c SHA256SUMS
```

A checksum proves the download is intact and identical to the published one. It
does **not** prove who published it; only a signature does, and there is not one
yet.

## 5. Signing (not yet in force)

When the release key exists, this section becomes mandatory for every tag that
carries a documented interface change.

One-time, by the Owner, offline:

```bash
gpg --quick-generate-key "Token Junction Release <keene.jos@gmail.com>" ed25519 sign 2y
gpg --armor --export <KEY_FINGERPRINT> > RELEASE-KEY.asc   # commit this file
gpg --keyserver hkps://keys.openpgp.org --send-keys <KEY_FINGERPRINT>
```

The private key stays on the maintainer's machine or hardware token and is never
present in this repository, in CI, or on the host that serves releases.

Per release:

```bash
git tag -s "v${VERSION}" -m "ValOS public documents v${VERSION}"
gpg --armor --detach-sign --output SHA256SUMS.asc SHA256SUMS
git verify-tag "v${VERSION}"
gpg --verify SHA256SUMS.asc SHA256SUMS
```

Publish `SHA256SUMS.asc` and `RELEASE-KEY.asc` alongside the archive. A reader
verifies with:

```bash
gpg --import RELEASE-KEY.asc
gpg --verify SHA256SUMS.asc SHA256SUMS
sha256sum -c SHA256SUMS
```

**Keyless alternative.** If a long-lived key is not practical, the same guarantee
can be had with Sigstore: `cosign sign-blob --yes SHA256SUMS` in a GitHub Actions
job, signed by the workflow's OIDC identity, with the bundle published as an
asset and verified with `cosign verify-blob --bundle`. That path also is not
configured yet. Whichever path is chosen, the release notes must name which one
was used, and a release with neither is labelled **unsigned**.

**If you cannot sign**, say so in the release notes in one sentence and do not
imply otherwise. An unsigned release is acceptable while the project is pre-1.0;
a release described as signed when it is not is a governance failure.

## 6. After the release

- [ ] The release notes are published and name the tag, the commit and the
      checksum.
- [ ] If a guarantee or an interface description changed, the corresponding
      entry exists in the interface changelog.
- [ ] If this was the first signed release, the notice at the top of this
      document is removed and the OpenSSF answer sheet is updated.
- [ ] If this was the first release by a new maintainer, it is recorded in
      [GOVERNANCE.md](GOVERNANCE.md#roles).

## 7. Rollback

A tag that is wrong is not deleted and re-cut — that is how a reader ends up with
two different artefacts under one version. Instead:

1. Mark the release as superseded in its notes, with the reason.
2. Cut the next `PATCH` with the correction.
3. If the release leaked something that should not be public, stop: follow
   [SECURITY.md](SECURITY.md), rotate anything exposed, and treat removal of the
   tag and its assets as a security action with an advisory, not as a tidy-up.

## Exact command sequence, in one block

For a maintainer in a hurry, with `${VERSION}` set and a signing key present:

```bash
set -euo pipefail
VERSION=0.1.0
PREFIX="valos-public-${VERSION}"
git switch main && git pull --ff-only
test -z "$(git status --porcelain)"
node scripts/check-links.mjs
node scripts/check-secrets.mjs
node scripts/check-badge-counts.mjs
git tag -s "v${VERSION}" -m "ValOS public documents v${VERSION}"
git archive --format=tar.gz --prefix="${PREFIX}/" -o "${PREFIX}.tar.gz" "v${VERSION}"
sha256sum "${PREFIX}.tar.gz" > SHA256SUMS
gpg --armor --detach-sign --output SHA256SUMS.asc SHA256SUMS
git push origin "v${VERSION}"
gh release create "v${VERSION}" "${PREFIX}.tar.gz" SHA256SUMS SHA256SUMS.asc \
  --title "ValOS public documents v${VERSION}" --notes-file "release-notes/v${VERSION}.md"
```

Without a key, drop `-s` to `-a` on the tag and the three `gpg`/`SHA256SUMS.asc`
lines, and title the release notes `unsigned`.
