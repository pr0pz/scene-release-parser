import { test, expect } from 'vitest'
import ReleaseParser from '../ReleaseParser.js'

test( 'Anime #1', () =>
{
	const parser = ReleaseParser( 'Bastard.Episode4.Dubbed.OAV.DVDRip.XviD-DVDiSO', 'XVID' )

	expect( parser.get( 'title' ) ).toBe( 'Bastard' )
	expect( parser.get( 'titleExtra' ) ).toBeNull()
	expect( parser.hasAttribute( [ 'Anime', 'ova' ], 'flags' ) ).toBe( true )
	expect( parser.get( 'group' ) ).toBe( 'DVDiSO' )
	expect( parser.get( 'episode' ) ).toBe( 4 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Dubbed', 'OVA' ] )
	expect( parser.get( 'source' ) ).toBe( 'DVDRip' )
	expect( parser.get( 'format' ) ).toBe( 'XViD' )
	expect( parser.get( 'type' ) ).toBe( 'Anime' )
})

test( 'Anime #2', () =>
{
	const parser = ReleaseParser( 'Kurokos.Basketball.2nd.Season.NG-shuu.Specials.E06.German.Subbed.2014.ANiME.BDRiP.x264-STARS', 'anime' )

	expect( parser.get( 'title' ) ).toBe( 'Kurokos Basketball 2nd Season NG-shuu Specials' )
	expect( parser.get( 'group' ) ).toBe( 'STARS' )
	expect( parser.get( 'year' ) ).toBe( 2014 )
	expect( parser.get( 'episode' ) ).toBe( 6 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Anime', 'Subbed' ] )
	expect( parser.get( 'source' ) ).toBe( 'BDRip' )
	expect( parser.get( 'format' ) ).toBe( 'x264' )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German' } )
	expect( parser.get( 'type' ) ).toBe( 'Anime' )
})

test( 'Anime #3', () =>
{
	const parser = ReleaseParser( 'Pokemon.23.Der.Film.Geheimnisse.des.Dschungels.German.2020.ANiME.DL.EAC3D.1080p.BluRay.x264-STARS', 'anime' )

	expect( parser.get( 'title' ) ).toBe( 'Pokemon 23 Der Film Geheimnisse des Dschungels' )
	expect( parser.get( 'group' ) ).toBe( 'STARS' )
	expect( parser.get( 'year' ) ).toBe( 2020 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Anime' ] )
	expect( parser.get( 'source' ) ).toBe( 'Bluray' )
	expect( parser.get( 'format' ) ).toBe( 'x264' )
	expect( parser.get( 'resolution' ) ).toBe( '1080p' )
	expect( parser.get( 'audio' ) ).toBe( 'EAC3D' )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German', multi: 'Multilingual' } )
	expect( parser.get( 'type' ) ).toBe( 'Anime' )
})

test( 'Anime #4 - Some rare flags and sources', () =>
{
	const parser = ReleaseParser( 'Romance.Is.In.The.Flash.Of.The.Sword.II.EP01.FANSUBFRENCH.HENTAi.RAWRiP.XViD-Lolicon', 'subs' )

	expect( parser.get( 'title' ) ).toBe( 'Romance Is In The Flash Of The Sword II' )
	expect( parser.get( 'group' ) ).toBe( 'Lolicon' )
	expect( parser.get( 'episode' ) ).toBe( 1 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Hentai', 'Subbed' ] )
	expect( parser.get( 'source' ) ).toBe( 'RAWRiP' )
	expect( parser.get( 'format' ) ).toBe( 'XViD' )
	expect( parser.get( 'type' ) ).toBe( 'Anime' )
})

test( 'Anime #5 - Extra title example', () =>
{
	const parser = ReleaseParser( 'Spy.x.Family.E04.Elterngespraech.an.der.Eliteschule.German.2022.ANiME.DL.BDRiP.x264-STARS', 'anime' )

	expect( parser.get( 'title' ) ).toBe( 'Spy x Family' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Elterngespraech an der Eliteschule' )
	expect( parser.get( 'group' ) ).toBe( 'STARS' )
	expect( parser.get( 'year' ) ).toBe( 2022 )
	expect( parser.get( 'episode' ) ).toBe( 4 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Anime' ] )
	expect( parser.get( 'source' ) ).toBe( 'BDRip' )
	expect( parser.get( 'format' ) ).toBe( 'x264' )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German', multi: 'Multilingual' } )
	expect( parser.get( 'type' ) ).toBe( 'Anime' )
})

test( 'Anime #6 - Mixed-case group identifies anime without a section', () =>
{
	const parser = ReleaseParser( 'Kokoro.Connect.E12.720p.BluRay.x264-URANiME' )

	expect( parser.get( 'type' ) ).toBe( 'Anime' )
	expect( parser.get( 'episode' ) ).toBe( 12 )
	expect( parser.get( 'section' ) ).toBe( 'ANiME' )
})

test( 'Anime #7 - Underscore between episode numbers', () =>
{
	const parser = ReleaseParser( 'Last.Exile.Eps.13_14.Dubbed.R1.DVDRip.SVCD-USAnime', 'SVCD' )

	expect( parser.get( 'type' ) ).toBe( 'Anime' )
	expect( parser.get( 'episode' ) ).toBe( '13-14' )
	expect( parser.get( 'titleExtra' ) ).toBeNull()
})

test( 'Anime #8 - Preserve the fractional part of an episode', () =>
{
	const parser = ReleaseParser( 'The.Promised.Neverland.2nd.Season.E05.5.German.2021.ANiME.DL.BDRiP.x264-STARS', 'ANiME' )

	expect( parser.get( 'episode' ) ).toBe( 5 )
	expect( parser.get( 'titleExtra' ) ).toBe( '5' )
})

test( 'Anime #9 - Repeated E in an episode range', () =>
{
	const parser = ReleaseParser( 'Blood.Plus.S01E01-E04.ANIME.SPANiSH.DVDRIP.X264-LPH', 'ANiME' )

	expect( parser.get( 'episode' ) ).toBe( '01-04' )
	expect( parser.get( 'titleExtra' ) ).toBeNull()
})

test( 'Anime section survives a TV episode match', () =>
{
	const parser = ReleaseParser( 'One.Piece.Eps05-06.SVCD.Subbed-UMP', 'ANiME' )

	expect( parser.get( 'type' ) ).toBe( 'TV' )
	expect( parser.get( 'section' ) ).toBe( 'ANiME' )
})

test( 'A group starting with a dot cannot identify anime', () =>
{
	const parser = ReleaseParser( 'Samurai.7.Ep09-.Anime_People', 'PRE' )

	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
	expect( parser.get( 'type' ) ).toBe( 'TV' )
})
