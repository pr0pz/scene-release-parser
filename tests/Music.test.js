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

test( 'An artist sharing a course provider name stays music without a course tag', () =>
{
	const parser = ReleaseParser( 'Truefire-Locked_Your_Love-(TFP086)-WEB-2020-KLIN', 'MP3-WEB' )

	expect( parser.get( 'title' ) ).toBe( 'Truefire' )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
})

test( 'Music #2', () =>
{
	const parser = ReleaseParser( 'Zenhiser.Prophet.5.FX.WAV-SONiTUS', '0day' )

	expect( parser.get( 'title' ) ).toBe( 'Zenhiser Prophet 5 FX' )
	expect( parser.get( 'group' ) ).toBe( 'SONiTUS' )
	expect( parser.get( 'format' ) ).toBe( 'WAV' )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
	expect( parser.get( 'section' ) ).toBe( 'MP3' )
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
	expect( parser.get( 'section' ) ).toBe( 'MP3-WEB' )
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

test( 'Music #16 - Numeric title resembling audio channels', () =>
{
	const parser = ReleaseParser( 'Saft-3-2-1-(1999)-AMOK' )

	expect( parser.get( 'title' ) ).toBe( 'Saft' )
	expect( parser.get( 'titleExtra' ) ).toBe( '3-2-1' )
	expect( parser.get( 'year' ) ).toBe( 1999 )
	expect( parser.get( 'audio' ) ).toBeNull()
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #17 - Short concert date before venue', () =>
{
	const parser = ReleaseParser( 'Liz_Phair-02-12-99_Portland_Maine-1999-REV' )

	expect( parser.get( 'title' ) ).toBe( 'Liz Phair' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Portland Maine' )
	expect( parser.get( 'year' ) ).toBe( 1999 )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 1999, 1, 12 ) )
	expect( parser.hasAttribute( '1999', 'date' ) ).toBe( false )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #18 - Language code inside artist name', () =>
{
	const parser = ReleaseParser( 'Eloy_de_Jong_-_Auf_das_Leben_-_fertig_-_los-PROPER-WEB-DE-2020-CARDiNALS' )

	expect( parser.get( 'title' ) ).toBe( 'Eloy de Jong' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Auf das Leben - fertig - los' )
	expect( parser.get( 'year' ) ).toBe( 2020 )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German' } )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #19 - Release year repeated in compilation title', () =>
{
	const parser = ReleaseParser( 'VA-Summer_2023_(Best_Of_Inception)-(INCCOMP9)-WEB-2023-JUSTiFY_iNT' )

	expect( parser.get( 'title' ) ).toBe( 'Various' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Summer 2023 (Best Of Inception)' )
	expect( parser.get( 'year' ) ).toBe( 2023 )
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #20 - Episode number in radio show title', () =>
{
	const parser = ReleaseParser( 'Shingo_Nakamura_-_House_of_Chill__Summer_of_Shingo_Ep_2-SAT-07-21-2023-TALiON' )

	expect( parser.get( 'title' ) ).toBe( 'Shingo Nakamura' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'House of Chill Summer of Shingo Ep 2' )
	expect( parser.get( 'year' ) ).toBe( 2023 )
	expect( parser.get( 'episode' ) ).toBeNull()
	expect( parser.get( 'source' ) ).toBe( 'SAT' )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2023, 6, 21 ) )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #21 - Numeric artist name', () =>
{
	const parser = ReleaseParser( '11-5-The_Overdose-2000-RNS' )

	expect( parser.get( 'title' ) ).toBe( '11-5' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'The Overdose' )
	expect( parser.get( 'year' ) ).toBe( 2000 )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #22 - Multiple hyphens in artist name', () =>
{
	const parser = ReleaseParser( 'Capone-N-Noreaga-Bang_Bang_(Cd_Single)-2000-EGO' )

	expect( parser.get( 'title' ) ).toBe( 'Capone-N-Noreaga' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Bang Bang' )
	expect( parser.get( 'year' ) ).toBe( 2000 )
	expect( parser.get( 'source' ) ).toBe( 'CD Single' )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #23 - Hyphenated artist and catalogue number', () =>
{
	const parser = ReleaseParser( 'Cert18-Klute-Fear_Of_People-CERT18CD009-2000-sour' )

	expect( parser.get( 'title' ) ).toBe( 'Cert18-Klute' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Fear Of People' )
	expect( parser.get( 'year' ) ).toBe( 2000 )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #24 - Explicit separator after hyphenated artist', () =>
{
	const parser = ReleaseParser( 'E-Rotic_-_Dont_Make_Me_Wet-CDM-2000-CMG' )

	expect( parser.get( 'title' ) ).toBe( 'E-Rotic' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Dont Make Me Wet' )
	expect( parser.get( 'year' ) ).toBe( 2000 )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #25 - Hyphens in both artist and title', () =>
{
	const parser = ReleaseParser( 'G-Spot-Melo-G-PROMO-2000-wAx' )

	expect( parser.get( 'title' ) ).toBe( 'G-Spot' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Melo-G' )
	expect( parser.get( 'source' ) ).toBeNull()
	expect( parser.get( 'flags' ) ).toEqual( [ 'Promo' ] )
	expect( parser.get( 'year' ) ).toBe( 2000 )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #26 - Hyphenated artist and vinyl size', () =>
{
	const parser = ReleaseParser( 'KRS-One-One_More_Shot_12_Inch-1998-FTD' )

	expect( parser.get( 'title' ) ).toBe( 'KRS-One' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'One More Shot' )
	expect( parser.get( 'year' ) ).toBe( 1998 )
	expect( parser.get( 'source' ) ).toBe( 'Maxi Single' )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
	expect( parser.get( 'section' ) ).toBe( 'MP3-ViNYL' )
})

test( 'Music #27 - Hyphenated artist and subtitle', () =>
{
	const parser = ReleaseParser( 'Ice-T-Greatest_Hits-The_Evidence-2000-KSi' )

	expect( parser.get( 'title' ) ).toBe( 'Ice-T' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Greatest Hits-The Evidence' )
	expect( parser.get( 'year' ) ).toBe( 2000 )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #31 - Promo single after track name', () =>
{
	const parser = ReleaseParser( 'T-Boz-My_Getaway_PROMO_single-2000-RNS' )

	expect( parser.get( 'title' ) ).toBe( 'T-Boz' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'My Getaway' )
	expect( parser.get( 'source' ) ).toBe( 'CD Single' )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Promo' ] )
	expect( parser.get( 'year' ) ).toBe( 2000 )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #32 - Single word artist and track', () =>
{
	const parser = ReleaseParser( 'Troop-Mayday-1998-CHR' )

	expect( parser.get( 'title' ) ).toBe( 'Troop' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Mayday' )
	expect( parser.get( 'year' ) ).toBe( 1998 )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #34 - Invalid short concert date', () =>
{
	const parser = ReleaseParser( 'Band-02-30-01_Portland_Maine-2001-REV' )

	expect( parser.get( 'title' ) ).toBe( 'Band' )
	expect( parser.get( 'titleExtra' ) ).toBe( '02-30-01 Portland Maine' )
	expect( parser.get( 'year' ) ).toBe( 2001 )
	expect( parser.get( 'date' ) ).toBeNull()
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #35 - Hyphenated artist before a title starting with a number', () =>
{
	const parser = ReleaseParser( 'KRS-One-1_Shot-2001-REV' )

	expect( parser.get( 'title' ) ).toBe( 'KRS-One' )
	expect( parser.get( 'titleExtra' ) ).toBe( '1 Shot' )
	expect( parser.get( 'year' ) ).toBe( 2001 )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #36 - Day first before venue', () =>
{
	const parser = ReleaseParser( 'Less_Than_Jake-19-02-98_Villanova_PA-1998-gF', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Less Than Jake' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Villanova PA' )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 1998, 1, 19 ) )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #38 - Short date before featured artists', () =>
{
	const parser = ReleaseParser( 'Tracklist_Show-19-12-02_Feat_Dj_Jos_And_Dj_Crossover-Live-2002-BLA', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Tracklist Show' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Feat. Dj Jos And Dj Crossover-Live' )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2002, 11, 19 ) )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #39 - Hyphen before venue', () =>
{
	const parser = ReleaseParser( 'Piebald-08-27-99-Seattle-1999-rH', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Piebald' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Seattle' )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 1999, 7, 27 ) )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #40 - Short date with explicit artist separator', () =>
{
	const parser = ReleaseParser( 'Alien_Ant_Farm_-_10-20-01-New_Orleans_LA-2001-PMS', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Alien Ant Farm' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'New Orleans LA' )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2001, 9, 20 ) )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #41 - Dotted date before show name', () =>
{
	const parser = ReleaseParser( 'Cold_-_10.31.01_HBO_Reverb_Electric_Factory-2001-TWCMP3', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Cold' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'HBO Reverb Electric Factory' )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2001, 9, 31 ) )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #42 - Year first with two zeroes', () =>
{
	const parser = ReleaseParser( 'Metallica_-_00.01.10-Tallica_2000-2CD-2000-REV', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Metallica' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Tallica 2000' )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2000, 0, 10 ) )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #44 - Four-digit year before location', () =>
{
	const parser = ReleaseParser( 'Pearl_Jam-2000-05-30_London_England-2000-REV', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Pearl Jam' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'London England' )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2000, 4, 30 ) )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #45 - Year last with two zeroes', () =>
{
	const parser = ReleaseParser( 'Dredg-01-15-00_San_Jose_CA-Bootleg-2000-PMS', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Dredg' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'San Jose CA' )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2000, 0, 15 ) )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #46 - Broadcast date before source', () =>
{
	const parser = ReleaseParser( 'Sappo_-_The_M1X_Show_on_1Xtra-09-10-2004-DAB-XTC', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Sappo' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'The M1X Show on 1Xtra' )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2004, 9, 9 ) )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #47 - Audio specifications are not a date', () =>
{
	const parser = ReleaseParser( 'Pink_Floyd-Live_At_Knebworth_1990-24-44-WEB-FLAC-2021-OBZEN', 'flac-web' )

	expect( parser.get( 'title' ) ).toBe( 'Pink Floyd' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Live At Knebworth 1990-24-44' )
	expect( parser.get( 'date' ) ).toBeNull()
	expect( parser.get( 'type' ) ).toBe( 'Music' )
	expect( parser.get( 'section' ) ).toBe( 'FLAC-WEB' )
})

test( 'Music #48 - Date between show name and station', () =>
{
	const parser = ReleaseParser( 'The_New_Pornographers-Live_From_The_Triple_Door-08-23-05_KEXP-2005-NuHS', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'The New Pornographers' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Live From The Triple Door - KEXP' )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2005, 7, 23 ) )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #49 - Short date immediately before the release year', () =>
{
	const parser = ReleaseParser( 'Band-02-12-99-1999-REV', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Band' )
	expect( parser.get( 'titleExtra' ) ).toBeNull()
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 1999, 1, 12 ) )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Music #50 - Limited edition after a single-word title', () =>
{
	const parser = ReleaseParser( 'Vioflesh-Melancolia-Limited_Edition-CD-2026-FWYH', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Vioflesh' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Melancolia' )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Limited' ] )
	expect( parser.get( 'source' ) ).toBe( 'CD' )
})

test( 'Music #51 - Language separated by underscores before source', () =>
{
	const parser = ReleaseParser( 'Blof-Mooie_dag_NL_CDM-2002-3G', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Blof' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Mooie dag' )
	expect( parser.get( 'language' ) ).toEqual( { nl: 'Dutch' } )
	expect( parser.get( 'source' ) ).toBe( 'Maxi CD' )
})

test( 'Music #52 - Language separated by dots before year', () =>
{
	const parser = ReleaseParser( 'VA-Jahrescharts.73.DE.2007-OCC', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Various' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Jahrescharts 73' )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German' } )
	expect( parser.get( 'year' ) ).toBe( 2007 )
})

test( 'Music #53 - Leading zero in a short year without a separate release year', () =>
{
	const parser = ReleaseParser( 'Coast_to_CoastAM_06-03-05_PodCast-K00L', 'mp3' )

	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2006, 2, 5 ) )
	expect( parser.get( 'year' ) ).toBe( 2006 )
})

test( 'Music #54 - Promo with mixed separators before a maxi CD', () =>
{
	const release = 'E-Type--Back_2_Life-Promo_CDM-2011-WUS'
	const parser = ReleaseParser( release, 'mp3' )

	expect( parser.get( 'release' ) ).toBe( release )
	expect( parser.get( 'title' ) ).toBe( 'E-Type' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Back 2 Life' )
	expect( parser.get( 'source' ) ).toBe( 'Maxi CD' )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Promo' ] )
})

test( 'Music #55 - Promo vinyl single followed by format and year', () =>
{
	const parser = ReleaseParser( 'Band-Track-Promo_VLS-FLAC-2000-GRP', 'flac' )

	expect( parser.get( 'titleExtra' ) ).toBe( 'Track' )
	expect( parser.get( 'source' ) ).toBe( 'VLS' )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Promo' ] )
	expect( parser.get( 'format' ) ).toBe( 'FLAC' )
	expect( parser.get( 'section' ) ).toBe( 'FLAC-ViNYL' )
})

test( 'Music #56 - Bit depth between single and web', () =>
{
	const parser = ReleaseParser( 'Ishimura-All_Flesh_Will_Rot-SINGLE-16BIT-WEB-FLAC-2026-VEXED', 'flac-web' )

	expect( parser.get( 'titleExtra' ) ).toBe( 'All Flesh Will Rot' )
	expect( parser.get( 'source' ) ).toBe( 'Web Single' )
	expect( parser.get( 'audio' ) ).toBe( '16BIT' )
	expect( parser.get( 'flags' ) ).toBeNull()
})

test( 'Music #57 - Promo web single takes precedence over CD single', () =>
{
	const parser = ReleaseParser( 'Band-Track-Promo_Single-WEB-2024-GRP', 'mp3' )

	expect( parser.get( 'titleExtra' ) ).toBe( 'Track' )
	expect( parser.get( 'source' ) ).toBe( 'Web Single' )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Promo' ] )
})

test( 'Music #58 - Maxi single keeps its source before the year', () =>
{
	const parser = ReleaseParser( 'Band-Track-MAXI_SINGLE-2000-GRP', 'mp3' )

	expect( parser.get( 'titleExtra' ) ).toBe( 'Track' )
	expect( parser.get( 'source' ) ).toBe( 'Maxi CD' )
})

test( 'Music #59 - French language code before the year', () =>
{
	const parser = ReleaseParser( 'Laylow-Intense-FR-2026-SO', 'mp3' )

	expect( parser.get( 'language' ) ).toEqual( { fr: 'French' } )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Intense' )
})

test( 'Music #60 - Catalogue number starting with digits', () =>
{
	const parser = ReleaseParser( 'Island_Blue-Underwolves-12PFAX5-2000-sour', 'mp3' )

	expect( parser.get( 'title' ) ).toBe( 'Island Blue' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Underwolves' )
})

test( 'Music #61 - Special edition joined to the soundtrack flag', () =>
{
	const parser = ReleaseParser( 'Bill_Conti-Wrongfully_Accused-OST_Special_Edition-CD-FLAC-2011-CALiFLAC', 'flac' )

	expect( parser.get( 'flags' ) ).toEqual( [ 'OST', 'Special Edition' ] )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Wrongfully Accused' )
})

test( 'Music #62 - Deluxe edition after the language code', () =>
{
	const parser = ReleaseParser( 'Any_Second-Suende_Mensch-DE-Deluxe_Edition-2CD-2018-FWYH', 'mp3' )

	expect( parser.get( 'flags' ) ).toEqual( [ 'Deluxe Edition' ] )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German' } )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Suende Mensch' )
})

test( 'Music #63 - Deluxe edition followed by a reissue flag', () =>
{
	const parser = ReleaseParser( 'Schoolz_Of_Thought-Think_Fast_The_Orientation-DELUXE_EDITION_REISSUE-CD-FLAC-2026-AUDiOFiLE', 'flac' )

	expect( parser.get( 'flags' ) ).toEqual( [ 'Deluxe Edition', 'Reissue' ] )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Think Fast The Orientation' )
})

test( 'Music #64 - Four-digit day leaves the date unset', () =>
{
	const parser = ReleaseParser( 'Artist-Title-0001-01-2020-GRP' )

	expect( parser.get( 'date' ) ).toBeNull()
	expect( parser.get( 'year' ) ).toBe( 2020 )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Trainer in an artist name keeps the music classification', () =>
{
	const parser = ReleaseParser( 'Tom_Trainer_-_Promising_Future-(NS031)-WEB-2023-ZzZz', 'MP3-WEB' )

	expect( parser.get( 'title' ) ).toBe( 'Tom Trainer' )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
	expect( parser.get( 'section' ) ).toBe( 'MP3-WEB' )
})

test( 'Vinyl pressing size is cleared from TV fields', () =>
{
	const parser = ReleaseParser( 'Brixton-E-Techno-De-(HOLZ-077)-2x12-Vinyl-2004-OXD', 'TV-ViNYL' )

	expect( parser.get( 'source' ) ).toBe( 'Vinyl' )
	expect( parser.get( 'season' ) ).toBeNull()
	expect( parser.get( 'episode' ) ).toBeNull()
	expect( parser.get( 'type' ) ).toBe( 'Music' )
	expect( parser.get( 'section' ) ).toBe( 'MP3-ViNYL' )
})

test( 'FLAC pressing with an explicit inch tag identifies the vinyl source', () =>
{
	const parser = ReleaseParser( 'Boris-Absolutego-REISSUE_REMASTERED-2x12_INCH_VINYL-FLAC-2020-FiXIE', 'TV' )

	expect( parser.get( 'source' ) ).toBe( 'Vinyl' )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
	expect( parser.get( 'section' ) ).toBe( 'FLAC-ViNYL' )
})

test( 'Pocket at the end of a track name stays in the title', () =>
{
	const parser = ReleaseParser( 'Jordan_Weiss-In_The_Pocket-2008-C4' )

	expect( parser.get( 'titleExtra' ) ).toBe( 'In The Pocket' )
	expect( parser.get( 'device' ) ).toBeNull()
	expect( parser.get( 'type' ) ).toBe( 'Music' )
})

test( 'Vinyl uses the album label', () =>
{
	const parser = ReleaseParser( 'Vengaboys_-_Kiss-Vinyl-1999-NBD', 'MP3-ViNYL' )

	expect( parser.get( 'source' ) ).toBe( 'Vinyl' )
	expect( parser.toString() ).toContain( 'Album: Kiss' )
})

test( 'Music #65 - Maxi Singles in the album title before a CD source', () =>
{
	const parser = ReleaseParser( 'VA-Maxi_Singles_80_Vol_2-4CD-2008-TWCMP3', 'MP3' )

	expect( parser.get( 'titleExtra' ) ).toBe( 'Maxi Singles 80 Vol. 2' )
	expect( parser.get( 'source' ) ).toBe( 'CD' )
})

test( 'Music #66 - Standalone Maxi inside a collection title', () =>
{
	const parser = ReleaseParser( 'Mike_Mareen-The_Maxi_Singles_Collection-2009-BFHMP3', 'MP3' )

	expect( parser.get( 'titleExtra' ) ).toBe( 'The Maxi Singles Collection' )
	expect( parser.get( 'source' ) ).toBeNull()
})

test( 'Music #67 - Palomino in the title does not imply a PAL DVD', () =>
{
	const parser = ReleaseParser( 'Jerry_Lee_Lewis-The_Complete_Palomino_Club_Recordings-2CD-FLAC-1989-FLACME', 'FLAC' )

	expect( parser.get( 'format' ) ).toBe( 'FLAC' )
})

test( 'Music - Country code at the end of the artist name', () =>
{
	const parser = ReleaseParser( 'Runaways_UK-Progress-2000-CMS', 'MP3' )

	expect( parser.get( 'title' ) ).toBe( 'Runaways UK' )
	expect( parser.get( 'country' ) ).toBeNull()
})

test( 'Music #68 - XXX as an album title before the source and year', () =>
{
	const parser = ReleaseParser( 'Danny_Brown-XXX-CD-FLAC-2011-THEVOiD', 'FLAC' )

	expect( parser.get( 'type' ) ).toBe( 'Music' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'XXX' )
	expect( parser.get( 'flags' ) ).toBeNull()
})

test( 'Music #69 - XXX Radio in the show name', () =>
{
	const parser = ReleaseParser( 'Mau_P_-_XXX_Radio-SAT-05-13-2024-TALiON', 'MP3' )

	expect( parser.get( 'type' ) ).toBe( 'Music' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'XXX Radio' )
	expect( parser.get( 'flags' ) ).toBeNull()
})

test( 'Ringtone flag takes precedence over the music type', () =>
{
	const parser = ReleaseParser( 'projekt.pandora.dTV.3gp.mp4_RTone-AJF', 'RiNGTONES' )

	expect( parser.get( 'type' ) ).toBe( 'Music' )
	expect( parser.get( 'section' ) ).toBe( 'RiNGTONES' )
})

test( 'Tape source after a title that ends in Tape', () =>
{
	const parser = ReleaseParser( 'Z_Dog_And_A.K._-_Solo_Tape-TAPE-1994-GENERiC', 'PRE' )

	expect( parser.get( 'source' ) ).toBe( 'Tape' )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
	expect( parser.get( 'section' ) ).toBe( 'MP3' )
	expect( parser.get( 'title' ) ).toBe( 'Z Dog And A K' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Solo Tape' )
})

test( 'An abbreviation inside a word leaves the word intact', () =>
{
	const parser = ReleaseParser( 'VA_-_Voll_Bingo_Vol._4-2001-MOD', 'PRE' )

	expect( parser.get( 'titleExtra' ) ).toBe( 'Voll Bingo Vol. 4' )
})

test( 'A vinyl track after the artist is not a group', () =>
{
	const parser = ReleaseParser( '(diver_and_ace)-mental_thing__sakin_and_friends_mix_vinyl_bf' )

	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'mental thing sakin and friends mix' )
	expect( parser.get( 'source' ) ).toBe( 'Vinyl' )
	expect( parser.get( 'type' ) ).toBe( 'Music' )
	expect( parser.get( 'section' ) ).toBe( 'MP3-ViNYL' )
})

test( 'A groupless vinyl mix keeps the promo flag out of the track title', () =>
{
	const parser = ReleaseParser( '(s_attack)-in_my_house__gordon_bleu_mix_promo_vinyl_bf', 'MP3-ViNYL' )

	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'in my house gordon bleu mix' )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Promo' ] )
})

test( 'A rejected vinyl suffix replaces the previous release group', () =>
{
	const parser = ReleaseParser( 'Casino.Inc-iND', 'MP3' )
	expect( parser.get( 'group' ) ).toBe( 'iND' )
	expect( parser.hasValidGroup() ).toBe( true )

	parser.parse( '(paganini_traxx)-release_yourself__universal_mix_vinyl_bf', 'MP3-ViNYL' )
	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
	expect( parser.hasValidGroup() ).toBe( false )
	expect( parser.get( 'titleExtra' ) ).toBe( 'release yourself universal mix' )
})

test( 'A five-part group candidate is rejected at exactly 20 characters', () =>
{
	const parser = ReleaseParser( 'VA-DJ_D-2_Birds_with_1_Stone', 'MP3' )

	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
})

test( 'A dotted track title after the artist keeps the final MP3 format', () =>
{
	const parser = ReleaseParser( 'Vollbluthustler.-.LMADP.Leben.Mal.Auf.Drogen.Plan.VBR.MP3', 'MP3' )

	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
	expect( parser.get( 'title' ) ).toBe( 'Vollbluthustler' )
	expect( parser.get( 'format' ) ).toBe( 'MP3' )
})

test( 'A leading underscore invalidates the whole group', () =>
{
	const parser = ReleaseParser( 'David_Bowie_-_Low_(1977)_-_MTM', 'MP3' )

	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
})

test( 'A trailing underscore invalidates the whole group', () =>
{
	const parser = ReleaseParser( 'DJ_Stefan_Egger_-_Afro_Raduno-(9006022010325)-WEB-2020-ZzZz_', 'MP3-WEB' )

	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
})

test( 'Underscores at both ends do not make a valid group', () =>
{
	const parser = ReleaseParser( 'Eric_Mouquet_(Deep_Forest)_-_Chillout_Sundays_', 'PRE' )

	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
})

test( 'Square brackets can enclose the entire group', () =>
{
	const parser = ReleaseParser( 'Snoop.Dogg-Dogg.Music-(Bootleg)-2010-[NoFS]', 'PRE' )

	expect( parser.get( 'group' ) ).toBe( '[NoFS]' )
})

test( 'A parenthesized suffix is not a group', () =>
{
	const parser = ReleaseParser( 'saber.tiger-eternal.loop-2001-(py)', 'MP3' )

	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
})

test( 'The (eMission) group separates the track title from the artist', () =>
{
	const parser = ReleaseParser( 'Adam_Beyer_-_Protechtion-(eMission)', 'MP3' )

	expect( parser.get( 'group' ) ).toBe( '(eMission)' )
	expect( parser.get( 'title' ) ).toBe( 'Adam Beyer' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Protechtion' )
})

test( 'The VINYL suffix is part of the full (eMission)_VINYL group', () =>
{
	const parser = ReleaseParser( 'Planet_B.E.N_-_TNT__ep_1999-(eMission)_VINYL', 'MP3' )

	expect( parser.get( 'group' ) ).toBe( '(eMission)_VINYL' )
	expect( parser.get( 'source' ) ).toBe( 'EP' )
})

test( 'A track ending in (eMission) needs a separate group delimiter', () =>
{
	const parser = ReleaseParser( 'Keoki_-_Altered_Ego-Trip_(eMission)', 'MP3' )

	expect( parser.get( 'group' ) ).toBe( 'NOGRP' )
	expect( parser.hasValidGroup() ).toBe( false )
})

test( 'The (NmE) group follows a CD Maxi source', () =>
{
	const parser = ReleaseParser( 'Whigfield_-_Be_My_Baby-CD_Maxi-(NmE)', 'MP3' )

	expect( parser.get( 'group' ) ).toBe( '(NmE)' )
	expect( parser.get( 'source' ) ).toBe( 'Maxi CD' )
})
