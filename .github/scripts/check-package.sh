#!/usr/bin/env bash
set -euo pipefail

# Pack once. Install the same tarball that the release job will publish.
dest=$(mkdir -p "$1" && cd "$1" && pwd)
consumer=$(mktemp -d)
trap 'rm -rf "$consumer"' EXIT
npm pack --ignore-scripts --pack-destination "$dest" --json > "$consumer/pack.json"
version=$(node -p "require('./package.json').version")
archive="$dest/release-parser-$version.tgz"
node - "$consumer/pack.json" "$version" <<'JS'
const assert = require('node:assert/strict')
const [pkg] = require(process.argv[2])
assert.equal(pkg.name, 'release-parser')
assert.equal(pkg.version, process.argv[3])
assert.deepEqual(pkg.files.map(file => file.path).sort(), [
  'README.md', 'ReleaseParser.js', 'ReleasePatterns.js', 'cli.js', 'index.d.ts', 'package.json'
])
JS

cd "$consumer"
printf '%s\n' '{"private":true,"type":"module"}' > package.json
npm install --ignore-scripts --no-save --no-audit --no-fund "$archive" typescript@7.1.2
cat > check.mts <<'TS'
import ReleaseParser from 'release-parser'
const parser = ReleaseParser('Casino.Inc-iND', 'MP3')
const group: string | null = parser.get('group')
if (group !== 'iND' || parser.get('type') !== 'Music') {
  throw new Error('Installed ESM package failed')
}
TS
# The named group validator was introduced in 1.12.
if node -e 'const [major, minor] = process.argv[1].split(".").map(Number); process.exit(major > 1 || (major === 1 && minor >= 12) ? 0 : 1)' "$version"; then
  cat >> check.mts <<'TS'
import { isValidGroup } from 'release-parser'
if (!isValidGroup(group)) throw new Error('Named ESM import failed')
TS
fi
node_modules/.bin/tsc --strict --module nodenext --target es2022 check.mts
node check.mjs
test "$(node_modules/.bin/release-parser --version)" = "v$version"
node_modules/.bin/release-parser 'Casino.Inc-iND' MP3 | grep -q "section: 'MP3'"
if [[ -n ${GITHUB_OUTPUT:-} ]]; then
  node -p "'integrity=' + require('./pack.json')[0].integrity" >> "$GITHUB_OUTPUT"
fi
