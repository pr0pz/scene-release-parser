import { test, expect } from 'vitest'
import ReleaseParser from '../ReleaseParser.js'

test( 'Ebook #1 - Basic with title and title extra', () =>
{
	const parser = ReleaseParser( 'IDW.-.Witch.And.Wizard.Battle.For.Shadowland.2012.Hybrid.Comic.eBook-BitBook', 'ebook' )

	expect( parser.get( 'title' ) ).toBe( 'IDW' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Witch And Wizard Battle For Shadowland' )
	expect( parser.get( 'group' ) ).toBe( 'BitBook' )
	expect( parser.get( 'year' ) ).toBe( 2012 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Comic' ] )
	expect( parser.get( 'format' ) ).toBe( 'Hybrid' )
	expect( parser.get( 'type' ) ).toBe( 'eBook' )
	expect( parser.get( 'section' ) ).toBe( 'EBOOK' )
})

test( 'Ebook #2 - Newspaper with date (09.28.2021) = 28.09.2021 (reformatted)', () =>
{
	const parser = ReleaseParser( 'La.Gazzetta.Dello.Sport.09.28.2021.iTALiAN.RETAiL.eBook-DiVER', 'ebook' )

	expect( parser.get( 'title' ) ).toBe( 'La Gazzetta Dello Sport' )
	expect( parser.get( 'group' ) ).toBe( 'DiVER' )
	expect( parser.get( 'year' ) ).toBe( 2021 )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2021, 8, 28 ) )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Retail' ] )
	expect( parser.get( 'language' ) ).toEqual( { it: 'Italian' } )
	expect( parser.get( 'type' ) ).toBe( 'eBook' )
})

test( 'Ebook #3 - Magazine with monthname and year (September 20201)', () =>
{
	const parser = ReleaseParser( 'Scootering.September.2021.HYBRiD.MAGAZiNE.eBook-PAPERCLiPS', 'ebook' )

	expect( parser.get( 'title' ) ).toBe( 'Scootering' )
	expect( parser.get( 'group' ) ).toBe( 'PAPERCLiPS' )
	expect( parser.get( 'year' ) ).toBe( 2021 )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2021, 8, 1 ) )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Magazine' ] )
	expect( parser.get( 'format' ) ).toBe( 'Hybrid' )
	expect( parser.get( 'type' ) ).toBe( 'eBook' )
})

