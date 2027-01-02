import { execFileSync } from 'node:child_process'

// Read the proposed commit from the index. Only the Markdown body goes to stdout.
const git = ( ...args ) => execFileSync( 'git', args, { encoding: 'utf8' } )
const fail = ( message ) =>
{
	console.error( message )
	process.exit( 1 )
}

const [ base = '', version = '' ] = process.argv.slice( 2 )
const semver = /^(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){2}$/
const core = version.replace( /-(?:alpha|beta|rc)\.[1-9][0-9]*$/, '' )
if ( !base.startsWith( 'v' ) || !semver.test( base.slice( 1 ) ) || !semver.test( core ) )
	fail( 'Usage: node release-notes.js vPREVIOUS X.Y.Z' )
if ( core.localeCompare( base.slice( 1 ), 'en', { numeric: true } ) <= 0 )
	fail( 'Version must increase.' )

const pkg = JSON.parse( git( 'show', ':package.json' ) )
if ( pkg.name !== 'release-parser' || pkg.version !== version )
	fail( 'Check the package name and version in package.json.' )

const changed = git( 'diff', '--cached', '--no-renames', '--name-only', '--diff-filter=AMT', '-z',
	`refs/tags/${base}`, '--', 'ReleaseParser.js', 'ReleasePatterns.js', 'cli.js', 'index.d.ts' )
for ( const path of changed.split( '\0' ).filter( Boolean ) )
{
	const match = git( 'show', `:${path}` ).match( /^[ \t]*\*[ \t]+@version[ \t]+(\S+)/m )
	if ( match?.[1] !== version ) fail( `Expected @version ${version} in ${path}.` )
}

const [ , current = '', ...older ] = git( 'show', ':CHANGELOG.md' ).split( /^## /m )
const [ heading, ...lines ] = current.split( '\n' )
const notes = lines.join( '\n' ).trim()
const number = heading.match( /^(\S+) - \d{4}-\d{2}-\d{2}$/ )?.[1]
if ( number !== version || !notes )
	fail( `Expected a nonempty first changelog entry headed ## ${version} - YYYY-MM-DD.` )
if ( older.some( section => section.split( /\s/ )[0] === version ) )
	fail( `Duplicate changelog entry for ${version}.` )

console.log( notes )
