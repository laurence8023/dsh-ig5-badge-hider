# Releasing

A short checklist for publishing this package. It exists because of one
non-obvious npm behaviour that has already caused a mistake once.

## Before `npm publish`

1. **Make sure no backup files sit in the package root or in `docs/`.**
   npm's always-include rules collect `README*`, `LICENSE*`, and `CHANGELOG*`
   by filename prefix, and those rules take precedence over `.npmignore`. A
   file named `README.md.bak-20260101-120000` will therefore be shipped no
   matter what `.npmignore` says. Physical removal is the only reliable
   guarantee for those names; `.npmignore` only protects ordinary paths such
   as `docs/*.bak`.

   ```
   git status --porcelain --ignored | grep -i '\.bak'
   ```

   Or with plain `find`:

   ```
   find . -name '*.bak*' -not -path './node_modules/*'
   ```

   Both should print nothing.

2. **Keep `.npmignore` free of a byte-order mark.** npm silently ignores the
   whole file if it starts with a UTF-8 BOM. Verify the first bytes are not
   `239,187,191`.

3. **Verify the real tarball contents**, not a mental model of them:

   ```
   npm pack --dry-run --json
   ```

   Expect the file set described in `files` and nothing else: no `.bak` file,
   and `.npmignore` itself must not appear. Compare against the entry count
   printed in the output rather than a number remembered from this document —
   the set changes whenever documentation is added.

4. **Bump the version and add a CHANGELOG entry** in the same commit, so the
   published tarball's `CHANGELOG.md` already describes itself.

5. **Check the Chinese and English docs still match.** `README.md` and
   `README.zh.md` should have the same section structure; so should
   `docs/DETAIL.md` and `docs/DETAIL.zh.md`.

## Local installation is different

Installing this directory with a link (`"dsh-ig5-badge-hider": "link:…"`)
does not run the pack filter at all — the checkout itself is linked, so
`files` and `.npmignore` are irrelevant there. Local linking is therefore not
a way to verify the tarball; only `npm pack` is.

## Never do this

Do not edit a file in place while a backup with an always-included prefix
sits next to it, then run `npm publish` without the check in step 1. That is
exactly how a `README.md.bak-*` file nearly shipped once.
