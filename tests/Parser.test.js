import { test, expect } from 'vitest'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import ReleaseParser from '../ReleaseParser.js'

test( 'Import leaves String.prototype unchanged', () =>
{
	expect( '\tTitle\n'.trim() ).toBe( 'Title' )
	expect( String.prototype.toRegExp ).toBeUndefined()
	expect( String.prototype.isNumeric ).toBeUndefined()
	expect( String.prototype.capitalizeWord ).toBeUndefined()
	expect( String.prototype.capitalizeWords ).toBeUndefined()
})

test( 'Parser can start empty and process multiple releases independently', () =>
{
	const parser = ReleaseParser()
	expect( parser.get( 'release' ) ).toBeNull()
	expect( parser.get( 'section' ) ).toBeNull()
	expect( parser.isType( 'music' ) ).toBe( false )
	expect( parser.toString() ).toBe( '' )

	const first = parser.parse( 'Deadwind.S01E01.German.1080p.WEB.x264.iNTERNAL-BiGiNT' )
	expect( first ).toBe( parser )
	expect( parser.get( 'section' ) ).toBe( 'TV-WEB-HD-X264' )
	expect( parser.get( 'resolution' ) ).toBe( '1080p' )
	expect( parser.has( 'episode' ) ).toBe( true )
	expect( parser.hasAttribute( 'web', 'source' ) ).toBe( true )
	expect( parser.hasAttribute( 1, 'episode' ) ).toBe( true )
	expect( parser.hasAttribute( [ 2, '1' ], 'episode' ) ).toBe( true )
	expect( parser.hasAttribute( 'german', 'language' ) ).toBe( true )
	expect( parser.hasAttribute( 'de', 'language' ) ).toBe( false )
	const data = parser.getAll()
	expect( data ).toBe( parser.data )

	parser.parse( 'Casino.Inc-iND', 'MP3' )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
	expect( parser.get( 'section' ) ).toBe( 'MP3' )
	expect( parser.has( 'episode' ) ).toBe( false )
	expect( parser.get( 'language' ) ).toBeNull()
	expect( parser.get( 'source' ) ).toBeNull()
	expect( parser.get( 'resolution' ) ).toBeNull()
	expect( data.episode ).toBe( 1 )
	expect( parser.parse() ).toBe( parser )
	expect( parser.get( 'release' ) ).toBe( 'Casino.Inc-iND' )
	expect( parser.parse( 'Casino.Inc-iND' ).get( 'type' ) ).toBe( 'Movie' )
	expect( parser.get( 'section' ) ).toBe( 'PRE' )
})

test( 'CLI reports the package version and accepts a section', () =>
{
	const { version } = JSON.parse( readFileSync( new URL( '../package.json', import.meta.url ), 'utf8' ) )
	const run = ( ...args ) => execFileSync( process.execPath, [ 'cli.js', ...args ], { encoding: 'utf8' } )
	expect( run( '--version' ).trim() ).toBe( `v${version}` )
	const output = run( 'Casino.Inc-iND', 'MP3' )
	expect( output ).toMatch( /type: 'Music'/ )
	expect( output ).toMatch( /section: 'MP3'/ )
})
