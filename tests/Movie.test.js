import { test, expect } from 'vitest'
import ReleaseParser from '../ReleaseParser.js'

test( 'A month in a WEB movie title and the release year do not imply TV', () =>
{
	const parser = ReleaseParser( 'Goodbye.June.2025.POLISH.WEB.H264-FLAME', 'X264' )

	expect( parser.get( 'title' ) ).toBe( 'Goodbye June' )
	expect( parser.get( 'type' ) ).toBe( 'Movie' )
	expect( parser.get( 'section' ) ).toBe( 'X264' )
})

test( 'Movies #1', () =>
{
	const parser = ReleaseParser( 'Harry.Potter.und.die.Kammer.des.Schreckens.TS.Line.Dubbed.German.INTERNAL.VCD.CD2.REPACK-TGSC', 'Apps' )

	expect( parser.get( 'title' ) ).toBe( 'Harry Potter und die Kammer des Schreckens' )
	expect( parser.get( 'group' ) ).toBe( 'TGSC' )
	expect( parser.get( 'disc' ) ).toBe( 2 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Internal', 'Line dubbed', 'Repack' ] )
	expect( parser.get( 'source' ) ).toBe( 'Telesync' )
	expect( parser.get( 'format' ) ).toBe( 'VCD' )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German' } )
	expect( parser.get( 'type' ) ).toBe( 'Movie' )
	expect( parser.get( 'section' ) ).toBe( 'VCD' )
})

test( 'Movies #2', () =>
{
	const parser = ReleaseParser( 'Sweet.Home.Alabama.SCREENER.Line.Dubbed.German.VCD-TGSC', 'Screener' )

	expect( parser.get( 'title' ) ).toBe( 'Sweet Home Alabama' )
	expect( parser.get( 'group' ) ).toBe( 'TGSC' )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Line dubbed' ] )
	expect( parser.get( 'source' ) ).toBe( 'Screener' )
	expect( parser.get( 'format' ) ).toBe( 'VCD' )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German' } )
	expect( parser.get( 'type' ) ).toBe( 'Movie' )
})

test( 'Movies #3', () =>
{
	const parser = ReleaseParser( 'Die.Bourne.Verschwoerung.German.2004.INTERNAL.No.Bock.uff.Proper.READ.NFO.AC3.Dubbed.DL.DVDR-Cinemaniacs', 'DVDR' )

	expect( parser.get( 'title' ) ).toBe( 'Die Bourne Verschwoerung' )
	expect( parser.get( 'group' ) ).toBe( 'Cinemaniacs' )
	expect( parser.get( 'year' ) ).toBe( 2004 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Dubbed', 'Internal', 'Proper', 'READNFO' ] )
	expect( parser.get( 'format' ) ).toBe( 'DVDR' )
	expect( parser.get( 'audio' ) ).toBe( 'AC3' )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German', multi: 'Multilingual' } )
	expect( parser.get( 'type' ) ).toBe( 'Movie' )
})

test( 'Movies #4', () =>
{
	const parser = ReleaseParser( 'Gegen.den.Strom.2018.German.AC3D.DL.1080p.BluRay.x264-SAVASTANOS', 'X264' )

	expect( parser.get( 'title' ) ).toBe( 'Gegen den Strom' )
	expect( parser.get( 'group' ) ).toBe( 'SAVASTANOS' )
	expect( parser.get( 'year' ) ).toBe( 2018 )
	expect( parser.get( 'source' ) ).toBe( 'Bluray' )
	expect( parser.get( 'format' ) ).toBe( 'x264' )
	expect( parser.get( 'resolution' ) ).toBe( '1080p' )
	expect( parser.get( 'audio' ) ).toBe( 'AC3D' )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German', multi: 'Multilingual' } )
	expect( parser.get( 'type' ) ).toBe( 'Movie' )
	expect( parser.get( 'section' ) ).toBe( 'X264-HD' )
})

test( 'Movies #5 - Version in name: falsely parsing a version', () =>
{
	const parser = ReleaseParser( 'Burial.Ground.The.Nights.Of.Terror.1981.DUBBED.GRINDHOUSE.VERSION.1080P.BLURAY.X264-WATCHABLE', 'X264' )

	expect( parser.get( 'title' ) ).toBe( 'Burial Ground The Nights Of Terror' )
	expect( parser.get( 'group' ) ).toBe( 'WATCHABLE' )
	expect( parser.get( 'year' ) ).toBe( 1981 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Dubbed' ] )
	expect( parser.get( 'source' ) ).toBe( 'Bluray' )
	expect( parser.get( 'format' ) ).toBe( 'x264' )
	expect( parser.get( 'resolution' ) ).toBe( '1080p' )
	expect( parser.get( 'version' ) ).toBeNull()
	expect( parser.get( 'type' ) ).toBe( 'Movie' )
})

test( 'Movies #6', () =>
{
	const parser = ReleaseParser( 'Batman.v.Superman.Dawn.of.Justice.2016.IMAX.German.DL.TrueHD.Atmos.DUBBED.2160p.UHD.BluRay.x265-GSG9', 'PRE' )

	expect( parser.get( 'title' ) ).toBe( 'Batman v Superman Dawn of Justice' )
	expect( parser.get( 'group' ) ).toBe( 'GSG9' )
	expect( parser.get( 'year' ) ).toBe( 2016 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Dubbed', 'IMAX' ] )
	expect( parser.get( 'source' ) ).toBe( 'Bluray' )
	expect( parser.get( 'format' ) ).toBe( 'x265' )
	expect( parser.get( 'resolution' ) ).toBe( '2160p' )
	expect( parser.get( 'audio' ) ).toEqual( [ 'Dolby Atmos', 'Dolby trueHD' ] )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German', multi: 'Multilingual' } )
	expect( parser.get( 'type' ) ).toBe( 'Movie' )
})

test( 'Movies #7 - Lots of flags', () =>
{
	const parser = ReleaseParser( 'Wonder.Woman.1984.2020.IMAX.German.UHDBD.2160p.DV.HDR10.HEVC.TrueHD.DL.Remux-pmHD', '0DAY' )

	expect( parser.get( 'title' ) ).toBe( 'Wonder Woman 1984' )
	expect( parser.get( 'group' ) ).toBe( 'pmHD' )
	expect( parser.get( 'year' ) ).toBe( 2020 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Dolby Vision', 'HDR10', 'IMAX', 'Remux' ] )
	expect( parser.get( 'source' ) ).toBe( 'UHDBD' )
	expect( parser.get( 'format' ) ).toBe( 'HEVC' )
	expect( parser.get( 'resolution' ) ).toBe( '2160p' )
	expect( parser.get( 'audio' ) ).toBe( 'Dolby trueHD' )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German', multi: 'Multilingual' } )
	expect( parser.get( 'type' ) ).toBe( 'Movie' )
	expect( parser.get( 'section' ) ).toBe( 'X265-HD' )
})

test( 'Movies #8 - Multiple Audio', () =>
{
	const parser = ReleaseParser( 'Cloudy.With.A.Chance.Of.Meatballs.2009.NORDIC.DTS-HD.DTS.AC3.NORDICSUBS.1080p.BluRay.x264-TUSAHD', 'X264' )

	expect( parser.get( 'title' ) ).toBe( 'Cloudy With A Chance Of Meatballs' )
	expect( parser.get( 'group' ) ).toBe( 'TUSAHD' )
	expect( parser.get( 'year' ) ).toBe( 2009 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Subbed' ] )
	expect( parser.get( 'source' ) ).toBe( 'Bluray' )
	expect( parser.get( 'format' ) ).toBe( 'x264' )
	expect( parser.get( 'resolution' ) ).toBe( '1080p' )
	expect( parser.get( 'audio' ) ).toEqual( [ 'AC3', 'DTS', 'DTS-HD' ] )
	expect( parser.get( 'language' ) ).toEqual( { nordic: 'Nordic' } )
	expect( parser.get( 'type' ) ).toBe( 'Movie' )
})

test( 'Movies #9 - P2P, lots of stuff', () =>
{
	const parser = ReleaseParser( 'Angel.Heart.1987.German.DTSMAD.5.1.DL.2160p.UHD.BluRay.HDR.DV.HEVC.Remux-HDSource', 'BluRay' )

	expect( parser.get( 'title' ) ).toBe( 'Angel Heart' )
	expect( parser.get( 'group' ) ).toBe( 'HDSource' )
	expect( parser.get( 'year' ) ).toBe( 1987 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Dolby Vision', 'HDR', 'Remux' ] )
	expect( parser.get( 'source' ) ).toBe( 'Bluray' )
	expect( parser.get( 'format' ) ).toBe( 'HEVC' )
	expect( parser.get( 'resolution' ) ).toBe( '2160p' )
	expect( parser.get( 'audio' ) ).toEqual( [ 'DTS-HD MA', '5.1' ] )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German', multi: 'Multilingual' } )
	expect( parser.get( 'type' ) ).toBe( 'Movie' )
})

test( 'Movies #10 - Multiple lang codes', () =>
{
	const parser = ReleaseParser( 'Animals.United.2010.Audiopack.Dk.No.Fi.DVDRip.XviD-DiGiCo', 'XVID' )

	expect( parser.get( 'title' ) ).toBe( 'Animals United' )
	expect( parser.get( 'group' ) ).toBe( 'DiGiCo' )
	expect( parser.get( 'year' ) ).toBe( 2010 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Audiopack' ] )
	expect( parser.get( 'source' ) ).toBe( 'DVDRip' )
	expect( parser.get( 'format' ) ).toBe( 'XViD' )
	expect( parser.get( 'language' ) ).toEqual( { dk: 'Danish', fi: 'Finnish', no: 'Norwegian' } )
	expect( parser.get( 'type' ) ).toBe( 'Movie' )
})

test( 'Movies #11 - No group at the end', () =>
{
	const parser = ReleaseParser( 'Intruders.Die.Aliens.Sind.Unter.Uns.1992.Uncut.German.AC3.DVDRiP.XviD', 'x265' )

	expect( parser.get( 'title' ) ).toBe( 'Intruders Die Aliens Sind Unter Uns' )
	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
	expect( parser.get( 'year' ) ).toBe( 1992 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Uncut' ] )
	expect( parser.get( 'source' ) ).toBe( 'DVDRip' )
	expect( parser.get( 'format' ) ).toBe( 'XViD' )
	expect( parser.get( 'audio' ) ).toBe( 'AC3' )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German' } )
	expect( parser.get( 'type' ) ).toBe( 'Movie' )
})

test( 'Movies #12 - Flags in title, dont parse episode', () =>
{
	const parser = ReleaseParser( 'Der.Herr.Der.Ringe.Die.Gefaehrten.SPECIAL.EXTENDED.EDITION.2001.German.DL.1080p.BluRay.AVC.READ.NFO.PROPER-AVCBD', 'BLURAY-AVC' )

	expect( parser.get( 'title' ) ).toBe( 'Der Herr Der Ringe Die Gefaehrten' )
	expect( parser.get( 'group' ) ).toBe( 'AVCBD' )
	expect( parser.get( 'year' ) ).toBe( 2001 )
	expect( parser.get( 'episode' ) ).toBeNull()
	expect( parser.get( 'flags' ) ).toEqual( [ 'Extended', 'Proper', 'READNFO', 'Special Edition' ] )
	expect( parser.get( 'source' ) ).toBe( 'Bluray' )
	expect( parser.get( 'format' ) ).toBe( 'AVC' )
	expect( parser.get( 'resolution' ) ).toBe( '1080p' )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German', multi: 'Multilingual' } )
	expect( parser.get( 'type' ) ).toBe( 'Movie' )
	expect( parser.get( 'section' ) ).toBe( 'BLURAY-AVC' )
})

test( 'Movies #13 - Special char in title', () =>
{
	const parser = ReleaseParser( 'Hansel.&.Gretel.Witch.Hunters..2013.DiRFiX.NTSC.MULTi.DVDR-FUTiL', 'PRE' )

	expect( parser.get( 'title' ) ).toBe( 'Hansel & Gretel Witch Hunters' )
	expect( parser.get( 'group' ) ).toBe( 'FUTiL' )
	expect( parser.get( 'year' ) ).toBe( 2013 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'DIRFiX' ] )
	expect( parser.get( 'format' ) ).toBe( 'DVDR' )
	expect( parser.get( 'resolution' ) ).toBe( 'NTSC' )
	expect( parser.get( 'language' ) ).toEqual( { multi: 'Multilingual' } )
	expect( parser.get( 'type' ) ).toBe( 'Movie' )
	expect( parser.get( 'section' ) ).toBe( 'DVDR' )
})

test( 'Movies #14 - Don\'t falsely parse season', () =>
{
	const parser = ReleaseParser( 'V.H.S.94.2021.BluRay.1080p.DTS-HD.MA.5.1.AVC-GROUPNAME', 'PRE' )

	expect( parser.get( 'title' ) ).toBe( 'V H S 94' )
	expect( parser.get( 'group' ) ).toBe( 'GROUPNAME' )
	expect( parser.get( 'year' ) ).toBe( 2021 )
	expect( parser.get( 'season' ) ).toBeNull()
	expect( parser.get( 'source' ) ).toBe( 'Bluray' )
	expect( parser.get( 'format' ) ).toBe( 'AVC' )
	expect( parser.get( 'resolution' ) ).toBe( '1080p' )
	expect( parser.get( 'audio' ) ).toEqual( [ 'DTS-HD MA', '5.1' ] )
	expect( parser.get( 'type' ) ).toBe( 'Movie' )
})

test( 'Movies #15 - Don\'t falsely parse movie as tv show + special group chars', () =>
{
	const parser = ReleaseParser( 'Pay.the.Ghost.2015.1080p.HULU.WEB-DL.DDP.5.1.H.264-PiRaTeS[TGx]', 'PRE' )

	expect( parser.get( 'title' ) ).toBe( 'Pay the Ghost' )
	expect( parser.get( 'group' ) ).toBe( 'PiRaTeS[TGx]' )
	expect( parser.get( 'year' ) ).toBe( 2015 )
	expect( parser.get( 'season' ) ).toBeNull()
	expect( parser.get( 'episode' ) ).toBeNull()
	expect( parser.get( 'source' ) ).toBe( 'Hulu' )
	expect( parser.get( 'resolution' ) ).toBe( '1080p' )
	expect( parser.get( 'audio' ) ).toEqual( [ 'Dolby Digital Plus', '5.1' ] )
	expect( parser.get( 'type' ) ).toBe( 'Movie' )
	expect( parser.get( 'section' ) ).toBe( 'MOViES-HD' )
})

test( 'Movies #16 - Hyphenated movie title mistaken for a music video (issue #13)', () =>
{
	const parser = ReleaseParser( 'Spider-Man.3.2007.1080p.BluRay.DDP.5.1.x264-GROUP', 'PRE' )

	expect( parser.get( 'title' ) ).toBe( 'Spider-Man 3' )
	expect( parser.get( 'titleExtra' ) ).toBeNull()
	expect( parser.get( 'group' ) ).toBe( 'GROUP' )
	expect( parser.get( 'year' ) ).toBe( 2007 )
	expect( parser.get( 'source' ) ).toBe( 'Bluray' )
	expect( parser.get( 'format' ) ).toBe( 'x264' )
	expect( parser.get( 'resolution' ) ).toBe( '1080p' )
	expect( parser.get( 'audio' ) ).toEqual( [ 'Dolby Digital Plus', '5.1' ] )
	expect( parser.get( 'type' ) ).toBe( 'Movie' )
})

test( 'Movies #17 - PAL COMPLETE before another flag', () =>
{
	const parser = ReleaseParser( 'Last.Orders.2001.PAL.COMPLETE.LiMiTED-PWRDVDR', 'DVDR' )

	expect( parser.get( 'format' ) ).toBe( 'DVDR' )
})

test( 'Movies #18 - DVD format joined to PAL', () =>
{
	const parser = ReleaseParser( 'James.Bond.007.Casino.Royale.2006.DE.3DISC.GERMAN.DL.COMPLETE.PALDVD9-iNRi', 'DVDR' )

	expect( parser.get( 'format' ) ).toBe( 'DVDR' )
})

test( 'Movies #19 - Fee in the title is not an episode number', () =>
{
	const parser = ReleaseParser( 'Finders.Fee.2001.PAL.COMPLETE.DVDR-T4MDVD', 'DVDR' )

	expect( parser.get( 'type' ) ).toBe( 'Movie' )
	expect( parser.get( 'episode' ) ).toBeNull()
	expect( parser.get( 'title' ) ).toBe( 'Finders Fee' )
})

test( 'Subpack without a video format or HD resolution', () =>
{
	const parser = ReleaseParser( '007.Die.Another.Day.DVDRip.SUBPACK-FIXRUS' )

	expect( parser.get( 'type' ) ).toBe( 'Movie' )
	expect( parser.get( 'section' ) ).toBe( 'SUBPACK' )
})

test( 'Trailer flag takes precedence over SVCD', () =>
{
	const parser = ReleaseParser( 'Hollywood.Homicide.TRAiLER.SVCD-KEBAB' )

	expect( parser.get( 'type' ) ).toBe( 'Movie' )
	expect( parser.get( 'section' ) ).toBe( 'TRAiLER' )
})

test( 'A movie year after F1 does not identify a race', () =>
{
	const parser = ReleaseParser( 'F1.2025.German.DL.2160p.UHD.BluRay.x265-VoV', 'X265-HD' )

	expect( parser.get( 'type' ) ).toBe( 'Movie' )
	expect( parser.get( 'section' ) ).toBe( 'X265-HD' )
})

test( 'A bare Blu-ray source keeps its disc section', () =>
{
	const parser = ReleaseParser( 'Toast.2010.BDr-TRUEDEF', 'PRE' )

	expect( parser.get( 'source' ) ).toBe( 'Bluray' )
	expect( parser.get( 'format' ) ).toBeNull()
	expect( parser.get( 'section' ) ).toBe( 'BLURAY' )
})

test( 'Norwegian is detected once PDTV identifies the HR flag', () =>
{
	const parser = ReleaseParser( 'Trondheimsreisen.2019.NORWEGiAN.HR.PDTV.x264-SKRiTT', 'TV-X264' )

	expect( parser.get( 'source' ) ).toBe( 'PDTV' )
	expect( parser.get( 'flags' ) ).toEqual( [ 'HR' ] )
	expect( parser.get( 'language' ) ).toEqual( { no: 'Norwegian' } )
})

test( 'A lone separator is not a group', () =>
{
	const parser = ReleaseParser( 'The.Interpreter.PAL.NL.DVDr-.', 'DVDR' )

	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
})

test( 'A group with an unmatched closing bracket is rejected', () =>
{
	const parser = ReleaseParser( 'The.Equalizer.BDRiP.LD.GERMAN.x264-RELiABLE]', 'X264' )

	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
})

// Synthetic bracket variants of the release above. No matching suffixes found in PreDB.
test( 'A group with an unmatched opening bracket is rejected', () =>
{
	const parser = ReleaseParser( 'The.Equalizer.BDRiP.LD.GERMAN.x264-[RELiABLE', 'X264' )

	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
})

test( 'A group with reversed brackets is rejected', () =>
{
	const parser = ReleaseParser( 'The.Equalizer.BDRiP.LD.GERMAN.x264-RELiABLE]TGx[', 'X264' )

	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
})

test( 'A group with two bracket pairs is rejected', () =>
{
	const parser = ReleaseParser( 'The.Equalizer.BDRiP.LD.GERMAN.x264-[RELiABLE][TGx]', 'X264' )

	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
})

test( 'A group with nested brackets is rejected', () =>
{
	const parser = ReleaseParser( 'The.Equalizer.BDRiP.LD.GERMAN.x264-RELiABLE[[TGx]]', 'X264' )

	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
})

test( 'A group with an empty bracket pair is rejected', () =>
{
	const parser = ReleaseParser( 'The.Equalizer.BDRiP.LD.GERMAN.x264-RELiABLE[]', 'X264' )

	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
})

test( 'A bracketed group needs at least one letter or digit', () =>
{
	const parser = ReleaseParser( 'The.Equalizer.BDRiP.LD.GERMAN.x264-[._]', 'X264' )

	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
})

test( 'WATCHi(N)T preserves parentheses inside the group name', () =>
{
	const parser = ReleaseParser( 'Delicatessen.1991.GERMAN.DVDRIP.X264-WATCHi(N)T', 'X264' )

	expect( parser.get( 'group' ) ).toBe( 'WATCHi(N)T' )
	expect( parser.hasValidGroup() ).toBe( true )
})

test( 'An Olympic history film keeps its movie section', () =>
{
	const parser = ReleaseParser( 'The.Olympic.Games.as.They.Were.Practiced.in.Ancient.Greece.1924.720p.BluRay.x264-SUMMERX', 'X264-HD' )

	expect( parser.get( 'type' ) ).toBe( 'Movie' )
	expect( parser.get( 'section' ) ).toBe( 'X264-HD' )
	expect( parser.get( 'title' ) ).toBe( 'The Olympic Games as They Were Practiced in Ancient Greece' )
})

test( 'A documentary tag takes precedence over a SPORTS fallback', () =>
{
	const parser = ReleaseParser( 'WWE.C.04.Give.Miss.2006.Bootleg.DVDRip.2007.DOKU-SAW', 'SPORTS' )

	expect( parser.get( 'type' ) ).toBe( 'Movie' )
	expect( parser.get( 'section' ) ).toBe( 'DOCU' )
})

test( 'A World Cup documentary keeps its title after the tournament year', () =>
{
	const parser = ReleaseParser( 'FIFA.World.Cup.2014.-.Road.to.Maracana.German.DOKU.WS.BDRiP.x264-TV4A', 'SPORTS' )

	expect( parser.get( 'type' ) ).toBe( 'Movie' )
	expect( parser.get( 'section' ) ).toBe( 'DOCU' )
	expect( parser.get( 'title' ) ).toBe( 'FIFA World Cup' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Road to Maracana' )
})
