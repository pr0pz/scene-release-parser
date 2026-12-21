import { createReadStream } from 'node:fs'
import { createInterface } from 'node:readline'
import ReleaseParser from '../ReleaseParser.js'

const [ release, section ] = process.argv.slice( 2 )
const parser = ReleaseParser()

if ( release === '--file' )
{
	const input = createReadStream( new URL( './releases.txt', import.meta.url ) )
	const lines = createInterface( { input, crlfDelay: Infinity } )
	let lineNumber = 0

	try
	{
		for await ( const line of lines )
		{
			lineNumber++
			if ( !line.trim() ) continue

			console.log( `${lineNumber} > ${line}` )
			console.log( `${parser.parse( line, section ).toString()}\n` )
		}
	}
	catch ( error )
	{
		console.error( error.code === 'ENOENT' ? 'Create tests/releases.txt with one release per line.' : error.message )
		process.exitCode = 1
	}
}
else
{
	if ( release ) parser.parse( release, section )
	else parser.parse( 'Sub_Dub-EPs_-_Original_Masters_1993-95-2001-CHR', 'MP3' )

	console.log( '[Original]', parser.get( 'release' ) )
	console.log( '[Parsed]', parser.toString() )
	console.log( parser.data )
}
