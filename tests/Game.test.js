import { test, expect } from 'vitest'
import ReleaseParser from '../ReleaseParser.js'

test( 'Game #1', () =>
{
	const parser = ReleaseParser( 'Diablo_II_Resurrected_Update_v1.0.0.3_incl_Offline_Crack_NSW-VENOM', 'games' )

	expect( parser.get( 'title' ) ).toBe( 'Diablo II Resurrected' )
	expect( parser.get( 'group' ) ).toBe( 'VENOM' )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Incl. Crack', 'Update' ] )
	expect( parser.get( 'device' ) ).toBe( 'Nintendo Switch' )
	expect( parser.get( 'version' ) ).toBe( '1.0.0.3' )
	expect( parser.get( 'type' ) ).toBe( 'Game' )
})

test( 'Game #2 - Simple with device', () =>
{
	const parser = ReleaseParser( 'Madshot_NSW-VENOM', 'games' )

	expect( parser.get( 'title' ) ).toBe( 'Madshot' )
	expect( parser.get( 'group' ) ).toBe( 'VENOM' )
	expect( parser.get( 'device' ) ).toBe( 'Nintendo Switch' )
	expect( parser.get( 'type' ) ).toBe( 'Game' )
})

test( 'Game #3 - Console disc', () =>
{
	const parser = ReleaseParser( 'NFL_Madden_2007_USA_BLUERAY_PS3-PARADOX', 'PS3' )

	expect( parser.get( 'title' ) ).toBe( 'NFL Madden 2007' )
	expect( parser.get( 'group' ) ).toBe( 'PARADOX' )
	expect( parser.get( 'year' ) ).toBe( 2007 )
	expect( parser.get( 'source' ) ).toBe( 'Console Disc' )
	expect( parser.get( 'device' ) ).toBe( 'Playstation 3' )
	expect( parser.get( 'language' ) ).toEqual( { en: 'English' } )
	expect( parser.get( 'type' ) ).toBe( 'Game' )
})

test( 'Game #4 - Console disc', () =>
{
	const parser = ReleaseParser( 'Super_Smash_Bros_Brawl_DVD5_PAL_VC_SMD_Wii-WiiLeet', 'Wii' )

	expect( parser.get( 'title' ) ).toBe( 'Super Smash Bros Brawl' )
	expect( parser.get( 'group' ) ).toBe( 'WiiLeet' )
	expect( parser.get( 'disc' ) ).toBe( 5 )
	expect( parser.get( 'format' ) ).toBe( 'DVDR' )
	expect( parser.get( 'resolution' ) ).toBe( 'PAL' )
	expect( parser.get( 'device' ) ).toBe( 'Nintendo WII' )
	expect( parser.get( 'type' ) ).toBe( 'Game' )
})

test( 'Game - Numbered Atari console', () =>
{
	const parser = ReleaseParser( 'Orbit_Atari2600-GRP' )

	expect( parser.get( 'device' ) ).toBe( 'Atari' )
	expect( parser.get( 'title' ) ).toBe( 'Orbit' )
	expect( parser.get( 'type' ) ).toBe( 'Game' )
})

test( 'Game - PSV before the group identifies the console', () =>
{
	const parser = ReleaseParser( 'Orbit_PSV-GRP' )

	expect( parser.get( 'device' ) ).toBe( 'Playstation Vita' )
	expect( parser.get( 'title' ) ).toBe( 'Orbit' )
})

test( 'Game #5 - Dreamcast abbreviation DC', () =>
{
	const parser = ReleaseParser( 'Sonic.Adventure.DC-GRP', 'games' )

	expect( parser.get( 'title' ) ).toBe( 'Sonic Adventure' )
	expect( parser.get( 'flags' ) ).toBeNull()
	expect( parser.get( 'device' ) ).toBe( 'Sega Dreamcast' )
	expect( parser.get( 'type' ) ).toBe( 'Game' )
})
