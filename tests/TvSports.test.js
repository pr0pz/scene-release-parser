import { test, expect } from 'vitest'
import ReleaseParser from '../ReleaseParser.js'

test( 'TV Sports #1', () =>
{
	const parser = ReleaseParser( 'NFL.2021.09.26.49ers.Vs.Packers.1080p.WEB.h264-SPORTSNET', 'tv' )

	expect( parser.get( 'title' ) ).toBe( 'NFL' )
	expect( parser.get( 'titleExtra' ) ).toBe( '49ers Vs. Packers' )
	expect( parser.get( 'group' ) ).toBe( 'SPORTSNET' )
	expect( parser.get( 'year' ) ).toBe( 2021 )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2021, 8, 26 ) )
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
	expect( parser.get( 'format' ) ).toBe( 'h264' )
	expect( parser.get( 'resolution' ) ).toBe( '1080p' )
	expect( parser.get( 'type' ) ).toBe( 'Sports' )
})

test( 'TV Sports #2', () =>
{
	const parser = ReleaseParser( 'Formula1.2021.Russian.Grand.Prix.Highlights.1080p.HDTV.H264-DARKSPORT', 'tv' )

	expect( parser.get( 'title' ) ).toBe( 'Formula1' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Russian Grand Prix Highlights' )
	expect( parser.get( 'group' ) ).toBe( 'DARKSPORT' )
	expect( parser.get( 'year' ) ).toBe( 2021 )
	expect( parser.get( 'source' ) ).toBe( 'HDTV' )
	expect( parser.get( 'format' ) ).toBe( 'h264' )
	expect( parser.get( 'resolution' ) ).toBe( '1080p' )
	expect( parser.get( 'type' ) ).toBe( 'Sports' )
})

test( 'TV Sports #3', () =>
{
	const parser = ReleaseParser( 'WWE.Friday.Night.Smackdown.2021-09-10.German.HDTVRiP.x264-SPORTY', 'tv' )

	expect( parser.get( 'title' ) ).toBe( 'WWE Friday Night Smackdown' )
	expect( parser.get( 'group' ) ).toBe( 'SPORTY' )
	expect( parser.get( 'year' ) ).toBe( 2021 )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2021, 8, 10 ) )
	expect( parser.get( 'source' ) ).toBe( 'HDTV' )
	expect( parser.get( 'format' ) ).toBe( 'x264' )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German' } )
	expect( parser.get( 'type' ) ).toBe( 'Sports' )
})

test( 'TV Sports #4 - Only year and no TV source', () =>
{
	const parser = ReleaseParser( 'Formula1.2023.Hungarian.Grand.Prix.Practice.Two.1080p.WEB.h264-VERUM', 'X264' )

	expect( parser.get( 'title' ) ).toBe( 'Formula1' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Hungarian Grand Prix Practice Two' )
	expect( parser.get( 'group' ) ).toBe( 'VERUM' )
	expect( parser.get( 'year' ) ).toBe( 2023 )
	expect( parser.get( 'date' ) ).toBeNull()
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
	expect( parser.get( 'format' ) ).toBe( 'h264' )
	expect( parser.get( 'resolution' ) ).toBe( '1080p' )
	expect( parser.get( 'type' ) ).toBe( 'Sports' )
})

test( 'TV Sports #5 - False NEW flag', () =>
{
	const parser = ReleaseParser( 'MLB.2023.08.09.New.York.Yankees.vs.Chicago.White.Sox.720p.WEB.h264-SPORTSNET', 'TV-X264' )

	expect( parser.get( 'title' ) ).toBe( 'MLB' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'New York Yankees vs. Chicago White Sox' )
	expect( parser.get( 'group' ) ).toBe( 'SPORTSNET' )
	expect( parser.get( 'year' ) ).toBe( 2023 )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2023, 7, 9 ) )
	expect( parser.get( 'flags' ) ).toBeNull()
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
	expect( parser.get( 'format' ) ).toBe( 'h264' )
	expect( parser.get( 'resolution' ) ).toBe( '720p' )
	expect( parser.get( 'type' ) ).toBe( 'Sports' )
})

test( 'TV Sports #6 - DTM', () =>
{
	const parser = ReleaseParser( 'DTM.2019.05.19.Zolder.2.Rennen.GERMAN.HDTVRiP.x264-SKYHD', 'TV-X264' )

	expect( parser.get( 'title' ) ).toBe( 'DTM' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Zolder 2 Rennen' )
	expect( parser.get( 'group' ) ).toBe( 'SKYHD' )
	expect( parser.get( 'year' ) ).toBe( 2019 )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2019, 4, 19 ) )
	expect( parser.get( 'source' ) ).toBe( 'HDTV' )
	expect( parser.get( 'format' ) ).toBe( 'x264' )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German' } )
	expect( parser.get( 'type' ) ).toBe( 'Sports' )
})

test( 'TV Sports #7 - PSV parsing', () =>
{
	const parser = ReleaseParser( 'UEFA.Champions.League.2026.10.13.RB.Leipzig.vs.PSV.720p.WEB.h264-ULTRAS', 'TV' )

	expect( parser.get( 'title' ) ).toBe( 'UEFA Champions League' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'RB Leipzig vs. PSV' )
	expect( parser.get( 'group' ) ).toBe( 'ULTRAS' )
	expect( parser.get( 'year' ) ).toBe( 2026 )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2026, 9, 13 ) )
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
	expect( parser.get( 'format' ) ).toBe( 'h264' )
	expect( parser.get( 'resolution' ) ).toBe( '720p' )
	expect( parser.get( 'device' ) ).toBeNull()
	expect( parser.get( 'type' ) ).toBe( 'Sports' )
	expect( parser.isType( 'sports' ) ).toBe( true )
})

test( 'TV Sports - February 29 in a non-leap year', () =>
{
	const parser = ReleaseParser( 'NFL.2023.02.29.Team.A.vs.Team.B.720p.WEB-GRP', 'tv' )

	expect( parser.get( 'date' ) ).toBeNull()
	expect( parser.get( 'year' ) ).toBe( 2023 )
})
