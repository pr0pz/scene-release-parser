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
	expect( parser.get( 'section' ) ).toBe( 'SPORTS' )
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
	const parser = ReleaseParser( 'WWE.Experience.2009.02.29.PDTV.XviD-433', 'SPORTS' )

	expect( parser.get( 'date' ) ).toBeNull()
	expect( parser.get( 'group' ) ).toBe( '433' )
	expect( parser.get( 'year' ) ).toBe( 2009 )
})

test( 'La Liga sponsor and Spanish team ending in es', () =>
{
	const parser = ReleaseParser( 'La.Liga.EA.Sports.21.11.2026.Deportivo.Alaves.vs.Deportivo.La.Coruna.SPANISH.1080p.HDTV.h264-SOMBRA', 'X264-HD' )

	expect( parser.get( 'type' ) ).toBe( 'Sports' )
	expect( parser.get( 'section' ) ).toBe( 'SPORTS' )
	expect( parser.get( 'title' ) ).toBe( 'La Liga EA Sports' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Deportivo Alaves vs. Deportivo La Coruna' )
	expect( parser.get( 'language' ) ).toEqual( { es: 'Spanish' } )
})

test( 'Bundesliga season with two full years', () =>
{
	const parser = ReleaseParser( 'Fussball.1.Bundesliga.2019-2020.4.Spieltag.RB.Leipzig.vs.FC.Bayern.Muenchen.GERMAN.720p.HDTV.x264-edgeTV' )

	expect( parser.get( 'title' ) ).toBe( 'Fussball 1 Bundesliga' )
	expect( parser.get( 'titleExtra' ) ).toBe( '4 Spieltag RB Leipzig vs. FC Bayern Muenchen' )
})

test( 'NCAA matchup with a group that resembles a season', () =>
{
	const parser = ReleaseParser( 'NCAA.Basketball.2009.02.17.Michigan.St.vs.Purdue.PDTV.XviD-T0nK4', 'TV-XViD' )

	expect( parser.get( 'title' ) ).toBe( 'NCAA Basketball' )
	expect( parser.get( 'group' ) ).toBe( 'T0nK4' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Michigan St. vs. Purdue' )
	expect( parser.get( 'flags' ) ).toBeNull()
})

test( 'NSW in a rugby fixture is a team', () =>
{
	const parser = ReleaseParser( 'Super.Rugby.Womens.2019.04.14.NSW.vs.QLD.HDTV.x264-WiNNiNG', 'SPORTS' )

	expect( parser.get( 'type' ) ).toBe( 'Sports' )
	expect( parser.get( 'section' ) ).toBe( 'SPORTS' )
	expect( parser.get( 'device' ) ).toBeNull()
	expect( parser.get( 'titleExtra' ) ).toBe( 'NSW vs. QLD' )
})

test( 'Spanish round name before a match does not imply German audio', () =>
{
	const parser = ReleaseParser( 'FIFA.Mundial.2014.Octavos.De.Final.Costa.Rica.Vs.Grecia.SPANiSH.HDTV.X264-LPH', 'TV-X264' )

	expect( parser.get( 'titleExtra' ) ).toBe( 'Octavos De Final Costa Rica Vs. Grecia' )
	expect( parser.get( 'flags' ) ).toBeNull()
	expect( parser.get( 'language' ) ).toEqual( { es: 'Spanish' } )
})

test( 'HC belongs to the hockey clubs', () =>
{
	const parser = ReleaseParser( 'CHL.2009.HC.Slavia.Prague.VS.Linkoping.HC.SWEDISH.PDTV.XviD-NeverMindTheBollocks', 'TV-XViD' )

	expect( parser.get( 'titleExtra' ) ).toBe( 'HC Slavia Prague VS. Linkoping HC' )
	expect( parser.get( 'flags' ) ).toBeNull()
})

test( 'VR before vs belongs to the team name', () =>
{
	const parser = ReleaseParser( 'FIFA.Frauen.WM.2015.Achtelfinale.China.VR.vs.Kamerun.GERMAN.720p.HDTV.x264-SAPH1R', 'TV-HD-X264' )

	expect( parser.get( 'titleExtra' ) ).toBe( 'Achtelfinale China VR vs. Kamerun' )
	expect( parser.get( 'flags' ) ).toBeNull()
})

test( 'Player name before the WEB source', () =>
{
	const parser = ReleaseParser( 'Tennis.Australian.Open.2026.Mens.Round.3.Stan.Wawrinka.Vs.Taylor.Fritz.1080p.WEB.h264-EPOWORKS', 'X264-HD' )

	expect( parser.get( 'titleExtra' ) ).toBe( 'Mens Round 3 Stan Wawrinka Vs. Taylor Fritz' )
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
})

test( 'Repeated abbreviations each get one period', () =>
{
	const parser = ReleaseParser( 'NCAA.Football.2009.11.07.Ohio.St.Vs.Penn.St.READNFO.720p.HDTV.x264-ESPN', 'TV-HD-X264' )

	expect( parser.get( 'titleExtra' ) ).toBe( 'Ohio St. Vs. Penn St.' )
})

test( 'A trailing dot invalidates a sports group without changing the matchup', () =>
{
	const parser = ReleaseParser( 'NBA.04.17.1995.Bulls-Heat.XviD-BBV.', 'SPORTS' )

	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Bulls-Heat' )
})

test( 'Sports title cleanup keeps the episode marker in a rejected group candidate', () =>
{
	// Synthetic boundary case. No matching NBA playoff episode found in PreDB.
	const parser = ReleaseParser( 'NBA.Playoffs.Round-One.S01E02.720p.HDTV.x264', 'SPORTS' )

	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
	expect( parser.get( 'title' ) ).toBe( 'NBA Playoffs Round-One' )
	expect( parser.get( 'episode' ) ).toBe( 2 )
})

test( 'Cyclo-cross with a year before the event', () =>
{
	const parser = ReleaseParser( 'Cycling.Cyclo.Cross.2026.UCI.World.Cup.Besancon.Men.Elite.1080p.WEB.h264-EPOWORKS', 'X264-HD' )

	expect( parser.get( 'type' ) ).toBe( 'Sports' )
	expect( parser.get( 'section' ) ).toBe( 'SPORTS' )
	expect( parser.get( 'title' ) ).toBe( 'Cycling Cyclo Cross' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'UCI World Cup Besancon Men Elite' )
})

test( 'UCI cyclo-cross with a year after the event', () =>
{
	const parser = ReleaseParser( 'Cycling.UCI.Cyclo.Cross.World.Cup.2026.Antwerpen.Men.Elite.1080p.WEB.h264-EPOWORKS', 'X264-HD' )

	expect( parser.get( 'type' ) ).toBe( 'Sports' )
	expect( parser.get( 'section' ) ).toBe( 'SPORTS' )
	expect( parser.get( 'title' ) ).toBe( 'Cycling UCI Cyclo Cross World Cup' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Antwerpen Men Elite' )
})

test( 'UEC cyclo-cross without a year', () =>
{
	const parser = ReleaseParser( 'Cycling.UEC.Cyclo.Cross.European.Championships.Men.Elite.1080p.WEB.h264-EPOWORKS', 'X264-HD' )

	expect( parser.get( 'type' ) ).toBe( 'Sports' )
	expect( parser.get( 'section' ) ).toBe( 'SPORTS' )
	expect( parser.get( 'title' ) ).toBe( 'Cycling UEC Cyclo Cross European Championships Men Elite' )
	expect( parser.get( 'titleExtra' ) ).toBeNull()
})
