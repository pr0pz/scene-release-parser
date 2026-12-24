import { test, expect } from 'vitest'
import ReleaseParser from '../ReleaseParser.js'

test( 'Abook #1 - Title + title_extra + episode number (F04)', () =>
{
	const parser = ReleaseParser( 'Otfried_Preussler_-_Der_Hotzenplotz_Geht_Um-F04-(Audiobook)-DE-2001-S8', 'Abook' )

	expect( parser.get( 'title' ) ).toBe( 'Otfried Preussler' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Der Hotzenplotz Geht Um' )
	expect( parser.toString() ).toContain( 'Author: Otfried Preussler / Title: Der Hotzenplotz Geht Um' )
	expect( parser.get( 'group' ) ).toBe( 'S8' )
	expect( parser.get( 'year' ) ).toBe( 2001 )
	expect( parser.get( 'episode' ) ).toBe( 4 )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German' } )
	expect( parser.get( 'type' ) ).toBe( 'ABook' )
})

test( 'Abook #2 - Simple named abook', () =>
{
	const parser = ReleaseParser( 'York-2CD-ABOOK-DE-2001-sUppLeX', 'abook' )

	expect( parser.get( 'title' ) ).toBe( 'York' )
	expect( parser.get( 'group' ) ).toBe( 'sUppLeX' )
	expect( parser.get( 'year' ) ).toBe( 2001 )
	expect( parser.get( 'source' ) ).toBe( 'CD' )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German' } )
	expect( parser.get( 'type' ) ).toBe( 'ABook' )
})

test( 'Abook #3 - Other version of episode number (German: Folge 212)', () =>
{
	const parser = ReleaseParser( 'Die_Drei_Fragezeichen--Folge_212_und_der_weisse_Leopard-AUDIOBOOK-WEB-DE-2021-OMA', 'abook' )

	expect( parser.get( 'title' ) ).toBe( 'Die Drei Fragezeichen' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'und der weisse Leopard' )
	expect( parser.get( 'group' ) ).toBe( 'OMA' )
	expect( parser.get( 'year' ) ).toBe( 2021 )
	expect( parser.get( 'episode' ) ).toBe( 212 )
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German' } )
	expect( parser.get( 'type' ) ).toBe( 'ABook' )
	expect( parser.get( 'section' ) ).toBe( 'ABOOK' )
})

test( 'Abook #4', () =>
{
	const parser = ReleaseParser( 'Perry_Rhodan-SE_117_Duell_Der_Erbfeinde-ABOOK-DE-MP3CD-2021-FLUiD', 'abook' )

	expect( parser.get( 'title' ) ).toBe( 'Perry Rhodan' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Duell Der Erbfeinde' )
	expect( parser.get( 'group' ) ).toBe( 'FLUiD' )
	expect( parser.get( 'year' ) ).toBe( 2021 )
	expect( parser.get( 'episode' ) ).toBe( 117 )
	expect( parser.get( 'source' ) ).toBe( 'MP3 CD' )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German' } )
	expect( parser.get( 'type' ) ).toBe( 'ABook' )
})

test( 'Abook #5', () =>
{
	const parser = ReleaseParser( 'Jan_Tenner_Der_Neue_Superheld-F20_Rueckkehr_Ins_Reich_Der_Azzarus-Audiobook-DE-2021-VOiCE', 'abook' )

	expect( parser.get( 'title' ) ).toBe( 'Jan Tenner Der Neue Superheld' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Rueckkehr Ins Reich Der Azzarus' )
	expect( parser.get( 'group' ) ).toBe( 'VOiCE' )
	expect( parser.get( 'year' ) ).toBe( 2021 )
	expect( parser.get( 'episode' ) ).toBe( 20 )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German' } )
	expect( parser.get( 'type' ) ).toBe( 'ABook' )
})

test( 'Abook #6 - Season and episode without episode title', () =>
{
	const parser = ReleaseParser( 'Shan_Atci_Pontus_Bjernekull_-_Backaframaat_S1E5-AUDiOBOOK-WEB-SE-2020-OLDSWE_iNT', 'abook' )

	expect( parser.get( 'title' ) ).toBe( 'Shan Atci Pontus Bjernekull - Backaframaat' )
	expect( parser.get( 'titleExtra' ) ).toBeNull()
	expect( parser.get( 'season' ) ).toBe( 1 )
	expect( parser.get( 'episode' ) ).toBe( 5 )
	expect( parser.get( 'year' ) ).toBe( 2020 )
	expect( parser.get( 'language' ) ).toEqual( { sv: 'Swedish' } )
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
	expect( parser.get( 'type' ) ).toBe( 'ABook' )
})

test( 'Abook #7 - Season and episode with episode title', () =>
{
	const parser = ReleaseParser( 'Shan_Atci_Broderna_Teymur_-_Backaframaat_S1E2_Broederna_Teymur-AUDiOBOOK-WEB-SE-2020-OLDSWE_iNT', 'abook' )

	expect( parser.get( 'title' ) ).toBe( 'Shan Atci Broderna Teymur - Backaframaat' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Broederna Teymur' )
	expect( parser.toString() ).toContain( 'Series: Shan Atci Broderna Teymur - Backaframaat / Title: Broederna Teymur' )
	expect( parser.get( 'season' ) ).toBe( 1 )
	expect( parser.get( 'episode' ) ).toBe( 2 )
	expect( parser.get( 'year' ) ).toBe( 2020 )
	expect( parser.get( 'language' ) ).toEqual( { sv: 'Swedish' } )
	expect( parser.get( 'source' ) ).toBe( 'WEB' )
	expect( parser.get( 'type' ) ).toBe( 'ABook' )
})

test( 'Audiobook group takes precedence over a tape source', () =>
{
	const parser = ReleaseParser( 'J.R.R._Tolkien-Reads_Excerpts-Tape-1952-FKKAuDiOBooK', 'ABOOK' )

	expect( parser.get( 'source' ) ).toBe( 'Tape' )
	expect( parser.get( 'type' ) ).toBe( 'ABook' )
	expect( parser.get( 'section' ) ).toBe( 'ABOOK' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Reads Excerpts' )
})
