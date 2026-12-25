import { test, expect } from 'vitest'
import ReleaseParser from '../ReleaseParser.js'

test( 'Apps #1', () =>
{
	const parser = ReleaseParser( 'RSP.OGG.Vorbis.Player.OCX.v2.5.0-Lz0', 'Apps' )

	expect( parser.get( 'title' ) ).toBe( 'RSP OGG Vorbis Player OCX' )
	expect( parser.get( 'group' ) ).toBe( 'Lz0' )
	expect( parser.get( 'version' ) ).toBe( '2.5.0' )
	expect( parser.get( 'type' ) ).toBe( 'App' )
})

test( 'Apps #2', () =>
{
	const parser = ReleaseParser( 'ActiveState.Visual.Python.for.VS.2003.v1.8.1.2082.WinNT2K.Incl.Keygenerator-TMG', 'Games' )

	expect( parser.get( 'title' ) ).toBe( 'ActiveState Visual Python for VS 2003' )
	expect( parser.get( 'group' ) ).toBe( 'TMG' )
	expect( parser.get( 'year' ) ).toBe( 2003 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'KEYGEN' ] )
	expect( parser.get( 'os' ) ).toBe( 'Windows' )
	expect( parser.get( 'version' ) ).toBe( '1.8.1.2082' )
	expect( parser.get( 'type' ) ).toBe( 'App' )
	expect( parser.get( 'section' ) ).toBe( 'APPS' )
})

test( 'Apps #3', () =>
{
	const parser = ReleaseParser( 'Aviano.Update.v1.03-ANOMALY', '0day' )

	expect( parser.get( 'title' ) ).toBe( 'Aviano' )
	expect( parser.get( 'group' ) ).toBe( 'ANOMALY' )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Update' ] )
	expect( parser.get( 'version' ) ).toBe( '1.03' )
	expect( parser.get( 'type' ) ).toBe( 'Game' )
	expect( parser.get( 'section' ) ).toBe( 'GAMES-0DAY' )
})

test( 'Apps #4', () =>
{
	const parser = ReleaseParser( 'QUIZWARE.PRACTICE.TESTS.FOR.COMPUTER.ASSOCIATES.CERTIFICATIONS.V4.84-JGT', 'ebook' )

	expect( parser.get( 'title' ) ).toBe( 'Quizware Practice Tests For Computer Associates Certifications' )
	expect( parser.get( 'group' ) ).toBe( 'JGT' )
	expect( parser.get( 'version' ) ).toBe( '4.84' )
	expect( parser.get( 'type' ) ).toBe( 'App' )
})

test( 'Apps #5 - Movie Source and Audio in rls name', () =>
{
	const parser = ReleaseParser( 'SurCode.DVD.Professional.DTS.Encoder.v1.0.21.Retail-iNTENSiON', 'Apps' )

	expect( parser.get( 'title' ) ).toBe( 'SurCode DVD Professional DTS Encoder' )
	expect( parser.get( 'group' ) ).toBe( 'iNTENSiON' )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Retail' ] )
	expect( parser.get( 'source' ) ).toBeNull()
	expect( parser.get( 'audio' ) ).toBeNull()
	expect( parser.get( 'version' ) ).toBe( '1.0.21' )
	expect( parser.get( 'type' ) ).toBe( 'App' )
})

test( 'Apps #6 - OS in rls name', () =>
{
	const parser = ReleaseParser( 'Schweighofer.Win1A.Lohn.v23.10.4.0.German.WinALL.Incl.Keygen-BLiZZARD', 'Apps' )

	expect( parser.get( 'title' ) ).toBe( 'Schweighofer Win1A Lohn' )
	expect( parser.get( 'group' ) ).toBe( 'BLiZZARD' )
	expect( parser.get( 'flags' ) ).toEqual( [ 'KEYGEN' ] )
	expect( parser.get( 'os' ) ).toBe( 'Windows' )
	expect( parser.get( 'version' ) ).toBe( '23.10.4.0' )
	expect( parser.get( 'language' ) ).toEqual( { de: 'German' } )
	expect( parser.get( 'type' ) ).toBe( 'App' )
})

