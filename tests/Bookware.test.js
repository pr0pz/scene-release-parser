import { test, expect } from 'vitest'
import ReleaseParser from '../ReleaseParser.js'

test( 'Bookware #1', () =>
{
	const parser = ReleaseParser( 'PluralSight.Microsoft.Azure.Network.Engineer-secure.And.Monitor.Networks.Bookware-KNiSO', '0day' )

	expect( parser.get( 'title' ) ).toBe( 'Microsoft Azure Network Engineer-secure And Monitor Networks' )
	expect( parser.get( 'group' ) ).toBe( 'KNiSO' )
	expect( parser.get( 'source' ) ).toBe( 'PluralSight' )
	expect( parser.get( 'type' ) ).toBe( 'Bookware' )
	expect( parser.get( 'section' ) ).toBe( 'BOOKWARE-0DAY' )
})

test( 'Bookware #2 - With language', () =>
{
	const parser = ReleaseParser( 'UDEMY.Desarrollando.el.Sistema.SysCarteleria.v2.Visual.FoxPro.SPANISH.BOOKWARE-iLEARN', 'PRE' )

	expect( parser.get( 'title' ) ).toBe( 'Desarrollando el Sistema SysCarteleria v2 Visual FoxPro' )
	expect( parser.get( 'group' ) ).toBe( 'iLEARN' )
	expect( parser.get( 'source' ) ).toBe( 'Udemy' )
	expect( parser.get( 'language' ) ).toEqual( { es: 'Spanish' } )
	expect( parser.get( 'type' ) ).toBe( 'Bookware' )
})

test( 'Bookware #3 - With version (update)', () =>
{
	const parser = ReleaseParser( 'PluralSight.Angular.Getting.Started.UPDATED.20220706.Bookware-KNiSO', 'PRE' )

	expect( parser.get( 'title' ) ).toBe( 'Angular Getting Started' )
	expect( parser.get( 'group' ) ).toBe( 'KNiSO' )
	expect( parser.get( 'source' ) ).toBe( 'PluralSight' )
	expect( parser.get( 'version' ) ).toBe( '20220706' )
	expect( parser.get( 'type' ) ).toBe( 'Bookware' )
})

test( 'Bookware #4 - Provider prefix without a Bookware tag', () =>
{
	const parser = ReleaseParser( 'UDEMY.Introduction.To.PHP-KNiSO' )

	expect( parser.get( 'source' ) ).toBe( 'Udemy' )
	expect( parser.get( 'type' ) ).toBe( 'Bookware' )
	expect( parser.get( 'section' ) ).toBe( 'BOOKWARE' )
})
