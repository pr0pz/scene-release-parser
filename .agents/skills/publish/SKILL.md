---
name: publish
description: Preview or publish Scene Release Parser versions through GitHub release PRs. Supports PHP, JS, both repositories, maintenance releases and backports. Wait for one explicit approval of the exact commits, targets and publication before committing.
---

# Publish Scene Release Parser

## Choose repositories and lines

- Default to this repository (`release-parser`). `php`, `js` and `both` select the sibling checkouts `scene-release-parser-php` and `scene-release-parser`. Read each selected repository's AGENTS.md and publish instructions. Apply its own tests and metadata rules, without recursively invoking the other skill.
- Use `main` for current development. A checked out or requested `maint/X.Y.x` or `X.Y.x` selects that patch line. An explicit `X.Y.Z` specifies the version. Never release a historical `versions/*` branch in place.
- `backport 1.11.x 1.12.x` applies the requested fix and regression coverage separately to each line. Identify the fix from the request and diff. Resolve genuine ambiguity before applying unrelated changes. Use separate worktrees and apply only the fix with `git cherry-pick --no-commit` or a reviewed patch. Exclude release metadata, adapt to each API and retest. Never merge the rewrite into a maintenance line.
- For `preview`, work in disposable copies with the full history, tags and intended edits. Stop at the proposal. Keep unrelated work, staging and untracked files intact in all modes.

Check the working tree, staged and unstaged diffs, new files, branch and origin (`pr0pz/scene-release-parser`). For publication verify GitHub access as `pr0pz`, fetch origin and tags, check the target's required `CI passed` protection and auto-merge. Registry credentials stay in GitHub or the registry integration. Save the exact remote target SHA. Require it to be an ancestor of the proposed head.

For a new maintenance line, use the highest stable tag in this repository on the requested line (e.g. `git tag --list 'v1.11.*' --sort=-version:refname | grep -Ex 'v1[.]11[.](0|[1-9][0-9]*)' | head -1`). Record its exact commit as the expected starting SHA and verify the ruleset for `maint/*` before approval. Verify that the corresponding remote `versions/X.Y.Z` points to the same commit. Only after approval create the remote `maint/X.Y.x` at this tag. Verify the created SHA and branch protection before submitting a PR. Never overwrite an existing branch. When working from older tags, bring the reviewed workflow files, scripts and publish skill from the trusted default branch into the proposal if missing or outdated. Keep the line's own runtime requirements and test tooling compatible. Include those changes in the review. Run helpers from the reviewed tooling. Never modify frozen branches. Tooling changes alone do not justify a backport.

## Prepare each proposal

Run the full suite before editing release metadata. Install missing development tools with `npm install` and run `npm test`. Stop on failures or an empty suite. Compare shared coverage across both checkouts for paired changes, including per-category counts, inputs, omitted sections, expected fields, values and types. Keep platform-specific import and CLI checks.

Use `target` and the saved target commit (`target_sha`) for the base. For a new line use the verified initial tag commit. Inspect all surviving changes since the base, even on a clean working tree.

```sh
base=$(python3 .github/scripts/release.py base "$target" "$target_sha")
git log --reverse --oneline "refs/tags/$base..HEAD"
git diff "refs/tags/$base" HEAD
```

Include the intended local changes too. Stop if the cumulative tree has no net changes. Keep the existing commits. Choose the requested version first, then a suitable prepared higher version, otherwise bump SemVer once (patch fixes, minor compatible features, major breaking changes). Maintenance releases must be the next patch on their own line. Check all remote tags, frozen branches, GitHub releases and npm versions for collisions. Report any conflict. Use bare `version=X.Y.Z` and `tag=v$version` for stable releases.

Only on explicit request on `main`, accept a prerelease suffix `-alpha.N`, `-beta.N` or `-rc.N` with a positive sequence number. Keep the latest stable base for cumulative notes. Show the full suffixed version, GitHub prerelease status and npm channel `next` in the approval. Never promote a prerelease to latest.

