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

test( 'Repeated It in a course title is not an Italian language tag', () =>
{
	const parser = ReleaseParser( 'KelbyOne.Light.It.Shoot.It.Retouch.It.BOOKWARE-iNKiSO', 'BOOKWARE' )

	expect( parser.get( 'title' ) ).toBe( 'Light It Shoot It Retouch It' )
	expect( parser.get( 'language' ) ).toBeNull()
})

test( 'Only the language tag after the course title is removed', () =>
{
	const parser = ReleaseParser( 'Udemy.Excel.in.Hindi.Zero.Expert.HINDI.BOOKWARE-BOOKTIME', 'BOOKWARE' )

	expect( parser.get( 'title' ) ).toBe( 'Excel in Hindi Zero Expert' )
	expect( parser.get( 'language' ) ).toEqual( { hi: 'Hindi' } )
})

test( 'A language repeated in the course name is part of the title', () =>
{
	const parser = ReleaseParser( 'UDEMY.Danish.Course.Learn.Beginners.Danish.18.Hours.of.Danish.BOOKWARE-iLEARN', 'BOOKWARE' )

	expect( parser.get( 'title' ) ).toBe( 'Danish Course Learn Beginners Danish 18 Hours of Danish' )
	expect( parser.get( 'language' ) ).toBeNull()
})

test( 'A language suffix after C++ preserves the course title', () =>
{
	const parser = ReleaseParser( 'La.Formation.Initiation.A.La.Programmation.En.C++.FRENCH-NEWiSO', 'BOOKWARE' )

	expect( parser.get( 'title' ) ).toBe( 'Initiation A La Programmation En C++' )
	expect( parser.get( 'language' ) ).toEqual( { fr: 'French' } )
})

test( 'A word before the language tag cannot become a subtitle flag', () =>
{
	const parser = ReleaseParser( 'UDEMY_MENTE_EMPRENDEDORA_SUBLIMINAL_SPANISH_TUTORIAL-COMPRISED', 'BOOKWARE' )

	expect( parser.get( 'title' ) ).toBe( 'Mente Emprendedora Subliminal' )
	expect( parser.get( 'language' ) ).toEqual( { es: 'Spanish' } )
})

test( 'A language before the retail year belongs to the metadata', () =>
{
	const parser = ReleaseParser( 'Chip.Foto.Video.Digital.Special.-.Digitale.Fotos.German.2004.Retail.Bookware-Elements', 'BOOKWARE' )

	expect( parser.get( 'language' ) ).toEqual( { de: 'German' } )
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
	expect( parser.get( 'title' ) ).toBe( 'Introduction To PHP' )
	expect( parser.get( 'type' ) ).toBe( 'Bookware' )
	expect( parser.get( 'section' ) ).toBe( 'BOOKWARE' )
})

test( 'A CD source in the Bookware section does not imply a provider prefix', () =>
{
	const parser = ReleaseParser( 'Windows.Net.Magazine.Super.CD.Volume.4.June2002-JGTiSO', 'BOOKWARE' )

	expect( parser.get( 'source' ) ).toBe( 'CD' )
	expect( parser.get( 'title' ) ).toBe( 'Windows Net' )
	expect( parser.get( 'type' ) ).toBe( 'Bookware' )
	expect( parser.get( 'section' ) ).toBe( 'BOOKWARE' )
})

test( 'A multi-word provider and its separator stay out of the course title', () =>
{
	const parser = ReleaseParser( 'The.Great.Courses.Plus.-.Our.Night.Sky.2010.BOOKWARE-LERNSTUF', 'BOOKWARE' )

	expect( parser.get( 'source' ) ).toBe( 'The.Great.Courses.Plus' )
	expect( parser.get( 'title' ) ).toBe( 'Our Night Sky 2010' )
})

test( 'An underscore-separated provider identifies an untagged course', () =>
{
	const parser = ReleaseParser( 'EXPANDING_SECURITY_CISSP_8_DOMAINS-iLLiTERATE' )

	expect( parser.get( 'source' ) ).toBe( 'Expanding_Security' )
	expect( parser.get( 'title' ) ).toBe( 'CISSP 8 DOMAINS' )
	expect( parser.get( 'type' ) ).toBe( 'Bookware' )
})

test( 'A tutorial tag identifies a provider that also occurs as an artist', () =>
{
	const parser = ReleaseParser( 'Truefire.Folk.Genre.Study.TUTORiAL-ADSR', 'BOOKWARE' )

	expect( parser.get( 'source' ) ).toBe( 'Truefire' )
	expect( parser.get( 'title' ) ).toBe( 'Folk Genre Study' )
})

test( 'Only trailing flags are removed from an untagged course title', () =>
{
	const parser = ReleaseParser( 'Udemy.Blender.to.Unreal.Engine.5.The.Complete.Beginners.Guide.NFOFIX-AG', 'BOOKWARE' )

	expect( parser.get( 'title' ) ).toBe( 'Blender to Unreal Engine 5 The Complete Beginners Guide' )
})

test( 'A disc suffix after the tutorial tag stays out of the title', () =>
{
	const parser = ReleaseParser( 'Lynda.com.Get.in.the.Mix.with.Logic.Pro.TUTORiAL.DVDR-DYNAMiCS', 'BOOKWARE' )

	expect( parser.get( 'source' ) ).toBe( 'Lynda.com' )
	expect( parser.get( 'title' ) ).toBe( 'Get in the Mix with Logic Pro' )
})

test( 'A separated update date before the group is a Bookware version', () =>
{
	const parser = ReleaseParser( 'Linkedin.Learning.Excel.Weekly.Challenge.UPDATE.2019.06.21-APoLLo', 'BOOKWARE' )

	expect( parser.get( 'version' ) ).toBe( '2019.06.21' )
	expect( parser.get( 'title' ) ).toBe( 'Excel Weekly Challenge' )
})

test( 'A named update month stays out of the course title', () =>
{
	const parser = ReleaseParser( 'Linkedin.Learning.-.JMeter.Performance.And.Load.Testing.UPDATED.January.2026.BOOKWARE-LERNSTUF', 'BOOKWARE' )

	expect( parser.get( 'version' ) ).toBe( 'January.2026' )
	expect( parser.get( 'title' ) ).toBe( 'JMeter Performance And Load Testing' )
})
