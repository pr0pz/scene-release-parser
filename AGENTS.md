# Scene Release Parser

This JavaScript library parses scene release names into metadata. An optional section helps identify the release type.

- Preserve the ESM default export, parser API, CLI and TypeScript definitions in `index.d.ts`. Keep string helpers local and avoid runtime dependencies.
- `ReleaseParser.js` controls parsing. Order and repeated passes matter. Shared regexes and mappings live in `ReleasePatterns.js`.
- Prefer the simplest change that covers confirmed cases. Reuse existing rules and parsing passes.
- Prefer reusing or extending existing regex patterns over introducing new regex variables or constants. First check whether existing patterns, capture groups and parsing passes can cover the new behavior. Only introduce a new pattern when extending an existing one would compromise correctness, readability or maintainability.
- Before using a synthetic example in analysis, reviews or tests, search PreDB read-only for comparable releases. Prefer a real release and its section. If no match is found or the database is unavailable, say so and label the example as synthetic. Do not treat it alone as proof of a parser bug.
- Check existing coverage first. Add a regression test only for distinct behavior. Extend an existing test if it just needs another assertion.
- Keep PHP and JavaScript tests in sync. Mirror test additions, changes and removals in `../scene-release-parser-php/tests/` in the same task. Use the same category, release name, section hint (including omission), asserted fields and expected values and types. Give new tests the same title in both projects. Keep platform-specific checks for imports and CLI behavior.
- After changing tests, run `npm test` here and `vendor/bin/pest --compact --colors=never` in `../scene-release-parser-php/`. Compare test counts per category and verify the individual inputs and assertions. Report any mismatch or unavailable checkout.
- Keep Vitest tests in the matching category in `tests/`. Preserve titles. Use one `test()` per case without datasets. Assert individual `get()` values with `expect()`. Keep API and CLI tests in `Parser.test.js`.
- For development use Node.js 22.12+ on 22.x, 24.x or 26+. Run `npm install` for setup and `npm test` after changes. Shared rules can affect multiple categories.
- Use `npm run debug -- "release" "section"` for a single example or `npm run debug -- --file` for local `tests/releases.txt`.
- Use `$code-review` for code reviews and release readiness checks. Keep reviews read-only and show proposed fixes in chat.
- Use `$publish` to preview and submit approved release PRs. Target `main` or `maint/X.Y.x`. GitHub Actions owns tags, permanent `versions/X.Y.Z` branches, packages and releases. Keep the existing lockfile policy.