Set `package.json` version. Keep the lockfile untracked. Update or add file-level `@version` only in added, changed or moved package sources since the base, including the CLI and type declarations.

Prepend or complete one `## X.Y.Z - YYYY-MM-DD` entry in CHANGELOG.md with today's date. Preserve older entries. Follow v1.6.1 and v1.6.2 with short English bullets under relevant Keep a Changelog headings. Include each surviving user-visible change once, breaking changes and verified issue links only. Mention compatibility or migration only if changed. Benchmark performance claims on comparable inputs and runtimes and give the factor and before/after rates.

Stage reviewed paths explicitly including new files, renames and deletions. Use an isolated checkout or index for unrelated edits. Inspect both `git diff --cached` and `git diff --cached "refs/tags/$base"`, including `--check` for both. Rerun tests on the exact staged tree. Run `npm pack --dry-run --json` and `bash .github/scripts/check-package.sh "$(mktemp -d)"`. Check the package contents, installed CLI, ESM and TypeScript. GitHub retests the merge archive before publication.

Run steps individually, stop on any error and preserve the same release index through approval.

```sh
notes=$(mktemp)
node .agents/skills/publish/scripts/release-notes.js "$base" "$version" > "$notes"
parent=$(git rev-parse HEAD)
tree=$(git write-tree)
message=$(mktemp)
printf '%s\n\n' "$tag" > "$message"
cat "$notes" >> "$message"
message_id=$(git hash-object "$message")
cat "$message"
```

## One approval

For every proposed PR show the repository, target, base, count and list of commits (short hashes and subjects), local changes, version, planned branch creation and destinations (GitHub and npm, including standard vs maintenance channel). Keep the overview separate. Show each complete commit message verbatim in its own fenced block. The title must be just the tag, followed by a blank line and the complete changelog body.

A preview ends here. Otherwise ask once for approval of all listed commits, branch pushes, PRs, automatic merges and subsequent public releases. The initial request alone is insufficient. Wait. If anything changes, repeat affected checks, show the revised proposal and obtain fresh approval. Recheck all saved target SHAs, parents, trees and message hashes before committing.

## Submit after approval

Work on a fresh temporary local branch in each release checkout. Never commit directly on the target. Verify every command before proceeding.

```sh
test "$(git rev-parse HEAD)" = "$parent"
test "$(git write-tree)" = "$tree"
test "$(git hash-object "$message")" = "$message_id"
tail -n +3 "$message" | cmp - "$notes"
git commit --cleanup=verbatim -F "$message"
head=$(git rev-parse HEAD)
test "$(git rev-parse HEAD^)" = "$parent"
test "$(git rev-parse 'HEAD^{tree}')" = "$tree"
git show -s --format=format:%B HEAD | cmp - "$message"
branch="release/$tag-$head"
git branch -m "$branch"
```

The full commit SHA in the branch name binds approval to this exact head. Recheck the target and push only this branch (and the approved initial maintenance ref if needed). Use the available PR integration to push and open a PR against the selected target, title `$tag`, body exactly `$notes`. Verify repository, target and head SHA. Outside a PR integration use `git push -u origin "$branch"` and `gh pr create --base "$target" --head "$branch" --title "$tag" --body-file "$notes"`.

For one PR enable GitHub auto-merge immediately with the expected SHA and **merge commit** method. For multiple PRs first open them all and wait until every required check passes on every approved SHA. Then merge the group with the same safeguards. Outside a PR integration use `gh pr merge "$url" --auto --merge --match-head-commit "$head"`. Never use admin bypass, squash, rebase or force-push. If a target or head moves, stop auto-merge and renew approval. For a new line whose starting commit is unchanged, verify its creation instead of requesting the same approval twice. Replace stale PRs only after checking their state.

Report the PR links. Follow CI and the Release run for each merge SHA. GitHub creates the tag and permanent version branch, handles npm and publishes the GitHub release. Never tag or publish locally. Verify both refs, registry result, title, notes and release URL. For partial failure reuse the original PR or rerun the failed jobs for the same merge. Do not bump again or overwrite any conflicting data.
