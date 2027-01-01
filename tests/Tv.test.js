import { test, expect } from 'vitest'
import ReleaseParser from '../ReleaseParser.js'

test( 'TV #1 - Multiple episodes: 01-02', () =>
{
	const parser = ReleaseParser( 'Full.Metal.Panic.Eps.01-02.INTERNAL.SVCD.DVDrip.DUBBED.DIRFIX-USAnime', 'SVCD' )

	expect( parser.get( 'title' ) ).toBe( 'Full Metal Panic' )
	expect( parser.get( 'titleExtra' ) ).toBeNull()
	expect( parser.get( 'group' ) ).toBe( 'USAnime' )
	expect( parser.get( 'episode' ) ).toBe( '01-02' )
	expect( parser.get( 'flags' ) ).toEqual( [ 'DIRFiX', 'Dubbed', 'Internal' ] )
	expect( parser.get( 'source' ) ).toBe( 'DVDRip' )
	expect( parser.get( 'format' ) ).toBe( 'SVCD' )
	expect( parser.get( 'type' ) ).toBe( 'Anime' )
})

test( 'TV #2 - Special season + episode pattern: S2.E07', () =>
{
	const parser = ReleaseParser( '24.Twenty.Four.S2.E07.German.DVDRiP.Line.Dubbed.SVCD-SOF', 'SVCD' )

	expect( parser.get( 'title' ) ).toBe( '24 Twenty Four' )
	expect( parser.get( 'group' ) ).toBe( 'SOF' )
	expect( parser.get( 'season' ) ).toBe( 2 )
	expect( parser.get( 'episode' ) ).toBe( 7 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Line dubbed' ] )
	expect( parser.get( 'source' ) ).toBe( 'DVDRip' )
	expect( parser.get( 'format' ) ).toBe( 'SVCD' )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German' } )
	expect( parser.get( 'type' ) ).toBe( 'TV' )
	expect( parser.get( 'section' ) ).toBe( 'TV' )
})

test( 'TV #3 - Lots of numbers in title', () =>
{
	const parser = ReleaseParser( '24.S02E02.9.00.Uhr.bis.10.00.Uhr.German.DL.TV.Dubbed.DVDRip.SVCD.READ.NFO-c0nFuSed', 'TV' )

	expect( parser.get( 'title' ) ).toBe( '24' )
	expect( parser.get( 'titleExtra' ) ).toBe( '9 00 Uhr bis 10 00 Uhr' )
	expect( parser.get( 'group' ) ).toBe( 'c0nFuSed' )
	expect( parser.get( 'season' ) ).toBe( 2 )
	expect( parser.get( 'episode' ) ).toBe( 2 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'READNFO', 'TV Dubbed' ] )
	expect( parser.get( 'source' ) ).toBe( 'DVDRip' )
	expect( parser.get( 'format' ) ).toBe( 'SVCD' )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German', multi: 'Multilingual' } )
	expect( parser.get( 'type' ) ).toBe( 'TV' )
})

