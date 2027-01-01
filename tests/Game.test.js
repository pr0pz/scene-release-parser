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
	expect( parser.get( 'section' ) ).toBe( 'NSW' )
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
	expect( parser.get( 'section' ) ).toBe( 'Wii' )
})

test( 'Game - Numbered Atari console', () =>
{
	const parser = ReleaseParser( 'Mr_Run_and_Jump_ATARI2600-SUXXORS', 'GAMES-CONSOLE' )

	expect( parser.get( 'device' ) ).toBe( 'Atari' )
	expect( parser.get( 'title' ) ).toBe( 'Mr Run and Jump' )
	expect( parser.get( 'type' ) ).toBe( 'Game' )
	expect( parser.get( 'section' ) ).toBe( 'GAMES-CONSOLE' )
})

test( 'Game - SMS suffix identifies a Sega Master System release', () =>
{
	const parser = ReleaseParser( 'BlissFire_SMS-bADkARMA', 'GAMES' )

	expect( parser.get( 'device' ) ).toBe( 'Sega Master System' )
	expect( parser.get( 'section' ) ).toBe( 'GAMES-CONSOLE' )
})

test( 'Game - NDS suffix identifies a Nintendo DS release', () =>
{
	const parser = ReleaseParser( 'Mega_Man_Star_Force_3_Red_Joker_USA_NDS-XPA', 'NDS' )

	expect( parser.get( 'device' ) ).toBe( 'Nintendo DS' )
	expect( parser.get( 'type' ) ).toBe( 'Game' )
	expect( parser.get( 'section' ) ).toBe( 'NDS' )
})

test( 'Game - PSV before the group identifies the console', () =>
{
	const parser = ReleaseParser( 'Spy_Hunter_PSV-TRSI', 'PSV' )

	expect( parser.get( 'device' ) ).toBe( 'Playstation Vita' )
	expect( parser.get( 'title' ) ).toBe( 'Spy Hunter' )
})

test( 'A Roman numeral before the console is part of the title', () =>
{
	const parser = ReleaseParser( 'Grand.Theft.Auto.V.PS3-DUPLEX', 'PS3' )

	expect( parser.get( 'title' ) ).toBe( 'Grand Theft Auto V' )
	expect( parser.get( 'version' ) ).toBeNull()
})

test( 'V2 in the game name preserves the edition that follows', () =>
{
	const parser = ReleaseParser( 'Sniper.Elite.V2.Remastered.PS4-DUPLEX', 'PS4' )

	expect( parser.get( 'title' ) ).toBe( 'Sniper Elite V2 Remastered' )
})

test( 'Game - Flags directly before the console stay out of the title', () =>
{
	const parser = ReleaseParser( 'LEGO_Movie_Videogame_DiRFiX_PROPER_PSV-TRSI', 'PSV' )

	expect( parser.get( 'title' ) ).toBe( 'LEGO Movie Videogame' )
	expect( parser.get( 'flags' ) ).toEqual( [ 'DIRFiX', 'Proper' ] )
	expect( parser.get( 'device' ) ).toBe( 'Playstation Vita' )
})

test( 'Game - Portable stays in the title before the console', () =>
{
	const parser = ReleaseParser( 'Persona_3_Portable_NSW-HR', 'NSW' )

	expect( parser.get( 'title' ) ).toBe( 'Persona 3 Portable' )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Portable' ] )
	expect( parser.get( 'device' ) ).toBe( 'Nintendo Switch' )
})

test( 'Game - Keep the edition name before a technical flag', () =>
{
	const parser = ReleaseParser( 'One.Piece.Unlimited.World.Red.Deluxe.Edition.PROPER.NSW-BigBlueBox', 'NSW' )

	expect( parser.get( 'title' ) ).toBe( 'One Piece Unlimited World Red Deluxe Edition' )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Deluxe Edition', 'Proper' ] )
})

test( 'Game #5 - Dreamcast abbreviation DC', () =>
{
	const parser = ReleaseParser( 'Sonic.Adventure.DC-GRP', 'games' )

	expect( parser.get( 'title' ) ).toBe( 'Sonic Adventure' )
	expect( parser.get( 'flags' ) ).toBeNull()
	expect( parser.get( 'device' ) ).toBe( 'Sega Dreamcast' )
	expect( parser.get( 'type' ) ).toBe( 'Game' )
})

test( 'Versioned game update with a section hint', () =>
{
	const parser = ReleaseParser( 'Surviving.Mars.Relaunched.Feeding.the.Future.Update.v1.1.1-RUNE', 'GAMES-DOX' )

	expect( parser.get( 'type' ) ).toBe( 'Game' )
	expect( parser.get( 'section' ) ).toBe( 'GAMES-DOX' )
})

