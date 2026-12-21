import { test, expect } from 'vitest'
import ReleaseParser from '../ReleaseParser.js'

test( 'XXX #1 - Website/Publisher + Date + Title', () =>
{
	const parser = ReleaseParser( 'NaughtyAmerica.com_17.10.12.Sloan.Harper.Sean.Lawless.Dirty.Wives.Club.XXX.IMAGESET-FuGLi', 'imgset' )

	expect( parser.get( 'title' ) ).toBe( 'NaughtyAmerica.com' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Sloan Harper Sean Lawless Dirty Wives Club' )
	expect( parser.get( 'group' ) ).toBe( 'FuGLi' )
	expect( parser.get( 'year' ) ).toBe( 2017 )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2017, 9, 12 ) )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Imageset', 'XXX' ] )
	expect( parser.get( 'type' ) ).toBe( 'XXX' )
})

test( 'XXX #2 - XXX with episode and special flags', () =>
{
	const parser = ReleaseParser( 'Lustery.E727.Leo.And.Madly.A.Happy.Ending.For.Him.XXX.VERTICAL.HRp.MP4-WRB', 'XXX' )

	expect( parser.get( 'title' ) ).toBe( 'Lustery' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Leo And Madly A Happy Ending For Him' )
	expect( parser.get( 'group' ) ).toBe( 'WRB' )
	expect( parser.get( 'episode' ) ).toBe( 727 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'HR', 'Vertical', 'XXX' ] )
	expect( parser.get( 'format' ) ).toBe( 'MP4' )
	expect( parser.get( 'type' ) ).toBe( 'XXX' )
})

test( 'XXX #3 - Falsely parsing Ost as musicvideo', () =>
{
	const parser = ReleaseParser( 'ClubSweethearts.24.12.25.Amelia.Ost.Sunny.May.And.Kitty.Doll88.Hardcore.XXX.2160p.MP4-VSEX', 'XXX' )

	expect( parser.get( 'title' ) ).toBe( 'ClubSweethearts' )
	expect( parser.get( 'titleExtra' ) ).toBe( 'Amelia Ost Sunny May And Kitty Doll88 Hardcore' )
	expect( parser.get( 'group' ) ).toBe( 'VSEX' )
	expect( parser.get( 'year' ) ).toBe( 2024 )
	expect( parser.get( 'date' ) ).toBeInstanceOf( Date )
	expect( parser.get( 'date' ) ).toEqual( new Date( 2024, 11, 25 ) )
	expect( parser.get( 'flags' ) ).toEqual( [ 'XXX' ] )
	expect( parser.get( 'source' ) ).toBeNull()
	expect( parser.get( 'format' ) ).toBe( 'MP4' )
	expect( parser.get( 'resolution' ) ).toBe( '2160p' )
	expect( parser.get( 'type' ) ).toBe( 'XXX' )
})

test( 'XXX #4 - VR180 with 3630p resolution', () =>
{
	const parser = ReleaseParser( 'VirtualTaboo.26.06.16.Boni.XXX.VR180.3630p.MP4-Narcos', 'XXX' )

	expect( parser.get( 'flags' ) ).toEqual( [ 'VR180', 'XXX' ] )
	expect( parser.get( 'resolution' ) ).toBe( '3630p' )
})