test( 'Ebook #4 - Comic with title, title_extra and issue number (No.04)', () =>
{
	const parser = ReleaseParser( 'Viper.Comics.-.Ichabod.Jones.Monster.Hunter.No.04.2012.Hybrid.Comic.eBook-BitBook', 'ebook' )

	expect( parser.get( 'title' ) ).toBe( 'Viper Comics' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Ichabod Jones Monster Hunter' )
	expect( parser.get( 'group' ) ).toBe( 'BitBook' )
	expect( parser.get( 'year' ) ).toBe( 2012 )
	expect( parser.get( 'episode' ) ).toBe( 4 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Comic' ] )
	expect( parser.get( 'format' ) ).toBe( 'Hybrid' )
	expect( parser.get( 'type' ) ).toBe( 'eBook' )
})

test( 'Ebook #5 - Basic magazine with issue number (No.314)', () =>
{
	const parser = ReleaseParser( 'EDGE.No.314.2018.HYBRiD.MAGAZiNE.eBook-PAPERCLiPS', 'ebook' )

	expect( parser.get( 'title' ) ).toBe( 'EDGE' )
	expect( parser.get( 'group' ) ).toBe( 'PAPERCLiPS' )
	expect( parser.get( 'year' ) ).toBe( 2018 )
	expect( parser.get( 'episode' ) ).toBe( 314 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Magazine' ] )
	expect( parser.get( 'format' ) ).toBe( 'Hybrid' )
	expect( parser.get( 'type' ) ).toBe( 'eBook' )
})

test( 'Ebook #6 - Other version of issue number (N119)', () =>
{
	const parser = ReleaseParser( 'Prog.N119.2021.RETAiL.MAGAZiNE.eBook-PRiNTER', 'ebook' )

	expect( parser.get( 'title' ) ).toBe( 'Prog' )
	expect( parser.get( 'group' ) ).toBe( 'PRiNTER' )
	expect( parser.get( 'year' ) ).toBe( 2021 )
	expect( parser.get( 'episode' ) ).toBe( 119 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Magazine', 'Retail' ] )
	expect( parser.get( 'type' ) ).toBe( 'eBook' )
})

test( 'Ebook #7 - Other version of issue number (German: Band)', () =>
{
	const parser = ReleaseParser( 'Die.Enwor.Saga.Band.05.-.Das.Schwarze.Schiff.German.Ebook-Elements', 'ebook' )

	expect( parser.get( 'title' ) ).toBe( 'Die Enwor Saga' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Das Schwarze Schiff' )
	expect( parser.get( 'group' ) ).toBe( 'Elements' )
	expect( parser.get( 'episode' ) ).toBe( 5 )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German' } )
	expect( parser.get( 'type' ) ).toBe( 'eBook' )
})

test( 'Ebook #8 - Other version of issue number (Issue)', () =>
{
	const parser = ReleaseParser( 'The.Amazing.Spiderman.Issue.501.January.2004.Comic.eBook-Dementia', 'ebook' )

	expect( parser.get( 'title' ) ).toBe( 'The Amazing Spiderman' )
	expect( parser.get( 'group' ) ).toBe( 'Dementia' )
	expect( parser.get( 'year' ) ).toBe( 2004 )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2004, 0, 1 ) )
	expect( parser.get( 'episode' ) ).toBe( 501 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Comic' ] )
	expect( parser.get( 'type' ) ).toBe( 'eBook' )
})

test( 'Ebook #9 - Other version of issue number', () =>
{
	const parser = ReleaseParser( 'Simpsons.Comics.Ausgabe.15.Januar.1998.German.Comic.eBook-HS', 'ebook' )

	expect( parser.get( 'title' ) ).toBe( 'Simpsons Comics' )
	expect( parser.get( 'group' ) ).toBe( 'HS' )
	expect( parser.get( 'year' ) ).toBe( 1998 )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 1998, 0, 1 ) )
	expect( parser.get( 'episode' ) ).toBe( 15 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Comic' ] )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German' } )
	expect( parser.get( 'type' ) ).toBe( 'eBook' )
})

test( 'Ebook #10 - title + title_extra + special date formatting (15 Januar 2004)', () =>
{
	const parser = ReleaseParser( 'Concorde.-.Die.Traumer.15.Januar.2004.Presseheft.German.Ebook-Elements', 'ebook' )

	expect( parser.get( 'title' ) ).toBe( 'Concorde' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Die Traumer' )
	expect( parser.get( 'group' ) ).toBe( 'Elements' )
	expect( parser.get( 'year' ) ).toBe( 2004 )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2004, 0, 15 ) )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German' } )
	expect( parser.get( 'type' ) ).toBe( 'eBook' )
})

test( 'Ebook #11 - Basic book with author and book title', () =>
{
	const parser = ReleaseParser( 'Gerd.Postel.-.Gestaendnisse.Eines.Falschen.Doktors.German.Ebook-Elements', 'ebook' )

	expect( parser.get( 'title' ) ).toBe( 'Gerd Postel' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Gestaendnisse Eines Falschen Doktors' )
	expect( parser.get( 'group' ) ).toBe( 'Elements' )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German' } )
	expect( parser.get( 'type' ) ).toBe( 'eBook' )
})

test( 'Ebook #12 - Issue is 0', () =>
{
	const parser = ReleaseParser( 'IDW.-.Machete.No.0.2010.Hybrid.Comic.eBook-BitBook', 'ebook' )

	expect( parser.get( 'title' ) ).toBe( 'IDW' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Machete' )
	expect( parser.get( 'group' ) ).toBe( 'BitBook' )
	expect( parser.get( 'year' ) ).toBe( 2010 )
	expect( parser.get( 'episode' ) ).toBe( '0' )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Comic' ] )
	expect( parser.get( 'format' ) ).toBe( 'Hybrid' )
	expect( parser.get( 'type' ) ).toBe( 'eBook' )
})

test( 'An explicit ebook tag takes precedence over a bookware provider', () =>
{
	const parser = ReleaseParser( 'Syngress.BizTalk.Server.2000.EBook-JGT', 'EBOOK' )

	expect( parser.get( 'type' ) ).toBe( 'eBook' )
	expect( parser.get( 'section' ) ).toBe( 'EBOOK' )
})

test( 'A long group with exactly four parts is preserved', () =>
{
	const parser = ReleaseParser( 'Tageszeitung.TAZ.06.Maerz.2010.German.Retail.Ebook-Elements_only_for_PVT', 'EBOOK' )

	expect( parser.get( 'group' ) ).toBe( 'Elements_only_for_PVT' )
})

test( 'Adjacent separators do not add an empty group part', () =>
{
	// Synthetic variant. No matching four-part eBook group with a double underscore in PreDB.
	const parser = ReleaseParser( 'Tageszeitung.TAZ.06.Maerz.2010.German.Retail.Ebook-Elements__only_for_PVT', 'EBOOK' )

	expect( parser.get( 'group' ) ).toBe( 'Elements__only_for_PVT' )
})