test( 'A game group identifies an update filed under APPS', () =>
{
	const parser = ReleaseParser( 'Doom.3.BFG.Edition.Update.v1.0.0.2-PLAYMAGiC', 'APPS' )

	expect( parser.get( 'type' ) ).toBe( 'Game' )
	expect( parser.get( 'section' ) ).toBe( 'GAMES-DOX' )
})

test( 'RAZORDOX update with F00 in the name remains a game', () =>
{
	const parser = ReleaseParser( 'Warhammer.Firwarrior.F00.Update-RAZORDOX', 'GAMES-DOX' )

	expect( parser.get( 'type' ) ).toBe( 'Game' )
	expect( parser.get( 'section' ) ).toBe( 'GAMES-DOX' )
})

test( 'Trainer without a version selects GAMES-DOX', () =>
{
	const parser = ReleaseParser( '007.First.Light.Plus.5.Trainer-PLAYMAGiC' )

	expect( parser.get( 'type' ) ).toBe( 'Game' )
	expect( parser.get( 'section' ) ).toBe( 'GAMES-DOX' )
})

test( 'A year and hyphens in a game trainer do not imply music', () =>
{
	const parser = ReleaseParser( 'Skateboard_Park_Tycoon_2004-PLUS-1-TRAINER-PIZZA', 'GAMES-DOX' )

	expect( parser.get( 'flags' ) ).toEqual( [ 'TRAiNER' ] )
	expect( parser.get( 'type' ) ).toBe( 'Game' )
	expect( parser.get( 'section' ) ).toBe( 'GAMES-DOX' )
})

test( '4x4 in a game name preserves the trainer flag', () =>
{
	const parser = ReleaseParser( 'Larry.Raglands.4x4.Challenge.Plus.1.Trainer-JMP', 'GAMES-DOX' )

	expect( parser.get( 'flags' ) ).toEqual( [ 'TRAiNER' ] )
	expect( parser.get( 'type' ) ).toBe( 'Game' )
	expect( parser.get( 'section' ) ).toBe( 'GAMES-DOX' )
})

test( 'Trainer Simulator is part of the game title', () =>
{
	const parser = ReleaseParser( 'Animal.Trainer.Simulator-TENOKE', 'GAMES' )

	expect( parser.get( 'title' ) ).toBe( 'Animal Trainer Simulator' )
	expect( parser.get( 'flags' ) ).toBeNull()
	expect( parser.get( 'section' ) ).toBe( 'GAMES' )
})

test( 'A game group alone identifies a release filed under PRE', () =>
{
	const parser = ReleaseParser( 'Ratchet.and.Clank.Quest.for.Booty-DUPLEX', 'PRE' )

	expect( parser.get( 'type' ) ).toBe( 'Game' )
	expect( parser.get( 'section' ) ).toBe( 'GAMES' )
})

test( 'Game group resolves a bare 0DAY hint', () =>
{
	const parser = ReleaseParser( 'Nascar_Revolution-PARADiGM', '0DAY' )

	expect( parser.get( 'type' ) ).toBe( 'Game' )
	expect( parser.get( 'section' ) ).toBe( 'GAMES-0DAY' )
})

test( 'NCAA Football with a console and no matchup', () =>
{
	const parser = ReleaseParser( 'NCAA.Football.2007.USA.UMDRiP.READNFO.PSP-SUSHi', 'PSP' )

	expect( parser.get( 'type' ) ).toBe( 'Game' )
	expect( parser.get( 'section' ) ).toBe( 'PSP' )
})

test( 'A PS2 disc takes precedence over a sports match', () =>
{
	const parser = ReleaseParser( 'WWE.Smackdown.vs.RAW.2006.PS2DVD-Allstars', 'SPORTS' )

	expect( parser.get( 'source' ) ).toBe( 'Console Disc' )
	expect( parser.get( 'device' ) ).toBe( 'Playstation 2' )
	expect( parser.get( 'type' ) ).toBe( 'Game' )
	expect( parser.get( 'section' ) ).toBe( 'PS2' )
})

test( 'The (32) group keeps the preceding region out of the game title', () =>
{
	const parser = ReleaseParser( 'NHL_2K2_(Usa)-(32)', 'GAMES' )

	expect( parser.get( 'group' ) ).toBe( '(32)' )
	expect( parser.get( 'title' ) ).toBe( 'NHL 2K2' )
})

test( 'The (64) group allows a preceding language tag', () =>
{
	const parser = ReleaseParser( 'Columns_Crown_(Usa)-(64)', 'GAMES' )

	expect( parser.get( 'group' ) ).toBe( '(64)' )
	expect( parser.get( 'language' ) ).toEqual( { en: 'English' } )
})

test( 'A world snooker game image has no tournament round', () =>
{
	const parser = ReleaseParser( 'World.Snooker.Championship.2005.Mini.Image-iND', 'GAMES' )

	expect( parser.get( 'type' ) ).toBe( 'Game' )
	expect( parser.get( 'section' ) ).toBe( 'GAMES' )
})