test( 'TV #4', () =>
{
	const parser = ReleaseParser( 'Direct.Talk.S09E09.Mizutani.Yoshihiro.Relief.Beds.Made.of.Cardboard.1080p.HDTV.H264-DARKFLiX', 'tv' )

	expect( parser.get( 'title' ) ).toBe( 'Direct Talk' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Mizutani Yoshihiro Relief Beds Made of Cardboard' )
	expect( parser.get( 'group' ) ).toBe( 'DARKFLiX' )
	expect( parser.get( 'season' ) ).toBe( 9 )
	expect( parser.get( 'episode' ) ).toBe( 9 )
	expect( parser.get( 'source' ) ).toBe( 'HDTV' )
	expect( parser.get( 'format' ) ).toBe( 'h264' )
	expect( parser.get( 'resolution' ) ).toBe( '1080p' )
	expect( parser.get( 'type' ) ).toBe( 'TV' )
	expect( parser.get( 'section' ) ).toBe( 'TV-HD-X264' )
})

test( 'TV #5 - No episode title given', () =>
{
	const parser = ReleaseParser( 'Dark.Net.S01E06.DOC.SUBFRENCH.720p.WEBRip.x264-TiMELiNE', 'tv' )

	expect( parser.get( 'title' ) ).toBe( 'Dark Net' )
	expect( parser.get( 'titleExtra' ) ).toBeNull()
	expect( parser.get( 'group' ) ).toBe( 'TiMELiNE' )
	expect( parser.get( 'season' ) ).toBe( 1 )
	expect( parser.get( 'episode' ) ).toBe( 6 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Docu', 'Subbed' ] )
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
	expect( parser.get( 'format' ) ).toBe( 'x264' )
	expect( parser.get( 'resolution' ) ).toBe( '720p' )
	expect( parser.get( 'type' ) ).toBe( 'TV' )
	expect( parser.get( 'section' ) ).toBe( 'DOCU' )
})

test( 'TV #6 - Old season + episode pattern: 2x14', () =>
{
	const parser = ReleaseParser( 'The.X-Files.2x14.Die.Hand.Die.Verletzt.DVDRip.XviD.MultiDub-VeLVeT', 'tv' )

	expect( parser.get( 'title' ) ).toBe( 'The X-Files' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Die Hand Die Verletzt' )
	expect( parser.get( 'group' ) ).toBe( 'VeLVeT' )
	expect( parser.get( 'season' ) ).toBe( 2 )
	expect( parser.get( 'episode' ) ).toBe( 14 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Dubbed' ] )
	expect( parser.get( 'source' ) ).toBe( 'DVDRip' )
	expect( parser.get( 'format' ) ).toBe( 'XViD' )
	expect( parser.get( 'type' ) ).toBe( 'TV' )
})

test( 'Magazine in the series title does not imply an ebook', () =>
{
	const parser = ReleaseParser( 'People.Magazine.Investigates.S02E10.WEB.x264-CROSSFIT', 'TV-WEB-X264' )

	expect( parser.get( 'type' ) ).toBe( 'TV' )
	expect( parser.get( 'title' ) ).toBe( 'People Magazine Investigates' )
	expect( parser.get( 'section' ) ).toBe( 'TV-WEB-X264' )
})

test( 'Dated WEB video without a resolution is TV', () =>
{
	const parser = ReleaseParser( 'Coronation.Street.2016.08.31.WEB.x264-HEAT', 'PRE' )

	expect( parser.get( 'title' ) ).toBe( 'Coronation Street' )
	expect( parser.get( 'type' ) ).toBe( 'TV' )
	expect( parser.get( 'section' ) ).toBe( 'TV-WEB-X264' )
})

test( 'Legacy TV-WEB-SD-X264 hint resolves to TV-WEB-X264', () =>
{
	const parser = ReleaseParser( 'The.Simpsons.QC.S34E05.FRENCH.WEB.H264-BAWLS', 'TV-WEB-SD-X264' )

	expect( parser.get( 'section' ) ).toBe( 'TV-WEB-X264' )
})

test( 'Vinyl in the episode title leaves the WEB source intact', () =>
{
	const parser = ReleaseParser( 'The.Bidding.Room.S06E07.Vintage.Bear.Signed.Vinyl.and.Swagger.Stick.1080p.WEBRip.x264-CBFM' )

	expect( parser.get( 'titleExtra' ) ).toBe( 'Vintage Bear Signed Vinyl and Swagger Stick' )
	expect( parser.get( 'season' ) ).toBe( 6 )
	expect( parser.get( 'episode' ) ).toBe( 7 )
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
	expect( parser.get( 'section' ) ).toBe( 'TV-WEB-HD-X264' )
})

test( 'Trainer in an episode title keeps the TV classification', () =>
{
	const parser = ReleaseParser( 'Die.Wilden.Kerle.2012.S02E04.Team.ohne.Trainer.German.720p.Webrip.x264-TVKiDS', 'TV-WEB-HD-X264' )

	expect( parser.get( 'titleExtra' ) ).toBe( 'Team ohne Trainer' )
	expect( parser.get( 'flags' ) ).toBeNull()
	expect( parser.get( 'type' ) ).toBe( 'TV' )
	expect( parser.get( 'section' ) ).toBe( 'TV-WEB-HD-X264' )
})

test( 'Explicit episode markers disambiguate Trainer without a codec', () =>
{
	const parser = ReleaseParser( 'Blue.Bloods.S05E09.MUL.Trainer-LETME', 'TV' )

	expect( parser.get( 'flags' ) ).toBeNull()
	expect( parser.get( 'type' ) ).toBe( 'TV' )
	expect( parser.get( 'section' ) ).toBe( 'TV' )
})

test( 'PPC video without a source is identified by its XviD format', () =>
{
	const parser = ReleaseParser( 'Miami.Vice.S01E19.XViD.PPC-POCKETEERS', 'TV-XViD' )

	expect( parser.get( 'source' ) ).toBeNull()
	expect( parser.get( 'format' ) ).toBe( 'XViD' )
	expect( parser.get( 'device' ) ).toBeNull()
	expect( parser.get( 'type' ) ).toBe( 'TV' )
	expect( parser.get( 'section' ) ).toBe( 'TV-XViD' )
})

test( 'PPC video retains the TV section', () =>
{
	const parser = ReleaseParser( 'Desperate.Housewives.S01E10.HDTV.XviD.PPC.REPACK-LTV', 'TV-XViD' )

	expect( parser.get( 'device' ) ).toBeNull()
	expect( parser.get( 'titleExtra' ) ).toBeNull()
	expect( parser.get( 'source' ) ).toBe( 'HDTV' )
	expect( parser.get( 'type' ) ).toBe( 'TV' )
	expect( parser.get( 'section' ) ).toBe( 'TV-XViD' )
})

test( 'TV #7 - Whole season without episode', () =>
{
	const parser = ReleaseParser( 'Riverdale.US.S05.PROPER.FRENCH.WEB.x264-STRINGERBELL', 'tv' )

	expect( parser.get( 'title' ) ).toBe( 'Riverdale' )
	expect( parser.get( 'group' ) ).toBe( 'STRINGERBELL' )
	expect( parser.get( 'season' ) ).toBe( 5 )
	expect( parser.get( 'episode' ) ).toBeNull()
	expect( parser.get( 'flags' ) ).toEqual( [ 'Proper' ] )
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
	expect( parser.get( 'format' ) ).toBe( 'x264' )
	expect( parser.get( 'language' ) ).toEqual( { fr: 'French' } )
	expect( parser.get( 'country' ) ).toBe( 'US' )
	expect( parser.get( 'type' ) ).toBe( 'TV' )
	expect( parser.get( 'section' ) ).toBe( 'TV-WEB-X264' )
})

test( 'TV #8 - Episode is 0 (needs dirfix but works)', () =>
{
	const parser = ReleaseParser( '72.Cutest.Animals.S01E0.German.DL.Doku.1080p.WEB.x264-BiGiNT', 'tv' )

	expect( parser.get( 'title' ) ).toBe( '72 Cutest Animals' )
	expect( parser.get( 'group' ) ).toBe( 'BiGiNT' )
	expect( parser.get( 'season' ) ).toBe( 1 )
	expect( parser.get( 'episode' ) ).toBe( '0' )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Docu' ] )
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
	expect( parser.get( 'format' ) ).toBe( 'x264' )
	expect( parser.get( 'resolution' ) ).toBe( '1080p' )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German', multi: 'Multilingual' } )
	expect( parser.get( 'type' ) ).toBe( 'TV' )
})

test( 'TV #9 - P2P with multi Audio and no extra title', () =>
{
	const parser = ReleaseParser( 'Gilmore.Girls.S05E01.720p.WEB-DL.AAC2.0.H.264-tK', 'tv' )

	expect( parser.get( 'title' ) ).toBe( 'Gilmore Girls' )
	expect( parser.get( 'titleExtra' ) ).toBeNull()
	expect( parser.get( 'group' ) ).toBe( 'tK' )
	expect( parser.get( 'season' ) ).toBe( 5 )
	expect( parser.get( 'episode' ) ).toBe( 1 )
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
	expect( parser.get( 'format' ) ).toBe( 'h264' )
	expect( parser.get( 'resolution' ) ).toBe( '720p' )
	expect( parser.get( 'audio' ) ).toEqual( [ 'AAC', '2.0' ] )
	expect( parser.get( 'type' ) ).toBe( 'TV' )
})

test( 'TV #10 - Year before Season + Episode', () =>
{
	const parser = ReleaseParser( 'Halo.2022.S01E06.POLISH.720p.WEB.H264-A4O', 'tv' )

	expect( parser.get( 'title' ) ).toBe( 'Halo' )
	expect( parser.get( 'group' ) ).toBe( 'A4O' )
	expect( parser.get( 'year' ) ).toBe( 2022 )
	expect( parser.get( 'season' ) ).toBe( 1 )
	expect( parser.get( 'episode' ) ).toBe( 6 )
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
	expect( parser.get( 'format' ) ).toBe( 'h264' )
	expect( parser.get( 'resolution' ) ).toBe( '720p' )
	expect( parser.get( 'language' ) ).toEqual( { pl: 'Polish' } )
	expect( parser.get( 'type' ) ).toBe( 'TV' )
})

test( 'TV #11 - Multiple lang in wrong format', () =>
{
	const parser = ReleaseParser( 'New.Amsterdam.2018.2x12.14.Anni.2.Mesi.8.Giorni.ITA-ENG.1080p.WEBMux.x264-NovaRi', 'tv' )

	expect( parser.get( 'title' ) ).toBe( 'New Amsterdam' )
	expect( parser.get( 'titleExtra' ) ).toBe( '14 Anni 2 Mesi 8 Giorni' )
	expect( parser.get( 'group' ) ).toBe( 'NovaRi' )
	expect( parser.get( 'year' ) ).toBe( 2018 )
	expect( parser.get( 'season' ) ).toBe( 2 )
	expect( parser.get( 'episode' ) ).toBe( 12 )
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
	expect( parser.get( 'format' ) ).toBe( 'x264' )
	expect( parser.get( 'resolution' ) ).toBe( '1080p' )
	expect( parser.get( 'language' ) ).toEqual( { en: 'English', it: 'Italian' } )
	expect( parser.get( 'type' ) ).toBe( 'TV' )
	expect( parser.toString() ).toContain( 'Language: English, Italian' )
})

test( 'TV - Episode title without a language or group', () =>
{
	const parser = ReleaseParser( 'New.Amsterdam.2018.S02E13.In.the.Graveyard.1080p.AMZN.Webrip.x265.10bit.EAC3.5.1.JBENTTAoE', 'tv' )

	expect( parser.get( 'title' ) ).toBe( 'New Amsterdam' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'In the Graveyard' )
	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
	expect( parser.get( 'year' ) ).toBe( 2018 )
	expect( parser.get( 'season' ) ).toBe( 2 )
	expect( parser.get( 'episode' ) ).toBe( 13 )
	expect( parser.get( 'source' ) ).toBe( 'Amazon' )
	expect( parser.get( 'format' ) ).toBe( 'x265' )
	expect( parser.get( 'resolution' ) ).toBe( '1080p' )
	expect( parser.get( 'audio' ) ).toEqual( [ '10BIT', 'EAC3', '5.1' ] )
	expect( parser.get( 'language' ) ).toBeNull()
	expect( parser.get( 'type' ) ).toBe( 'TV' )
	expect( parser.get( 'section' ) ).toBe( 'TV-WEB-HD-X265' )
})

test( 'TV #12 - rls with comma', () =>
{
	const parser = ReleaseParser( 'New.Amsterdam.2018.S02E12.14.Years,.2.Months,.8.Days.1080p.AMZN.Webrip.x265.10bit.EAC3.5.1.JBENTTAoE', 'tv' )

	expect( parser.get( 'title' ) ).toBe( 'New Amsterdam' )
	expect( parser.get( 'titleExtra' ) ).toBe( '14 Years 2 Months 8 Days' )
	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
	expect( parser.get( 'year' ) ).toBe( 2018 )
	expect( parser.get( 'season' ) ).toBe( 2 )
	expect( parser.get( 'episode' ) ).toBe( 12 )
	expect( parser.get( 'source' ) ).toBe( 'Amazon' )
	expect( parser.get( 'format' ) ).toBe( 'x265' )
	expect( parser.get( 'resolution' ) ).toBe( '1080p' )
	expect( parser.get( 'audio' ) ).toEqual( [ '10BIT', 'EAC3', '5.1' ] )
	expect( parser.get( 'type' ) ).toBe( 'TV' )
})

test( 'TV #13 - Complete Disc instead of episode', () =>
{
	const parser = ReleaseParser( 'Tulsa.King.S01D03.German.ML.COMPLETE.PAL.DVD9-NAiB', 'DVDR' )

	expect( parser.get( 'title' ) ).toBe( 'Tulsa King' )
	expect( parser.get( 'group' ) ).toBe( 'NAiB' )
	expect( parser.get( 'season' ) ).toBe( 1 )
	expect( parser.get( 'episode' ) ).toBeNull()
	expect( parser.get( 'disc' ) ).toBe( 3 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Complete' ] )
	expect( parser.get( 'format' ) ).toBe( 'DVDR' )
	expect( parser.get( 'resolution' ) ).toBe( 'PAL' )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German', multi: 'Multilingual' } )
	expect( parser.get( 'type' ) ).toBe( 'TV' )
	expect( parser.get( 'section' ) ).toBe( 'TV-DVDR' )
})

test( 'TV #14 - Episode pattern at beginning of release name', () =>
{
	const parser = ReleaseParser( '4x4.Ule.ja.Umber.Autoga.Colombias.S01E09.EE.1080p.WEB.h264-EMX', 'PRE' )

	expect( parser.get( 'title' ) ).toBe( '4x4 Ule ja Umber Autoga Colombias' )
	expect( parser.get( 'group' ) ).toBe( 'EMX' )
	expect( parser.get( 'season' ) ).toBe( 1 )
	expect( parser.get( 'episode' ) ).toBe( 9 )
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
	expect( parser.get( 'format' ) ).toBe( 'h264' )
	expect( parser.get( 'resolution' ) ).toBe( '1080p' )
	expect( parser.get( 'language' ) ).toEqual( { et: 'Estonian' } )
	expect( parser.get( 'type' ) ).toBe( 'TV' )
})

test( 'TV #15 - Docu with episode', () =>
{
	const parser = ReleaseParser( 'Speer.Et.Hitler.L.Architecte.Du.Diable.E03.FINAL.DOC.FRENCH.PDTV.XViD-BAWLS', 'tv-xvid' )

	expect( parser.get( 'title' ) ).toBe( 'Speer Et Hitler L Architecte Du Diable' )
	expect( parser.get( 'group' ) ).toBe( 'BAWLS' )
	expect( parser.get( 'episode' ) ).toBe( 3 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Docu', 'Final' ] )
	expect( parser.get( 'source' ) ).toBe( 'PDTV' )
	expect( parser.get( 'format' ) ).toBe( 'XViD' )
	expect( parser.get( 'language' ) ).toEqual( { fr: 'French' } )
	expect( parser.get( 'type' ) ).toBe( 'TV' )
})

test( 'TV #16 - French season and flags', () =>
{
	const parser = ReleaseParser( 'Friends.Saison5.Episode5-8.vo.subtitlefrench.DVDRIP.DivX-RoToTo', 'NDS' )

	expect( parser.get( 'title' ) ).toBe( 'Friends' )
	expect( parser.get( 'group' ) ).toBe( 'RoToTo' )
	expect( parser.get( 'season' ) ).toBe( 5 )
	expect( parser.get( 'episode' ) ).toBe( '5-8' )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Subbed' ] )
	expect( parser.get( 'source' ) ).toBe( 'DVDRip' )
	expect( parser.get( 'format' ) ).toBe( 'DiVX' )
	expect( parser.get( 'type' ) ).toBe( 'TV' )
	expect( parser.get( 'section' ) ).toBe( 'TV-XViD' )
})

test( 'TV #17 - Multiple episodes: E01-E02', () =>
{
	const parser = ReleaseParser( 'The.Last.Frontier.2025.S01E01-E02.1080p.WEB.H264-ETHEL', 'TV' )

	expect( parser.get( 'title' ) ).toBe( 'The Last Frontier' )
	expect( parser.get( 'group' ) ).toBe( 'ETHEL' )
	expect( parser.get( 'year' ) ).toBe( 2025 )
	expect( parser.get( 'season' ) ).toBe( 1 )
	expect( parser.get( 'episode' ) ).toBe( '01-02' )
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
	expect( parser.get( 'format' ) ).toBe( 'h264' )
	expect( parser.get( 'resolution' ) ).toBe( '1080p' )
	expect( parser.get( 'type' ) ).toBe( 'TV' )
})

test( 'TV #18 - Numeric title without an episode number', () =>
{
	const parser = ReleaseParser( 'Show.S01.1.1080p.WEB-GRP', 'tv' )

	expect( parser.get( 'episode' ) ).toBeNull()
	expect( parser.get( 'titleExtra' ) ).toBe( '1' )
})

test( 'TV #19 - Language immediately before a group with brackets', () =>
{
	const parser = ReleaseParser( 'Show.S01E01.German-PiRaTeS[TGx]', 'tv' )

	expect( parser.get( 'group' ) ).toBe( 'PiRaTeS[TGx]' )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German' } )
})

test( 'Numeric title after a single episode number', () =>
{
	const parser = ReleaseParser( 'Flog.It.S12E24.7.HDTV.x264-NO-NORiTE', 'TV-HD-X264' )

	expect( parser.get( 'episode' ) ).toBe( 24 )
	expect( parser.get( 'titleExtra' ) ).toBe( '7' )
})

test( 'A dot in the group name does not match a letter in the title', () =>
{
	// Synthetic boundary case. No matching TV release found in PreDB.
	const parser = ReleaseParser( 'Show.S01E01.German.Ordinary.1080p-O.dinary', 'tv' )

	expect( parser.get( 'language' ) ).toBeNull()
	expect( parser.get( 'group' ) ).toBe( 'O.dinary' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'German Ordinary' )
})

test( 'TV #20 - A numbered season on a complete NTSC disc stays TV', () =>
{
	const parser = ReleaseParser( 'Friends.Season.02.Disc.03.NTSC.COMPLETE.iNTERNAL.MSD-DVDR', 'TV-DVDR' )

	expect( parser.get( 'season' ) ).toBe( 2 )
	expect( parser.get( 'format' ) ).toBe( 'DVDR' )
	expect( parser.get( 'type' ) ).toBe( 'TV' )
})

test( 'TV #21 - Title with hyphens wrongully parsed to MusicVideo', () =>
{
	const parser = ReleaseParser( 'Saint-Pierre.S01E10.FiNAL.FRENCH.720p.WEB.H264-HEADER', 'TV' )

	expect( parser.get( 'title' ) ).toBe( 'Saint-Pierre' )
	expect( parser.get( 'season' ) ).toBe( 1 )
	expect( parser.get( 'episode' ) ).toBe( 10 )
	expect( parser.get( 'format' ) ).toBe( 'h264' )
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
	expect( parser.get( 'resolution' ) ).toBe( '720p' )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Final' ] )
	expect( parser.get( 'language' ) ).toEqual( { fr: 'French' } )
	expect( parser.get( 'type' ) ).toBe( 'TV' )
})

test( 'TV #22 - Dated HDTV show without a season or episode', () =>
{
	const parser = ReleaseParser( 'Jimmy.Kimmel.2016.05.10.Russell.Crowe.720p.HDTV.x264-CROOKS', 'TV-HD-X264' )

	expect( parser.get( 'type' ) ).toBe( 'TV' )
	expect( parser.get( 'title' ) ).toBe( 'Jimmy Kimmel' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Russell Crowe' )
})

test( 'Complete Blu-ray disc gets a TV disc section', () =>
{
	const parser = ReleaseParser( 'Torchwood.S02.D03.COMPLETE.BLURAY-MSD' )

	expect( parser.get( 'type' ) ).toBe( 'TV' )
	expect( parser.get( 'section' ) ).toBe( 'TV-BLURAY' )
})

test( 'WEB HD without a supported section codec falls back to TV-HD', () =>
{
	const parser = ReleaseParser( 'The.Kardashians.S08E04.POLISH.2160p.WEB.VP9-FLAME' )

	expect( parser.get( 'type' ) ).toBe( 'TV' )
	expect( parser.get( 'section' ) ).toBe( 'TV-HD' )
})

test( 'An NHL episode containing vs remains TV', () =>
{
	const parser = ReleaseParser( 'NHL.S01E03.vs.iNTERNAL.XViD-RAS', 'TV-XViD' )

	expect( parser.get( 'type' ) ).toBe( 'TV' )
	expect( parser.get( 'section' ) ).toBe( 'TV-XViD' )
})

test( 'A hyphenated series title and episode metadata do not form a group', () =>
{
	const parser = ReleaseParser( 'The.Baby-Sitters.Club.2020.S01E02.DUTCH.1080p.WEB', 'TV-HD' )

	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
	expect( parser.get( 'title' ) ).toBe( 'The Baby-Sitters Club' )
	expect( parser.get( 'season' ) ).toBe( 1 )
	expect( parser.get( 'episode' ) ).toBe( 2 )
	expect( parser.get( 'language' ) ).toEqual( { nl: 'Dutch' } )
})

test( 'A single zero is a numeric group name', () =>
{
	const parser = ReleaseParser( 'Supernanny.S04E02.PDTV.XviD-0', 'TV-XViD' )

	expect( parser.get( 'group' ) ).toBe( '0' )
})

test( 'A long alphanumeric group is preserved in full', () =>
{
	const parser = ReleaseParser( 'The.Curse.2023.S01E09.2160p.WEB.H265-TheNurseHasACurseThatSheCanOnlyConverseInReverseItsTheWorst', 'TV-WEB-HD-X265' )

	expect( parser.get( 'group' ) ).toBe( 'TheNurseHasACurseThatSheCanOnlyConverseInReverseItsTheWorst' )
})

test( 'A Formula 1 documentary series is TV', () =>
{
	const parser = ReleaseParser( 'Formula.1.Drive.to.Survive.S03E01.1080p.WEB.H264-WHOSNEXT', 'TV-WEB-HD-X264' )

	expect( parser.get( 'type' ) ).toBe( 'TV' )
	expect( parser.get( 'section' ) ).toBe( 'TV-WEB-HD-X264' )
})

test( 'A year in the Glory series is not an event number', () =>
{
	const parser = ReleaseParser( 'Glory.2026.S01E01.1080p.WEB.h264-EDITH', 'TV-WEB-HD-X264' )

	expect( parser.get( 'type' ) ).toBe( 'TV' )
	expect( parser.get( 'section' ) ).toBe( 'TV-WEB-HD-X264' )
})

test( 'A Top Gear special about the Winter Olympics is not an event', () =>
{
	const parser = ReleaseParser( 'Top.Gear.Winter.Olympics.WS.PDTV.XviD-GOTHiC', 'TV-XViD' )

	expect( parser.get( 'type' ) ).not.toBe( 'Sports' )
	expect( parser.get( 'section' ) ).not.toBe( 'SPORTS' )
})

test( 'A boxing documentary keeps the matchup and the DOCU section', () =>
{
	const parser = ReleaseParser( 'Boxen.Schwergewicht.2011.12.03.Robert.Helenius.vs.Dereck.Chisora.GERMAN.DOKU.WS.HDTV.720p.x264-SiTiN', 'DOCU' )

	expect( parser.get( 'type' ) ).toBe( 'TV' )
	expect( parser.get( 'section' ) ).toBe( 'DOCU' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Robert Helenius vs. Dereck Chisora' )
	expect( parser.isType( 'sports' ) ).toBe( false )
})
