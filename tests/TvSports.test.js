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

test( 'EFL cup sponsor before the match date', () =>
{
	const parser = ReleaseParser( 'EFL.Carabao.Cup.2024.09.17.Man.United.vs.Barnsley.720p.WEB.h264-ULTRAS', 'TV-WEB-HD-X264' )

	expect( parser.get( 'type' ) ).toBe( 'Sports' )
	expect( parser.get( 'section' ) ).toBe( 'SPORTS' )
	expect( parser.get( 'title' ) ).toBe( 'EFL Carabao Cup' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Man United vs. Barnsley' )
})

test( 'A single v separates opponents in a football tournament', () =>
{
	const parser = ReleaseParser( 'Football.Amsterdam.Tournament.2006.Manchester.Utd.v.FC.Porto.XviD-CLASSiCW4F', 'TV-XViD' )

	expect( parser.get( 'type' ) ).toBe( 'Sports' )
	expect( parser.get( 'section' ) ).toBe( 'SPORTS' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Manchester Utd v FC Porto' )
})

test( 'A Big Bash season spans two years', () =>
{
	const parser = ReleaseParser( 'BBL.2025-26.Match.04.Sydney.Sixers.Vs.Adelaide.Strikers.1080p.HDTV.H264-DARKSPORT', 'TV-HD-X264' )

	expect( parser.get( 'type' ) ).toBe( 'Sports' )
	expect( parser.get( 'section' ) ).toBe( 'SPORTS' )
	expect( parser.get( 'title' ) ).toBe( 'BBL' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Match 04 Sydney Sixers Vs. Adelaide Strikers' )
})

test( 'NRLW overrides a console section for New South Wales', () =>
{
	const parser = ReleaseParser( 'NRLW.2025.State.Of.Origin.Game.1.QLD.Vs.NSW.1080p.HDTV.H264-DARKSPORT', 'NSW' )

	expect( parser.get( 'type' ) ).toBe( 'Sports' )
	expect( parser.get( 'section' ) ).toBe( 'SPORTS' )
	expect( parser.get( 'device' ) ).toBeNull()
	expect( parser.get( 'titleExtra' ) ).toBe( 'State Of Origin Game 1 QLD Vs. NSW' )
})

test( 'Sponsored netball league with a semi final', () =>
{
	const parser = ReleaseParser( 'Suncorp.Super.Netball.2021.Semi.Final.Giants.Vs.Fever.1080p.HDTV.H264-DARKSPORT', 'TV-HD-X264' )

	expect( parser.get( 'type' ) ).toBe( 'Sports' )
	expect( parser.get( 'section' ) ).toBe( 'SPORTS' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Semi Final Giants Vs. Fever' )
})

test( 'Full wrestling promotion name with an episode number', () =>
{
	const parser = ReleaseParser( 'All.Elite.Wrestling.Dynamite.S01E01.HDTV.x264-ACES', 'TV-X264' )

	expect( parser.get( 'type' ) ).toBe( 'Sports' )
	expect( parser.get( 'section' ) ).toBe( 'SPORTS' )
	expect( parser.get( 'episode' ) ).toBe( 1 )
})

test( 'A dated wrestling broadcast with the show before the date', () =>
{
	const parser = ReleaseParser( 'WWF.Smackdown.07.26.01.VHSRip.XviD-KYR', 'XViD' )

	expect( parser.get( 'type' ) ).toBe( 'Sports' )
	expect( parser.get( 'section' ) ).toBe( 'SPORTS' )
	expect( parser.get( 'title' ) ).toBe( 'WWF Smackdown' )
})

test( 'Grand Prix venue before the year', () =>
{
	const parser = ReleaseParser( 'F1.Grand.Prix.De.Chine.2011.Q1.FRENCH.720p.HDTV.x264-BAWLS', 'TV-HD-X264' )

	expect( parser.get( 'type' ) ).toBe( 'Sports' )
	expect( parser.get( 'section' ) ).toBe( 'SPORTS' )
	expect( parser.get( 'title' ) ).toBe( 'F1 Grand Prix De Chine' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Q1' )
})

test( 'UCI World Tour stage after the competition year', () =>
{
	const parser = ReleaseParser( 'Cycling.UCI.World.Tour.2026.Tour.Of.Guangxi.Men.Elite.Stage.05.1080p.WEB.h264-EPOWORKS', 'X264-HD' )

	expect( parser.get( 'type' ) ).toBe( 'Sports' )
	expect( parser.get( 'section' ) ).toBe( 'SPORTS' )
	expect( parser.get( 'title' ) ).toBe( 'Cycling UCI World Tour' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Tour Of Guangxi Men Elite Stage 05' )
})

test( 'Winter Olympics with two host cities', () =>
{
	const parser = ReleaseParser( 'Milano.Cortina.Winter.Olympics.2026.Closing.Ceremony.1080p.WEB.H264-DARKSPORT', 'X264-HD' )

	expect( parser.get( 'type' ) ).toBe( 'Sports' )
	expect( parser.get( 'section' ) ).toBe( 'SPORTS' )
	expect( parser.get( 'title' ) ).toBe( 'Milano Cortina Winter Olympics' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Closing Ceremony' )
})

test( 'A three-digit Glory event number', () =>
{
	const parser = ReleaseParser( 'Glory.103.1080p.WEB.h264-VERUM', 'X264-HD' )

	expect( parser.get( 'type' ) ).toBe( 'Sports' )
	expect( parser.get( 'section' ) ).toBe( 'SPORTS' )
})

test( 'A world snooker final keeps the round in the matchup', () =>
{
	const parser = ReleaseParser( 'World.Snooker.Championship.2026.Final.Shaun.Murphy.vs.Wu.Yize.Part.1.1080p.WEB.h264-EPOWORKS', 'X264-HD' )

	expect( parser.get( 'type' ) ).toBe( 'Sports' )
	expect( parser.get( 'section' ) ).toBe( 'SPORTS' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Final Shaun Murphy vs. Wu Yize Part 1' )
})

test( 'Beijing Olympic Games keeps the relay distance in the title', () =>
{
	const parser = ReleaseParser( 'Beijing.Olympic.Games.Swimming.Mens.4x100m.Freestyle.Final.WS.PDTV.XviD-NOsegmenT', 'TV-XViD' )

	expect( parser.get( 'type' ) ).toBe( 'Sports' )
	expect( parser.get( 'section' ) ).toBe( 'SPORTS' )
	expect( parser.get( 'title' ) ).toBe( 'Beijing Olympic Games Swimming Mens 4x100m Freestyle Final' )
	expect( parser.get( 'episode' ) ).toBeNull()
})

test( 'A relay distance in kilometres stays in the event title', () =>
{
	const parser = ReleaseParser( 'Winter.Olympics.2006.Nordic.Combinee.Cross.Country.Teams.4x5km.DSR.XviD-Hype', 'SPORTS' )

	expect( parser.get( 'type' ) ).toBe( 'Sports' )
	expect( parser.get( 'title' ) ).toBe( 'Winter Olympics' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Nordic Combinee Cross Country Teams 4x5km' )
	expect( parser.get( 'episode' ) ).toBeNull()
})
