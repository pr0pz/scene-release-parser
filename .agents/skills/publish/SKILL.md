---
name: publish
description: Prepare or publish release-parser on GitHub and npm. Use for release previews and publication requests. Show the version tag and complete commit body for approval before committing.
---

# Publish Scene Release Parser

Work from the JS repository root. For a preview, use a disposable copy with the full branch history, local tags and all intended edits. Stop after showing the proposed commit. Only perform the actions the user requested and approved.

## 1. Check the starting point

- Inspect `git status --short --branch`, staged and unstaged diffs and untracked files.
- For publication, verify the origin is `pr0pz/scene-release-parser`, check authentication for the requested destinations, fetch tags and confirm the branch includes the remote tip. Check local and remote tags, GitHub releases and npm versions for collisions.
- Install missing development dependencies with `npm install`. Run the full `npm test` suite and require a nonempty, passing result. Stop on failure and report the failing tests.

Use the latest stable version tag reachable from the release branch as `base`. Include every commit since it, even with a clean working tree. Keep the existing history and prepare one release commit and one tag for the whole range.

```sh
base=$(git tag --merged HEAD --sort=-version:refname | grep -Ex 'v(0|[1-9][0-9]*)(\.(0|[1-9][0-9]*)){2}' | head -n 1)
test -n "$base" || exit 1
git log --reverse --oneline "refs/tags/$base..HEAD"
git diff "refs/tags/$base" HEAD
```

- If no stable tag was found, resolve the base before continuing.
- Review the commits together with intended local changes, including new files, moves and deletions. Preserve unrelated local work and staging.
- Before editing metadata, compare the intended tree with the tag. Stop if there is no net change. Use the cumulative diff for SemVer, source `@version` updates and the changelog. Describe each surviving change once and omit reverted changes.

## 2. Prepare metadata

Set `version` to the new bare X.Y.Z and `tag="v$version"`. Prefer the user's version, then a suitable higher version already in `package.json`, otherwise choose a SemVer bump. Use patch for fixes, minor for compatible features and major for breaking changes.

Set `package.json` to the new version. Update the file-level `@version` only in changed package sources, including the CLI and type declarations. Keep the lockfile untracked.

Prepend or complete one `## X.Y.Z - YYYY-MM-DD` entry in `CHANGELOG.md` using today's date. Preserve older entries. Group English bullets under relevant Keep a Changelog headings. Link only verified issues.

- Give each user-visible change one short line, as in v1.6.1 and v1.6.2. Skip implementation details.
- Mention Node.js versions, API compatibility and migration steps only when requirements or usage change.
- For performance claims, benchmark both JS versions with the same Node.js version, inputs and warm-up. Lead with the measured speedup and releases per second before and after. Keep the benchmark description brief.

## 3. Check the proposed release

Stage reviewed paths explicitly, including deletions. Use a separate index if unrelated work is staged. Inspect the release commit with `git diff --cached` and run `git diff --cached --check`. Test the exact staged tree in isolation if other changes are present.

Run `npm test` and `npm pack --dry-run --json`. Verify the package name, version and contents. Keep tests, debug data and agent files out of the package. For npm publication, pack the reviewed tree into a temporary directory, install the tarball in a clean project and check the ESM import, CLI and TypeScript declarations. Retain the checked tarball and its integrity value.

Verify the entire release with `git diff --cached "refs/tags/$base"` and `git diff --cached --check "refs/tags/$base"`. Confirm that the changelog covers the full range.

Run each step separately and stop on error. Extract the staged notes with the bundled helper.

```sh
notes=$(mktemp)
node .agents/skills/publish/scripts/release-notes.js "$base" "$version" > "$notes"
```

## 4. Show the complete commit message and wait

Show the base tag, the count and list of commits since it (short hashes and subjects), and the local changes included in the release. Keep this overview separate from the commit message.

Use only the exact version tag (`vX.Y.Z`) as the commit subject. Follow it with one blank line and the complete release notes. Describe breaking changes in the notes.

```sh
parent=$(git rev-parse HEAD)
tree=$(git write-tree)
message=$(mktemp)
printf '%s\n\n' "$tag" > "$message"
cat "$notes" >> "$message"
message_id=$(git hash-object "$message")
cat "$message"
```

Retain the parent, tree and message hashes across the pause. Show the entire message verbatim in a fenced block in chat, including the subject, blank line and body. A preview ends here. Ask for explicit approval of each exact commit and wait for the reply. Obtain separate approval for publication before pushing or publishing.

If the user requests changes, revise the proposal and show it again. Keep the changelog and notes in sync. Repeat affected checks and obtain fresh approval if the message, release tree or parent changes.

## 5. Commit the approved message and tag

Resume with the same release index. Verify the approved parent, tree and message before committing. If temporary files are gone, reconstruct them from the reviewed data and verify an exact match. Stop on any mismatch.

```sh
test "$(git rev-parse HEAD)" = "$parent"
test "$(git write-tree)" = "$tree"
test "$(git hash-object "$message")" = "$message_id"
tail -n +3 "$message" | cmp - "$notes"
git commit --cleanup=verbatim -F "$message"
test "$(git rev-parse 'HEAD^{tree}')" = "$tree"
git show -s --format=format:%B HEAD | cmp - "$message"
git show --stat -1
git tag "$tag" HEAD
```

Stop here for a local release.

## 6. Publish and verify

- Push the reviewed branch and only the approved lightweight tags. Verify each remote ref with `git ls-remote` before publishing.
- For GitHub, use `gh release create "$tag" --verify-tag --title "$tag" --notes-file "$notes"` and verify the tag, title, body, URL and published status with `gh release view`.
- For npm, confirm the intended registry and dist-tag. Publish the exact checked tarball with `npm publish "$tarball" --tag latest` for a stable release. Verify `npm view "release-parser@$version" dist.integrity` against the tarball and check `npm view release-parser dist-tags`.
- Report test results, commit, version and release links. On partial failure, inspect local and remote state and resume only missing steps with the same commit, tag, notes and tarball. Stop on conflicting content. Never force-push or overwrite a release.
