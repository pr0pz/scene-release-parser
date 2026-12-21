import { test, expect } from 'vitest'
import ReleaseParser from '../ReleaseParser.js'

test( 'Music #1', () =>
{
	const parser = ReleaseParser( 'The.Dells.vs.The.Dramatics.LP-(1974)-diss', 'MP3' )

	expect( parser.get( 'title' ) ).toBe( 'The Dells vs. The Dramatics LP' )
	expect( parser.get( 'group' ) ).toBe( 'diss' )
	expect( parser.get( 'year' ) ).toBe( 1974 )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #2', () =>
{
	const parser = ReleaseParser( 'Zenhiser.Prophet.5.FX.WAV-SONiTUS', '0day' )

	expect( parser.get( 'title' ) ).toBe( 'Zenhiser Prophet 5 FX' )
	expect( parser.get( 'group' ) ).toBe( 'SONiTUS' )
	expect( parser.get( 'format' ) ).toBe( 'WAV' )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #3', () =>
{
	const parser = ReleaseParser( 'Victoria_feat._Sledge-Wanna_Be_(More_Than_Your_Lover)-(DRR-20-1_CD-M)-CDM-FLAC-1998-WRE', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Victoria feat. Sledge' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Wanna Be (More Than Your Lover)' )
	expect( parser.get( 'group' ) ).toBe( 'WRE' )
	expect( parser.get( 'year' ) ).toBe( 1998 )
	expect( parser.get( 'source' ) ).toBe( 'Maxi CD' )
	expect( parser.get( 'format' ) ).toBe( 'FLAC' )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #4 - Web single', () =>
{
	const parser = ReleaseParser( 'Meschino_-_Romeo-SINGLE-WEB-IT-2023-UOVA', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Meschino' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Romeo' )
	expect( parser.get( 'group' ) ).toBe( 'UOVA' )
	expect( parser.get( 'year' ) ).toBe( 2023 )
	expect( parser.get( 'source' ) ).toBe( 'Web Single' )
	expect( parser.get( 'language' ) ).toEqual( { it: 'Italian' } )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #5 - Title with brackets and all lowercase', () =>
{
	const parser = ReleaseParser( '(eiffel_65)-blue_cd_beryl-bpm', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( '(eiffel 65)' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'blue' )
	expect( parser.get( 'group' ) ).toBe( 'bpm' )
	expect( parser.get( 'source' ) ).toBe( 'CD' )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #6 - More complex title', () =>
{
	const parser = ReleaseParser( 'Velarde_x_Luque_x_Vitti_feat_Giovanna_-_Serious_Emotions_2k21_(2nd_Remixes_Pack)-(GR670)-WEB-2021-ZzZz', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Velarde x Luque x Vitti feat. Giovanna' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Serious Emotions 2k21 (2nd Remixes Pack)' )
	expect( parser.get( 'group' ) ).toBe( 'ZzZz' )
	expect( parser.get( 'year' ) ).toBe( 2021 )
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #7 - More complex title', () =>
{
	const parser = ReleaseParser( 'Metallica-the_memory_remains_2-1997-ccmp3d', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Metallica' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'the memory remains 2' )
	expect( parser.get( 'group' ) ).toBe( 'ccmp3d' )
	expect( parser.get( 'year' ) ).toBe( 1997 )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #8 - Special date parsing', () =>
{
	const parser = ReleaseParser( 'Statik-Drum_and_Bass_Classic_Mix-9th_January_2001-sour', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Statik' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Drum and Bass Classic Mix' )
	expect( parser.get( 'group' ) ).toBe( 'sour' )
	expect( parser.get( 'year' ) ).toBe( 2001 )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2001, 0, 9 ) )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #9 - Music with venue and date', () =>
{
	const parser = ReleaseParser( 'Kraftwerk_-_Live_in_Melbourne_(Australia_29.01.2003)-2CD-Bootleg-2003-BFHMP3', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Kraftwerk' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Live in Melbourne (Australia 29 01 2003)' )
	expect( parser.get( 'group' ) ).toBe( 'BFHMP3' )
	expect( parser.get( 'year' ) ).toBe( 2003 )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2003, 0, 29 ) )
	expect( parser.get( 'source' ) ).toBe( 'Bootleg' )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #10 - Dont parse source from extra title', () =>
{
	const parser = ReleaseParser( 'Gilles_Peterson--BBC_Radio_6_Music-DVBS-08-05-2023-OMA', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Gilles Peterson' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'BBC Radio 6 Music' )
	expect( parser.get( 'group' ) ).toBe( 'OMA' )
	expect( parser.get( 'year' ) ).toBe( 2023 )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2023, 4, 8 ) )
	expect( parser.get( 'source' ) ).toBe( 'DVB' )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #11 - Dont parse flag from extra title', () =>
{
	const parser = ReleaseParser( 'Vicetone_-_The_World_Has_A_Heartbeat_(Incl._Extended_Mix)-(30022913)-WEB-2023-JUSTiFY_iNT', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Vicetone' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'The World Has A Heartbeat (Incl. Extended Mix)' )
	expect( parser.get( 'group' ) ).toBe( 'JUSTiFY_iNT' )
	expect( parser.get( 'year' ) ).toBe( 2023 )
	expect( parser.get( 'flags' ) ).toBeNull()
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #12 - Dont parse source from extra title', () =>
{
	const parser = ReleaseParser( 'Victoria_feat._Sledge-Wanna_Be_(More_Than_Your_Lover)-(DRR-20-1_CD-M)-CDM-FLAC-1998-WRE', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Victoria feat. Sledge' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Wanna Be (More Than Your Lover)' )
	expect( parser.get( 'group' ) ).toBe( 'WRE' )
	expect( parser.get( 'year' ) ).toBe( 1998 )
	expect( parser.get( 'source' ) ).toBe( 'Maxi CD' )
	expect( parser.get( 'format' ) ).toBe( 'FLAC' )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #13 - Try to exclude catalogue stuff', () =>
{
	const parser = ReleaseParser( 'VA-The_Collapse_Of_Future_Vol_10_Part_1-TCOF10P1-WEB-2023-WAV', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Various' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'The Collapse Of Future Vol. 10 Part 1' )
	expect( parser.get( 'group' ) ).toBe( 'WAV' )
	expect( parser.get( 'year' ) ).toBe( 2023 )
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #14 - Falsely parsing Pal as resolution', () =>
{
	const parser = ReleaseParser( 'Your_Pal_Bill-Plight_Of_The_Living_Dead-WEB-2017-SDRL', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Your Pal Bill' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Plight Of The Living Dead' )
	expect( parser.get( 'group' ) ).toBe( 'SDRL' )
	expect( parser.get( 'year' ) ).toBe( 2017 )
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
	expect( parser.get( 'resolution' ) ).toBeNull()
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #15 - Multiple years in rls name', () =>
{
	const parser = ReleaseParser( 'Sub_Dub-EPs_-_Original_Masters_1993-95-2001-CHR', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Sub Dub' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'EPs - Original Masters 1993-95' )
	expect( parser.get( 'group' ) ).toBe( 'CHR' )
	expect( parser.get( 'year' ) ).toBe( 2001 )
	expect( parser.get( 'date' ) ).toBeNull()
	expect( parser.get( 'episode' ) ).toBeNull()
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})