test( 'Apps #7 - Remove OS from rls name', () =>
{
	const parser = ReleaseParser( 'Broforce.Forever.MacOS-I_KnoW', 'Pre' )

	expect( parser.get( 'title' ) ).toBe( 'Broforce Forever' )
	expect( parser.get( 'group' ) ).toBe( 'I_KnoW' )
	expect( parser.get( 'os' ) ).toBe( 'macOS' )
	expect( parser.get( 'type' ) ).toBe( 'Game' )
})

test( 'Apps #8 - Symbian App - dont falsely parse episode and season', () =>
{
	const parser = ReleaseParser( 'PocketTorch.AquaCalendar.V1.v1.2.N3650.NGAGE.SX1.S60.SymbianOS.READ.NFO.Cracked-aSxPDA', 'NGAGE' )

	expect( parser.get( 'title' ) ).toBe( 'PocketTorch AquaCalendar' )
	expect( parser.get( 'group' ) ).toBe( 'aSxPDA' )
	expect( parser.get( 'season' ) ).toBeNull()
	expect( parser.get( 'episode' ) ).toBeNull()
	expect( parser.get( 'flags' ) ).toEqual( [ 'Cracked', 'READNFO' ] )
	expect( parser.get( 'device' ) ).toBe( 'Nokia N-Gage' )
	expect( parser.get( 'os' ) ).toBe( 'Symbian' )
	expect( parser.get( 'version' ) ).toBe( '1.v1' )
	expect( parser.get( 'type' ) ).toBe( 'App' )
	expect( parser.get( 'section' ) ).toBe( 'APPS-MOBiLE' )
})

test( 'Apps #9 - Win stuff', () =>
{
	const parser = ReleaseParser( 'TweakNow.PowerPack.2003.Professional.v1.2.Win.98.ME.2K.XP.RETAIL-iPA', 'APPS' )

	expect( parser.get( 'title' ) ).toBe( 'TweakNow PowerPack 2003 Professional' )
	expect( parser.get( 'group' ) ).toBe( 'iPA' )
	expect( parser.get( 'year' ) ).toBe( 2003 )
	expect( parser.get( 'flags' ) ).toEqual( [ 'Retail' ] )
	expect( parser.get( 'os' ) ).toBe( 'Windows' )
	expect( parser.get( 'version' ) ).toBe( '1.2' )
	expect( parser.get( 'type' ) ).toBe( 'App' )
})

test( 'App section retains the 0day hint', () =>
{
	const parser = ReleaseParser( 'ElectraSoft.32bit.Email.Broadcaster.v25.10.31.Incl.Keygen-RLTS', 'APPS-0DAY' )

	expect( parser.get( 'type' ) ).toBe( 'App' )
	expect( parser.get( 'section' ) ).toBe( 'APPS-0DAY' )
})

test( 'Mobile OS selects the mobile section without a device', () =>
{
	const parser = ReleaseParser( 'Duolingo.Language.Lessons.v6.67.ANDROiD-rGPDA' )

	expect( parser.get( 'type' ) ).toBe( 'App' )
	expect( parser.get( 'section' ) ).toBe( 'APPS-MOBiLE' )
})

test( 'Cover flag takes precedence over the app type', () =>
{
	const parser = ReleaseParser( 'SF.CD-Cover.v2.01.Win9xNT.Registered-TRPS' )

	expect( parser.get( 'type' ) ).toBe( 'App' )
	expect( parser.get( 'section' ) ).toBe( 'COVERS' )
})

test( 'Uppercase titles capitalize both parts of a hyphenated word', () =>
{
	const parser = ReleaseParser( 'AVANTI.CORP.STAR-HSPICE.v97.4.FINAL.CRACKED-RiSE', 'APPS' )

	expect( parser.get( 'title' ) ).toBe( 'Avanti Corp Star-Hspice' )
})
