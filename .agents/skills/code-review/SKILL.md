---
name: code-review
description: Read-only review of Scene Release Parser changes for logic, security, regressions, test coverage and release readiness. Use for code reviews, critical checks before release or requests to explain necessary fixes without applying them.
---

# Code Review

Report in the user's language. Keep the review read-only. Show proposed changes in chat. Do not edit files, install dependencies, update snapshots, change Git state, write to databases or publish. A request to review before a release authorizes analysis only.

## Establish the scope

- Read `AGENTS.md` and the user's agreed behavior. Use the requested comparison base. Otherwise review staged, unstaged and relevant untracked changes against HEAD. For release readiness also include committed changes since the last relevant release tag. State the base used.
- Trace affected callers and shared patterns beyond the diff. Follow the actual parse order, repeated passes and cleanup through to public `get()` values. Check the ESM export, parser reuse, public `.data`, CLI output and `index.d.ts`. Check for global side effects and changes to other release categories.

## Verify the behavior

- For changed rules, check a matching input and a nearby case that must remain untouched. Watch separator boundaries, precedence and ambiguous metadata inside titles. Check whether a later pass overwrites a correct result.
- Treat release names and section hints as untrusted. Check dynamic regex substitutions for escaping, excessive backtracking and silent match failures. Check relevant error paths, resource use and exposure of sensitive data. Use bounded local checks.
- Compare the same inputs and section hints before and after when possible. Use existing fixtures and, if available, representative releases from a read-only PreDB sample. Distinguish changed output from confirmed regressions, pre-existing bugs and ambiguous cases. Label synthetic examples. Give sample sizes for counts.
- Inspect existing tests before suggesting coverage. Identify the distinct failure a new test would catch. Prefer an extra assertion on an existing case when sufficient. Group equivalent failures under one cause.
- If installed and safe to run, use `node_modules/.bin/vitest run --no-cache --no-fsModuleCache` for shared rules. Skip commands with write side effects. State what could not be verified and continue the analysis.

## Report and stop

Lead with the most consequential finding or a clear release recommendation. Separate blockers from optional improvements. For each actionable issue, link the file and line, give a concrete input, actual and expected behavior, and explain the cause and impact. Show the smallest sufficient correction as a short diff or exact replacement in chat, plus how to verify it. Reuse existing logic and avoid speculative rewrites.

Finish with checks run, remaining uncertainty and any untested scope. If no material issues were found, say so without inventing work. Leave implementation to a separate request.
