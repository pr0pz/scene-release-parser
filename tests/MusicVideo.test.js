import { test, expect } from 'vitest'
import ReleaseParser from '../ReleaseParser.js'

test( 'MusicVideo #1 - Recorded on a live show with special date (like normal music live recording)', () =>
{
	const parser = ReleaseParser( 'John_Mayer-Wild_Blue_(The_Late_Show_2021-09-23)-DDC-1080p-x264-2021-SRPx', 'mvid' )

	expect( parser.get( 'title' ) ).toBe( 'John Mayer' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Wild Blue (The Late Show 2021-09-23)' )
	expect( parser.get( 'group' ) ).toBe( 'SRPx' )
	expect( parser.get( 'year' ) ).toBe( 2021 )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2021, 8, 23 ) )
	expect( parser.get( 'source' ) ).toBe( 'DDC' )
	expect( parser.get( 'format' ) ).toBe( 'x264' )
	expect( parser.get( 'resolution' ) ).toBe( '1080p' )
	expect( parser.get( 'type' ) ).toBe( 'MusicVideo' )
})

test( 'MusicVideo #2 - Same as above, other date formatting', () =>
{
	const parser = ReleaseParser( 'David_Guetta_ft_Nicki_Minaj_and_FloRida-Where_Them_Girls_At_(Americas_Got_Talent_08-31-11)-HDTV-720p-X264-2011-2LC', 'mvid' )

	expect( parser.get( 'title' ) ).toBe( 'David Guetta ft. Nicki Minaj and FloRida' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Where Them Girls At (Americas Got Talent 08-31-11)' )
	expect( parser.get( 'group' ) ).toBe( '2LC' )
	expect( parser.get( 'year' ) ).toBe( 2011 )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2011, 7, 31 ) )
	expect( parser.get( 'source' ) ).toBe( 'HDTV' )
	expect( parser.get( 'format' ) ).toBe( 'x264' )
	expect( parser.get( 'resolution' ) ).toBe( '720p' )
	expect( parser.get( 'type' ) ).toBe( 'MusicVideo' )
})

test( 'MusicVideo #3 - Dont parse DAT as source', () =>
{
	const parser = ReleaseParser( 'T-Pain_ft_Kehlani-I_Like_Dat_(Jimmy_Kimmel_Live_2021-06-09)-DDC-720p-x264-2021-SRPx', 'TV-HD-X264' )

	expect( parser.get( 'title' ) ).toBe( 'T' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Pain ft. Kehlani-I Like Dat (Jimmy Kimmel Live 2021-06-09)' )
	expect( parser.get( 'group' ) ).toBe( 'SRPx' )
	expect( parser.get( 'year' ) ).toBe( 2021 )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2021, 5, 9 ) )
	expect( parser.get( 'season' ) ).toBeNull()
	expect( parser.get( 'episode' ) ).toBeNull()
	expect( parser.get( 'source' ) ).toBe( 'DDC' )
	expect( parser.get( 'format' ) ).toBe( 'x264' )
	expect( parser.get( 'resolution' ) ).toBe( '720p' )
	expect( parser.get( 'type' ) ).toBe( 'MusicVideo' )
	expect( parser.get( 'section' ) ).toBe( 'MViD' )
})

test( 'Music Blu-ray source takes precedence over the codec', () =>
{
	const parser = ReleaseParser( 'An.Evening.With.Il.Divo.Live.In.Barcelona.2009.720p.MBluRay.x264-TREBLE' )

	expect( parser.get( 'type' ) ).toBe( 'MusicVideo' )
	expect( parser.get( 'section' ) ).toBe( 'MBLURAY' )
})
