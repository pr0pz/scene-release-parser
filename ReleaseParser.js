import patterns from './ReleasePatterns.js';

const asArray = ( value ) => ( Array.isArray( value ) ? value : [ value ] );
const isNonMobileOs = ( os ) => !patterns.OS_MOBILE.includes( os );
const numericDate = new RegExp( `[._(-]${patterns.REGEX_DATE}[._)-]`, 'i' );
const movieSuffix = new RegExp( `\\.${patterns.REGEX_YEAR_SIMPLE}\\.[^-]+-\\w+$`, 'i' );
const sports = new RegExp( `^(?:${patterns.SPORTS.join( '|' )})[._]`, 'i' );
const bookwareProvider = new RegExp( `^(?:${patterns.BOOKWARE.join( '|' )})[._-]`, 'i' );
const monthNames = Object.values( patterns.MONTHS ).join( '|' );
const bookwareVersion = patterns.REGEX_VERSION_BOOKWARE.replace( '%monthname%', monthNames );
const languageTags = Object.entries( patterns.LANGUAGES ).map( ( [ code, names ] ) =>
{
	const aliases = asArray( names );
	const pattern = `(?:${aliases.join( '|' )})`;
	return { code, name: aliases[0], pattern, tag: new RegExp( `[._(-]${pattern}[._)-]`, 'i' ) };
} );
const languageTag = new RegExp( `[._(-](?:${languageTags.map( tag => tag.pattern ).join( '|' )})[._)-]`, 'i' );

// Keep iTunes (iT) distinct from Italian (IT).
const caseSensitive = [ 'PAL', 'OST', 'DAT Tape', 'iT' ];
const flagsWithLiteralName = [ 'Cover', 'Final', 'HR', 'New', 'Promo', 'TRAiNER', 'V2', 'V3', 'Vertical' ];

const emptyData = {
	release: null, // Original rls name
	title: null, // First part of title
	titleExtra: null, // Second part of title (optional) like Name of track/episode/book/xxx etc.
	group: null,
	year: null,
	date: null,
	season: null, // For TV rls
	episode: null, // For TV/Audiobook/Ebook (issue) rls
	disc: null, // For complete disc releases
	flags: null, // Misc rls name flags
	source: null,
	format: null, // Rls format/encoding
	resolution: null, // For Video rls
	audio: null, // For Video rls
	device: null, // For Software/Game rls
	os: null, // For Software/Game rls
	version: null, // For Software/Game rls
	language: null, // Object with language code as key and name as value (in english)
	country: null, // Release country
	type: null,
	section: null, // PreDB section
};

/**
 * Validate the entire group name without parsing a release.
 *
 * @param {string|null} group
 * @return {boolean}
 */
export const isValidGroup = ( group ) =>
{
	if ( typeof group !== 'string' || group === '' || group === 'NOGRP' ) return false;
	if ( /^[a-z0-9]+$/i.test( group ) ) return true;
	if ( group.includes( '(' ) ) return patterns.GROUPS_WITH_PARENTHESES.includes( group.toLowerCase() );
	if ( /^[._]|[._]$/.test( group ) || !/[a-z0-9]/i.test( group ) ) return false;

	// Allow one non-empty bracket pair, as in [NoFS] or PiRaTeS[TGx].
	if ( !/^[\w.]*(?:\[[\w.]+\][\w.]*)?$/.test( group ) ) return false;

	// Long suffixes with many parts often contain the title or release metadata.
	return group.length < 20 || group.split( /[._]+/, 5 ).length <= 4;
};

/**
 * ReleaseParser - A library for parsing scene release names.
 *
 * @author Wellington Estevo
 * @version 1.12.0
 *
 * @module ReleaseParser
 * @param {string} [releaseName] - Original release name.
 * @param {string} [section] - Original release section for even better parsing.
 */

const ReleaseParser = /** @lends module:ReleaseParser */ ( releaseName = '', section = '' ) =>
{
	let recheckFlags = false;

	/**
	 * Object toString() override: allows the object to decide how it will react when it is treated like a string.
	 *
	 * @public
	 * @return {string} Stringified attribute values.
	 */
	const toString = () =>
	{
		let classString = '';
		const type = get( 'type' )?.toLowerCase();
		const informations = getAll();

		// Loop all values and put together the stringified class
		for ( let information in informations )
		{
			const informationValue = informations[information];

			// Skip original release name and debug
			if ( information === 'release' || information === 'debug' ) continue;

			// Rename var title based on attributes
			if ( get( 'titleExtra' ) )
			{
				if ( information === 'title' )
				{
					switch ( type )
					{
						case 'ebook':
						case 'abook':
							information = type === 'abook' && has( 'season' ) && has( 'episode' ) ? 'Series' : 'Author';
							break;

						case 'music':
						case 'musicvideo':
							information = 'Artist';
							break;

						case 'tv':
						case 'anime':
							information = 'Show';
							break;

						case 'xxx':
							information = 'Publisher';
							break;

						default:
							information = 'Name';
							break;
					}
				}
				// Rename title_extra based on attributes
				else if ( information === 'titleExtra' )
				{
					if ( hasAttribute( [ 'CD Single', 'Web Single', 'VLS' ], 'source' ) )
					{
						information = 'Song';
					}
					else if ( hasAttribute( [ 'CD Album', 'Vinyl', 'LP' ], 'source' ) )
					{
						information = 'Album';
					}
					else if ( hasAttribute( [ 'EP', 'CD EP' ], 'source' ) )
					{
						information = 'EP';
					}
					else
					{
						information = 'Title';
					}
				}
			}
			else
			{
				// Sports without extra title
				if ( get( 'type' ) === 'Sports' && information === 'title' ) information = 'Name';
			}

			// Set ebook episode to edition
			if ( get( 'type' ) === 'eBook' && information === 'episode' ) information = 'Issue';

			// Value set?
			if ( !informationValue ) continue;

			// Some attributes can have more then one value.
			// So put them together in this var.
			let values;

			// We have to handle Date a little bit different.
			if ( Object.prototype.toString.call( informationValue ) === '[object Date]' )
			{
				// https://stackoverflow.com/questions/3605214/javascript-add-leading-zeroes-to-date
				values = informationValue.toLocaleString( 'de-DE', {
					// you can use undefined as first argument
					year: 'numeric',
					month: '2-digit',
					day: '2-digit',
				} );
			}
			// Join all found languages
			else if ( information === 'language' )
			{
				values = Object.values( informationValue ).join( ', ' );
			}
			else
			{
				values = Array.isArray( informationValue ) ? informationValue.join( ', ' ) : informationValue;
			}

			// Separate every information type with a slash
			if ( classString ) classString += ' / ';

			classString += `${capitalizeWord( information )}: ${values}`;
		}

		return classString;
	};

	const parseLanguage = () =>
	{
		// In match titles, phrases like "Octavos.De.Final" precede the language tags.
		const versus = releaseName.search( /\.vs\./i );
		const nameToScan = versus !== -1 && isType( 'sports' ) ? releaseName.slice( versus ) : releaseName;
		if ( !languageTag.test( nameToScan ) ) return;

		const languages = {};
		let regexPattern;

		for ( const { code, name, pattern, tag } of languageTags )
		{
			// Only check the surrounding metadata for tags present in this release.
			if ( !tag.test( nameToScan ) ) continue;
			regexPattern ??= cleanupPattern( nameToScan, patterns.REGEX_LANGUAGE, [
				'audio',
				'device',
				'flags',
				'format',
				'group',
				'os',
				'resolution',
				'source',
				'year',
			] );
			if ( toRegExp( regexPattern.replace( '%language_pattern%', pattern ) ).test( nameToScan ) )
				languages[code] = name;
		}

		if ( Object.keys( languages ).length ) set( 'language', languages );
	};

	const parseDate = () =>
	{
		let matches = releaseName.match( numericDate );

		let day, month, year;

		if ( matches )
		{
			// Keep leading zeroes until we know which component is the year.
			year = matches[1];
			month = matches[2];
			day = matches[3];

			if ( releaseName.match( toRegExp( patterns.REGEX_DATE_MUSIC ) ) ) [ year, day ] = [ day, year ];

			if ( day.length === 4 )
			{
				// Neither four-digit component can be a day.
				if ( year.length === 4 ) return;
				[ year, day ] = [ day, year ];
			}

			if ( month > 12 ) [ month, day ] = [ day, month ];

			// Match PHP's two-digit year range of 1970–2069.
			if ( year.length === 2 ) year = ( year <= 69 ? 2000 : 1900 ) + Number( year );
		}
		else
		{
			// Cleanup release name for better matching
			const releaseNameCleaned = cleanup( releaseName, 'episode' );

			const pattern = patterns.REGEX_DATE_MONTHNAME.replace( '%monthname%', monthNames );
			matches = releaseNameCleaned.match( toRegExp( `/[._-]${pattern}[._-]/i` ) );
			if ( !matches ) return;

			day = matches[1] || matches[3] || matches[5] || 1;
			year = matches[4];
			month = Object.keys( patterns.MONTHS ).find( ( key ) =>
				new RegExp( patterns.MONTHS[key], 'i' ).test( matches[2] )
			);
		}

		setDate( Number( year ), Number( month ), Number( day ) );
	};

	const setDate = ( year, month, day ) =>
	{
		// Reject calendar rollovers and clear any earlier guess for an invalid concert date.
		const date = new Date( year, month - 1, day );
		const valid = date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
		set( 'date', valid ? date : null );
	};

	const parseMusicDate = () =>
	{
		const year = get( 'year' );
		if ( !Number.isInteger( year ) || releaseName.match( toRegExp( patterns.REGEX_DATE_MUSIC ) ) ) return;

		// A later release year disambiguates a short concert date, including 00.
		const matches = releaseName.match( new RegExp( `[._-]${patterns.REGEX_DATE}(?=[._-](?:.*-)?${year}-)` ) );
		if ( !matches ) return;

		const [ , first, second, third ] = matches;
		if ( first.length !== 2 || third.length !== 2 ) return;

		const shortYear = String( year ).slice( -2 );
		if ( third === shortYear )
		{
			// Prefer MM-DD-YY when either order is possible.
			const [ month, day ] = first > 12 ? [ second, first ] : [ first, second ];
			setDate( year, Number( month ), Number( day ) );
		}
		else if ( first === shortYear )
		{
			setDate( year, Number( second ), Number( third ) );
		}
	};

	const cleanupMusicAudio = () =>
	{
		// A track such as 3-2-1 can mimic an audio channel layout.
		const channels = releaseName.match( /-\d+-(\d)-(\d)-/ );
		if ( channels && get( 'audio' ) === `${channels[1]}.${channels[2]}` ) set( 'audio', null );
	};

	/**
	 * Parse release year.
	 *
	 * @private
	 */
	const parseYear = () =>
	{
		// Remove any version so regex works better (remove unneeded digits)
		const releaseNameCleaned = cleanup( releaseName, 'version' );

		// Match year
		const matches = Array.from( releaseNameCleaned.matchAll( toRegExp( patterns.REGEX_YEAR ) ) );

		if ( matches.length >= 1 )
		{
			// If we have any matches, take the last possible value (normally the real year).
			// Release name could have more than one 4 digit number
			// The first number would belong to the title.
			let year = matches.length >= 2 ? matches[matches.length - 1][1] : matches[0][1];

			// Sanitize year if it's not only numeric ("199X"/"200X")
			year = isNumeric( year ) ? parseInt( year, 10 ) : sanitize( year );
			set( 'year', year );
		}
		// No Matches? Get year from parsed Date instead.
		else if ( get( 'date' ) )
		{
			set( 'year', get( 'date' ).getFullYear() );
		}
	};

	/**
	 * Parse release device.
	 *
	 * @private
	 */
	const parseDevice = () =>
	{
		if ( isType( 'bookware' ) ) return;

		let device = parseAttribute( patterns.DEVICE );
		if ( !device ) return;

		// Only one device allowed, get last parsed occurence, may be the right one
		device = Array.isArray( device ) ? device[device.length - 1] : device;
		set( 'device', device );
	};

	/**
	 * Parse release flags.
	 *
	 * @private
	 */
	const parseFlags = () =>
	{
		const flags = parseAttribute( patterns.FLAGS, 'flags' );
		if ( flags ) set( 'flags', asArray( flags ) );
	};

	/**
	 * Parse the release group.
	 *
	 * @private
	 */
	const parseGroup = () =>
	{
		const group = releaseName.match( toRegExp( patterns.REGEX_GROUP ) )?.[1];
		set( 'group', isValidGroup( group ) ? group : 'NOGRP' );
	};

	/**
	 * Parse release version (software, games, etc.).
	 *
	 * @private
	 */
	const parseVersion = () =>
	{
		let matches = null;
		if ( isType( 'bookware' ) )
		{
			// Cleanup release name for better matching
			const regexPattern = `/[._-]${bookwareVersion}[._-]/i`;
			matches = get( 'release' ).match( toRegExp( regexPattern ) );
		}
		else if ( !isType( 'ebook' ) && !isType( 'abook' ) && !isType( 'music' ) )
		{
			// Cleanup release name for better matching
			const releaseNameCleaned = cleanup( releaseName, [ 'flags', 'device' ] );
			const regexPattern = `/[._-]${patterns.REGEX_VERSION}[._-]/i`;
			matches = releaseNameCleaned.match( toRegExp( regexPattern ) );
		}

		if ( !matches ) return;

		let version = trimChars( matches[1], '.' );
		// Remove win from version for some app cases
		if ( version.toLowerCase().includes( 'win' ) )
			version = trimChars( version.toLowerCase().replace( 'win', '' ), '.' );

		set( 'version', version );
	};

	/**
	 * Parse release source.
	 *
	 * @private
	 */
	const parseSource = () =>
	{
		let source = null;
		if ( isType( 'bookware' ) )
		{
			const match = releaseName.match( bookwareProvider );
			if ( !match ) return;

			source = trimChars( match[0], '._-' );
			if ( source === source.toUpperCase() ) source = capitalizeWords( source );
		}
		else
		{
			source = parseAttribute( patterns.SOURCE, 'source' );
		}

		if ( source ) set( 'source', source );
	};

	/**
	 * Parse release format/encoding.
	 *
	 * @private
	 */
	const parseFormat = () =>
	{
		if ( isType( 'bookware' ) ) return;

		set( 'format', parseAttribute( patterns.FORMAT, 'format' ) );
	};

	/**
	 * Parse release resolution.
	 *
	 * @private
	 */
	const parseResolution = () =>
	{
		if ( isType( 'bookware' ) || isType( 'ebook' ) || isType( 'abook' ) ) return;

		set( 'resolution', parseAttribute( patterns.RESOLUTION, 'resolution' ) );
	};

	/**
	 * Parse release audio.
	 *
	 * @private
	 */
	const parseAudio = () =>
	{
		if ( isType( 'bookware' ) || isType( 'ebook' ) ) return;

		const audio = parseAttribute( patterns.AUDIO );
		if ( !audio ) return;

		set( 'audio', audio );
	};

	/**
	 * Parse release operating system.
	 *
	 * @private
	 */
	const parseOs = () =>
	{
		if ( isType( 'bookware' ) ) return;

		let os = parseAttribute( patterns.OS );
		if ( !os ) return;

		// Phone names in desktop utilities often describe the supported device.
		if ( Array.isArray( os ) && !isPdaGroup() )
		{
			const desktop = os.filter( isNonMobileOs );
			if ( desktop.length ) os = desktop.length === 1 ? desktop[0] : desktop;
		}
		set( 'os', os );
	};

	/**
	 * Parse release season.
	 *
	 * @private
	 */
	const parseSeason = () =>
	{
		if ( isType( 'bookware' ) || isType( 'ebook' ) ) return;

		const matches = releaseName.match( toRegExp( patterns.REGEX_SEASON ) );
		if ( !matches ) return;

		// key 1 = 1st pattern, key 2 = 2nd pattern
		let season = matches[1] ? matches[1] : null;
		season = !season && matches[2] ? matches[2] : season;
		if ( !season ) return;

		set( 'season', parseInt( season, 10 ) );

		// We need to exclude some nokia devices, would be falsely parsed as season (S40 or S60)
		if (
			( season == '40' || season == '60' )
			&& ( get( 'os' ) === 'Symbian' || releaseName.match( toRegExp( '/[._-]N(7650|66\\d0|36\\d0)[._-]/i' ) ) )
		)
		{
			set( 'season', null );
		}
	};

	/**
	 * Parse release episode.
	 *
	 * @private
	 */
	const parseEpisode = () =>
	{
		// We need to exclude some nokia devices, would be falsely parsed as episode (beginning with N)
		if (
			get( 'os' ) === 'Symbian'
			|| get( 'device' ) === 'Playstation'
			|| releaseName.match( toRegExp( '/[._-]N(7650|66\\d0|36\\d0)[._-]/i' ) )
			|| hasAttribute( [ 'Special Edition', 'Extended' ], 'flags' )
			|| isType( 'bookware' )
		)
			return;

		let regexPattern = `/[._-]${patterns.REGEX_EPISODE}[._-]/i`;
		if (
			(
				isType( 'ebook' )
				|| isType( 'abook' )
				|| isType( 'music' )
			)
			&& !has( 'season' )
		)
		{
			regexPattern = `/[._-]${patterns.REGEX_EPISODE_OTHER}[._-]/i`;
		}

		let matches = releaseName.match( toRegExp( regexPattern ) );

		if ( matches )
		{
			// key 1 = 1st pattern, key 2 = 2nd pattern
			// 0 can be a valid value
			let episode = matches[1] ? matches[1] : null;
			episode = !episode && matches[2] ? matches[2] : episode;

			if ( episode )
			{
				// Sanitize episode if it's not only numeric (eg. more then one episode found "1 - 2")
				// If it's episode 0, keep it as a string. If not, IF statements won't work, won't recognize value as set.
				if ( isNumeric( episode ) && episode !== '0' )
				{
					episode = parseInt( episode, 10 );
				}
				else
				{
					episode = sanitize( episode.replace( /[aAeE_.-]+/, '-' ) );
				}
				set( 'episode', episode );
			}
		}
		else
		{
			regexPattern = toRegExp( `/[._-]${patterns.REGEX_DISC}[._-]/i` );

			matches = releaseName.match( regexPattern );
			if ( !matches ) return;

			set( 'disc', parseInt( matches[1], 10 ) );
		}
	};

	/**
	 * Parses Release country and strips it from title.
	 *
	 * @private
	 * @return {void}
	 */
	const parseCountry = () =>
	{
		if ( get( 'type' ) !== 'TV' ) return;

		const titleWords = get( 'title' ).split( ' ' );
		const lastElement = -1;
		const countries = '/^(US|UK|NZ|AU|CA|BE)$/i';
		const invalidWordsBefore = '/^(the|of|with|and|between|to)$/i';

		if ( !titleWords.at( lastElement - 1 ) ) return;

		if (
			titleWords.at( lastElement ).match( toRegExp( countries ) )
			&& !titleWords.at( lastElement - 1 ).match( toRegExp( invalidWordsBefore ) )
		)
		{
			set( 'title', titleWords.slice( 0, lastElement ).join( ' ' ) );
			set( 'country', titleWords.at( lastElement ) );
		}
	};

	/**
	 * Check the release name for a supported type pattern.
	 *
	 * @public
	 * @return {boolean}
	 */
	const isType = ( type = '' ) =>
	{
		if ( !releaseName ) return false;

		if ( type === 'sports' ) return sports.test( releaseName ) && !hasAttribute( 'Docu', 'flags' );
		else if ( type === 'bookware' )
		{
			if ( hasAttribute( 'Tutorial', 'flags' ) ) return true;

			if ( releaseName.match( /[._(-]bookware[._)-]/i ) ) return true;

			return bookwareProvider.test( releaseName );
		}
		else if ( type === 'music' )
		{
			if ( /^VA-/i.test( releaseName ) ) return true;

			// A hyphenated movie title can look like an artist and track before .YEAR.metadata-GROUP.
			return /^[\w()]+-+[\w().]+-+[\w()-]+$/i.test( releaseName ) && !movieSuffix.test( releaseName );
		}
		else if ( type === 'ebook' )
		{
			return /[._-](ebook(.\d+)?|comics?)-\w+$/i.test( releaseName );
		}
		else if ( type === 'abook' )
		{
			return /[._(-]A(?:UDiO?)?BOOKS?\d*[._)-]/i.test( releaseName );
		}
		return false;
	};

	const isPdaGroup = () => get( 'group' ).toUpperCase().endsWith( 'PDA' );

	const isMobile = () =>
	{
		if ( has( 'device' ) ) return patterns.SECTION_DEVICES[get( 'device' )] === 'APPS-MOBiLE';

		const format = get( 'format' );
		if ( format === 'Java Platform, Micro Edition' ) return true;
		if ( format === 'Java' && isPdaGroup() ) return true;

		return hasAttribute( patterns.OS_MOBILE, 'os' )
			&& !hasAttribute( patterns.formatsVideo, 'format' )
			&& ( !has( 'resolution' ) || has( 'version' ) );
	};

	/**
	 * Parse the release type by section.
	 *
	 * @private
	 * @param {string} section - Original release section.
	 */
	const parseType = ( section ) =>
	{
		// PPC also denotes PowerPC or a video encoded for playback on a Pocket PC.
		if (
			get( 'device' ) === 'Pocket PC'
			&& (
				( !isPdaGroup() && asArray( get( 'os' ) ?? [] ).some( isNonMobileOs ) )
				|| hasAttribute( [ 'DVDRip', 'BDRip', 'DVB', 'HDTV' ], 'source' )
				|| has( 'resolution' )
				|| hasAttribute( patterns.formatsVideo, 'format' )
			)
		) set( 'device', null );

		// Trainer can be part of an episode title or an artist's name.
		if (
			hasAttribute( 'TRAiNER', 'flags' )
			&& (
				hasAttribute( patterns.formatsVideo, 'format' )
				|| hasAttribute( [ 'DVDR', 'Bluray' ], 'format' )
				// Require an explicit season marker here, since 4x4 also occurs in game names.
				|| ( has( 'episode' ) && releaseName.match( toRegExp( patterns.REGEX_SEASON ) )?.[1] )
				|| hasAttribute( patterns.formatsMusic, 'format' )
				|| ( has( 'year' ) && has( 'source' ) && !has( 'device' ) && isType( 'music' ) )
			)
		) removeFlag( 'TRAiNER' );

		let type = guessTypeByParsedAttributes();
		// Screen sizes can resemble episodes, and PDA app names can contain video tags like HDR.
		if (
			( [ '', 'App', 'Game', 'TV' ].includes( type ) || ( type === 'Movie' && isPdaGroup() ) )
			&& isMobile()
		)
		{
			type = 'App';
			set( 'season', null );
			set( 'episode', null );
		}

		set( 'type', type || guessTypeBySection( section ) || 'Movie' );
	};

	/**
	 * Guess the release type by already parsed attributes.
	 *
	 * @private
	 * @return {string} Guessed type.
	 */
	const guessTypeByParsedAttributes = () =>
	{
		if ( get( 'group' ).toLowerCase().includes( 'anime' ) ) return 'Anime';

		let type = '';

		// Match bookware
		if ( isType( 'bookware' ) )
		{
			type = isType( 'ebook' ) ? 'eBook' : 'Bookware';
		}
		// Match sports events
		else if ( isType( 'sports' ) )
		{
			type = 'Sports';

			// NSW is also a team abbreviation in rugby broadcasts.
			const match = /\.vs\./i.test( releaseName );
			if ( match && get( 'device' ) === 'Nintendo Switch' && hasAttribute( patterns.formatsVideo, 'format' ) )
				set( 'device', null );

			// Could be a sports game
			if (
				get( 'device' )
				|| hasAttribute( patterns.flagsGames, 'flags' )
				|| hasAttribute( patterns.sourcesGames, 'source' )
				|| patterns.GROUPS_GAMES.includes( get( 'group' ) )
				|| patterns.GROUPS_APPS.includes( get( 'group' ) )
			)
			{
				type = 'Game';
			}
			else
			{
				// Round and club names can otherwise truncate the match title.
				if ( /\.Final\./i.test( releaseName ) ) removeFlag( 'Final' );
				if ( match && /\.St\./i.test( releaseName ) ) removeFlag( 'Subbed' );
				if ( match && /\.HC\./i.test( releaseName ) ) removeFlag( 'Hardcoded Subtitles' );
				if ( /\.VR\.vs\./i.test( releaseName ) ) removeFlag( 'VR' );
			}
		}
		// Font = Font related flag
		else if ( hasAttribute( [ 'FONT', 'FONTSET' ], 'flags' ) )
		{
			type = 'Font';
		}
		// Abook flag
		else if ( isType( 'abook' ) || ( get( 'source' ) === 'Tape' && /audiobook/i.test( get( 'group' ) ) ) )
		{
			type = 'ABook';
		}
		// Music related sources
		else if (
			isType( 'music' )
			|| hasAttribute( patterns.sourcesMusic, 'source' )
			|| hasAttribute( patterns.flagsMusic, 'flags' )
		)
		{
			// XXX can be the album title before the release year.
			if (
				hasAttribute( 'XXX', 'flags' )
				&& has( 'year' )
				&& !hasAttribute( patterns.formatsVideo, 'format' )
				&& new RegExp( `-XXX-.*${patterns.REGEX_YEAR_SIMPLE}[._)-]`, 'i' ).test( releaseName )
			) removeFlag( 'XXX' );

			if ( hasAttribute( [ 'XXX', 'Imageset' ], 'flags' ) ) return 'XXX';

			type = 'Music';

			// Games = if device was found or game related flags
			if (
				has( 'device' )
				|| hasAttribute( patterns.flagsGames, 'flags' )
				|| hasAttribute( patterns.sourcesGames, 'source' )
				|| patterns.GROUPS_GAMES.includes( get( 'group' ) )
			)
			{
				type = 'Game';
			}
			else if ( patterns.GROUPS_APPS.includes( get( 'group' ) ) )
			{
				type = 'App';
			}
			else if ( has( 'episode' ) && has( 'season' ) )
			{
				// The NxN season pattern also matches pressing sizes such as 2x12.
				const vinyl = hasAttribute( patterns.SOURCES_VINYL, 'source' )
					&& !has( 'resolution' )
					&& ( !has( 'format' ) || hasAttribute( patterns.formatsMusic, 'format' ) )
					&& releaseName.match( toRegExp( patterns.REGEX_SEASON ) )?.[2];
				type = vinyl ? 'Music' : 'TV';
			}
			else if (
				has( 'resolution' )
				|| hasAttribute( patterns.formatsMvid, 'format' )
				|| hasAttribute( patterns.formatsVideo, 'format' )
				|| hasAttribute( patterns.sourcesMvid, 'source' )
			)
			{
				type = 'MusicVideo';
			}
			else if (
				has( 'os' ) || ( has( 'version' ) && !has( 'source' ) ) || hasAttribute( patterns.flagsApps, 'flags' )
			)
			{
				type = 'App';
			}
		}
		// Ebook related flags
		else if ( isType( 'ebook' ) )
		{
			type = 'eBook';
		}
		// Anime related flags
		else if ( hasAttribute( patterns.flagsAnime, 'flags' ) || hasAttribute( 'RAWRip', 'source' ) )
		{
			type = 'Anime';
		}
		// Docu related flags
		/*else if ( hasAttribute( 'Docu', 'flags' ) )
		{
			type = 'Docu'
		}*/
		// XXX related flags
		else if ( hasAttribute( patterns.flagsXxx, 'flags' ) )
		{
			type = 'XXX';
		}
		// Check for MVid formats
		else if ( hasAttribute( patterns.formatsMvid, 'format' ) || hasAttribute( patterns.sourcesMvid, 'source' ) )
		{
			type = 'MusicVideo';
		}
		// Games = if device was found or game related flags
		else if (
			hasAttribute( patterns.flagsGames, 'flags' )
			|| hasAttribute( patterns.sourcesGames, 'source' )
			|| patterns.GROUPS_GAMES.includes( get( 'group' ) )
		)
		{
			type = 'Game';
		}
		else if ( has( 'device' ) )
		{
			type = 'Game';

			if ( has( 'os' ) ) type = 'App';
		}
		// Do We have an episode?
		else if ( has( 'episode' ) || has( 'season' ) || hasAttribute( patterns.sourcesTv, 'source' ) )
		{
			// Default to TV
			type = 'TV';

			// Description with date inside brackets is nearly always music or musicvideo
			if ( releaseName.match( toRegExp( patterns.REGEX_DATE_MUSIC ) ) )
			{
				type = 'MusicVideo';
			}
			// A TV source alone can also indicate a movie.
			else if ( !has( 'episode' ) && !has( 'season' ) && !has( 'date' ) )
			{
				type = 'Movie';
			}
		}
		// Description with date inside brackets is nearly always music or musicvideo
		else if ( releaseName.match( toRegExp( patterns.REGEX_DATE_MUSIC ) ) )
		{
			type = has( 'resolution' ) ? 'MusicVideo' : 'Music';
		}
		// Dated WEB broadcasts can omit the resolution.
		else if (
			has( 'date' )
			&& (
				has( 'resolution' )
				|| (
					get( 'source' ) === 'WEB'
					&& hasAttribute( patterns.formatsVideo, 'format' )
					&& numericDate.test( releaseName )
				)
			)
		)
		{
			type = 'TV';
		}
		// Not TV, so first check for movie related flags
		else if ( hasAttribute( patterns.flagsMovie, 'flags' ) )
		{
			type = 'Movie';
		}
		// Music if music format and no version
		else if ( hasAttribute( patterns.formatsMusic, 'format' ) )
		{
			type = 'Music';

			if ( has( 'version' ) && !has( 'source' ) ) type = 'App';
		}
		// App = if os is set or software (also game) related flags
		else if (
			( ( has( 'os' ) || has( 'version' ) || hasAttribute( patterns.flagsApps, 'flags' ) )
				&& !hasAttribute( patterns.formatsVideo, 'format' ) )
			|| patterns.GROUPS_APPS.includes( get( 'group' ) )
		)
		{
			type = 'App';
		}
		// Last time to check for some movie stuff
		else if (
			hasAttribute( patterns.sourcesMovies, 'source' )
			|| hasAttribute( patterns.formatsVideo, 'format' )
			|| ( has( 'resolution' )
				&& ( has( 'year' ) || has( 'format' ) || get( 'source' ) === 'Bluray' || get( 'source' ) === 'DVD' ) )
		)
		{
			type = 'Movie';
		}

		return type;
	};

	/**
	 * Guess the release type by section.
	 *
	 * @private
	 * @param {string} section - Original release section.
	 * @return {string} Guessed/Parsed release type.
	 */
	const guessTypeBySection = ( section ) =>
	{
		if ( !section ) return '';

		for ( const type in patterns.TYPE )
		{
			// A SPORTS hint must not override a documentary tag.
			if ( type === 'Sports' && hasAttribute( 'Docu', 'flags' ) ) continue;

			for ( const pattern of asArray( patterns.TYPE[type] ) )
			{
				if ( new RegExp( pattern, 'i' ).test( section ) ) return type;
			}
		}

		return '';
	};

	// Derive the PreDB section after all attributes have been cleaned up.
	const parseSection = ( hint ) =>
	{
		const type = get( 'type' );
		const group = get( 'group' );
		const format = patterns.SECTION_FORMATS[get( 'format' )] ?? '';
		const device = patterns.SECTION_DEVICES[get( 'device' )] ?? '';
		const hd = patterns.SECTION_HD.includes( get( 'resolution' ) ) ? '-HD' : '';
		const zeroDay = /0day/i.test( hint );
		let source = get( 'source' );
		if ( patterns.SOURCES_WEB.includes( source ) ) source = 'WEB';
		else if ( patterns.SOURCES_VINYL.includes( source ) ) source = 'ViNYL';
		else if ( [ 'MDVDR', 'Bluray', 'MBluray' ].includes( source ) ) source = source.toUpperCase();
		else source = '';

		// These flags take precedence over the release type.
		if ( !hd && !format && hasAttribute( 'Subpack', 'flags' ) ) return 'SUBPACK';
		if ( hasAttribute( 'Cover', 'flags' ) ) return 'COVERS';
		if ( hasAttribute( 'Trailer', 'flags' ) ) return 'TRAiLER';
		if ( hasAttribute( 'Ringtone', 'flags' ) ) return 'RiNGTONES';

		if ( type === 'ABook' || /audiobook/i.test( hint ) || /audiobook/i.test( group ) ) return 'ABOOK';
		if ( type === 'eBook' ) return hasAttribute( 'XXX', 'flags' ) ? 'XXX' : 'EBOOK';
		if ( type === 'Bookware' ) return zeroDay ? 'BOOKWARE-0DAY' : 'BOOKWARE';
		if ( type === 'Font' ) return 'FONT';
		if ( type === 'Anime' ) return 'ANiME';
		if ( type === 'Sports' ) return 'SPORTS';

		const complete = hasAttribute( 'Complete', 'flags' );
		const keepHint = hint === 'ANiME' || hint === 'DOCU';
		const docu = hasAttribute( 'Docu', 'flags' ) || /doku/i.test( group );
		if ( type === 'TV' && !keepHint )
		{
			if ( docu ) return 'DOCU';
			if ( format === 'DVDR' || ( complete && format === 'BLURAY' ) ) return 'TV-' + format;
			if ( format === 'XViD' ) return 'TV-XViD';

			let result = 'TV';
			if ( source === 'WEB' ) result += '-WEB';
			result += hd;
			if ( format && ![ 'VCD', 'SVCD', 'AVC', 'MP3', 'FLAC' ].includes( format ) ) result += '-' + format;
			if ( result === 'TV-WEB' || result === 'TV-X265' ) return 'TV';
			return result === 'TV-WEB-HD' ? 'TV-HD' : result;
		}

		if ( type === 'Music' )
		{
			const musicFormat = format || 'MP3';
			if ( source && [ 'MP3', 'FLAC' ].includes( musicFormat ) ) return musicFormat + '-' + source;
			return musicFormat;
		}

		const musicDisc = [ 'MBLURAY', 'MDVDR' ];
		if ( type === 'MusicVideo' || musicDisc.includes( format ) || musicDisc.includes( source ) )
		{
			if ( musicDisc.includes( format ) ) return format;
			if ( format === 'BLURAY' || format === 'DVDR' ) return 'M' + format;
			return musicDisc.includes( source ) ? source : 'MViD';
		}

		if ( type === 'XXX' )
		{
			if ( zeroDay ) return 'XXX-0DAY';
			if ( hasAttribute( 'Imageset', 'flags' ) ) return 'XXX-iMAGESET';
			if ( ( complete && format ) || format === 'BLURAY' || format === 'DVDR' ) return 'XXX-COMPLETE';
			return 'XXX' + hd;
		}

		if ( type === 'Game' || type === 'App' )
		{
			if ( device ) return device;
			if ( hint === 'APPS-MOBiLE' || isMobile() ) return 'APPS-MOBiLE';
			if ( type === 'Game' )
			{
				if ( zeroDay ) return 'GAMES-0DAY';
				if ( hasAttribute( [ 'TRAiNER', 'DOX', 'Update' ], 'flags' ) ) return 'GAMES-DOX';
				if ( hint && get( 'version' ) && !releaseName.toLowerCase().includes( hint.toLowerCase() ) )
					return 'GAMES-DOX';
				return 'GAMES';
			}

			if ( hint === 'GAMES-DOX' && hasAttribute( 'KEYGEN', 'flags' ) && patterns.GROUPS_APPS.includes( group ) )
				return 'APPS';
			if ( !zeroDay && hint.includes( 'GAMES' ) ) return hint;
			return zeroDay ? 'APPS-0DAY' : 'APPS';
		}

		if ( type === 'Movie' && !keepHint )
		{
			if ( docu ) return 'DOCU';
			if ( format === 'BLURAY' ) return hd ? ( hint || 'PRE' ) : 'BLURAY';
			if ( [ 'DVDR', 'VCD', 'SVCD', 'XViD' ].includes( format ) ) return hint === 'VCD' ? 'VCD' : format;
			if ( device ) return device;
			if ( format === 'AVC' ) return 'BLURAY-AVC';
			if ( ( complete || !format ) && source === 'BLURAY' && !hd ) return 'BLURAY';
			if ( format && format !== 'MP3' && format !== 'FLAC' ) return format + hd;
			if ( source || format ) return 'MOViES' + hd;
		}

		return hint || 'PRE';
	};

	const parseEpisodeTitle = ( name, type ) =>
	{
		const attributes = type === 'anime'
			? [ 'flags', 'format', 'language', 'resolution', 'source', 'year' ]
			: [ 'audio', 'flags', 'format', 'language', 'resolution', 'source' ];
		const cleaned = cleanup( name, attributes );
		const title = cleaned.match( toRegExp( patterns.REGEX_TITLE_TV_EPISODE ) )?.[1];
		return title && title !== '.' ? title : '';
	};

	/**
	 * Parse release title.
	 *
	 * @private
	 */
	const parseTitle = () =>
	{
		let type = get( 'type' ).toLowerCase();
		let releaseNameCleaned = releaseName.replace( /,/g, '' );

		// Sports documentaries can put the film title after the competition year.
		if ( type === 'movie' && hasAttribute( 'Docu', 'flags' ) && sports.test( releaseName ) )
			type = 'sports';

		// Main title vars
		let [ title, titleExtra ] = '';
		// Some vars for better debugging which regex pattern was used
		let [ regexPattern, _regexUsed, matches ] = '';

		// Music artist + release title (album/single/track name, etc.)
		if ( type === 'music' || type === 'abook' || type === 'musicvideo' )
		{
			// Setup regex pattern
			regexPattern = patterns.REGEX_TITLE_MUSIC;
			// regexUsed = 'REGEX_TITLE_MUSIC'

			if ( type === 'abook' )
			{
				regexPattern = patterns.REGEX_TITLE_ABOOK;
				// regexUsed = 'REGEX_TITLE_ABOOK'
			}
			else if ( type === 'musicvideo' )
			{
				regexPattern = patterns.REGEX_TITLE_MVID;
				// regexUsed = 'REGEX_TITLE_MVID'
			}

			// Search and replace pattern in regex pattern for better matching
			regexPattern = cleanupPattern( releaseName, regexPattern, [
				'audio',
				'flags',
				'format',
				'group',
				'language',
				'source',
			] );

			// Descriptive dates in parentheses stay in the title.
			if ( !releaseNameCleaned.match( toRegExp( patterns.REGEX_DATE_MUSIC ) ) )
			{
				if ( type === 'music' && has( 'date' ) )
				{
					// Keep the artist separator and the venue after a concert date.
					releaseNameCleaned = releaseNameCleaned.replace(
						new RegExp( `[._-]${patterns.REGEX_DATE}[._-]` ),
						( match ) => match[0] === '-' && match.endsWith( '_' ) ? '_-_' : match[0],
					);
				}
				regexPattern = cleanupPattern( releaseName, regexPattern, [
					'regex_date',
					'regex_date_monthname',
					'year',
				] );
			}

			// Match title
			matches = releaseNameCleaned.match( toRegExp( regexPattern ) );

			if ( matches && type === 'music' )
			{
				title = matches[1].replace( /-+$/, '' );
				const parts = title.match( patterns.REGEX_MUSIC_ARTIST );
				if ( parts )
				{
					title = parts[1];
					titleExtra = parts[2].replace( patterns.REGEX_MUSIC_CATALOGUE, '' );
				}
			}
			else if ( type === 'abook' && matches?.[2] )
			{
				title = matches[1];
				titleExtra = matches[3] ?? null;
			}
			else if ( matches )
			{
				title = matches[1];

				// Split the title in the respective parts
				const titleArray = title.split( '-' );

				if ( titleArray )
				{
					// First value is the artist = title
					// We need the . for proper matching cleanup episode.
					title = cleanup( `.${titleArray[0]}`, 'episode' );

					// Unset first item before the loop
					titleArray.splice( 0, 1 );

					// Separator
					const separator = type === 'abook' ? ' - ' : '-';

					// Loop remaining parts and set title extra
					titleArray.forEach( ( titlePart, index ) =>
					{
						// We need the . for proper matching cleanup episode.
						titlePart = cleanup( `.${titlePart}.`, 'episode' );
						titlePart = titlePart.replace( /^\.|\.$/gm, '' );

						if ( titlePart )
						{
							// First index is ok
							if (
								index === 0
								// Other indexes...
								|| ( index > 0
									// ...only with certain chars
									&& ( titlePart.includes( '_' ) || titlePart.includes( ')' )
										|| isNumeric( titlePart ) ) )
							)
							{
								titleExtra = titleExtra ? `${titleExtra}${separator}${titlePart}` : titlePart;
							}
						}
					} );
				}
			}

			// Jump to default if no title found
			if ( !title ) type = 'default';
		}

		// Software (Game + Apps)
		if ( type === 'game' || type === 'app' )
		{
			// Setup regex pattern
			regexPattern = patterns.REGEX_TITLE_APP;
			// regexUsed = 'REGEX_TITLE_APP'

			// Search and replace pattern in regex pattern for better matching
			// regexPattern = cleanupPattern( releaseName, regexPattern, [ 'device', 'flags', 'format', 'group', 'language', 'os', 'version' ] )
			regexPattern = cleanupPattern( releaseName, regexPattern, [ 'device', 'resolution', 'os' ] );

			if ( type === 'game' )
				regexPattern = cleanupPattern( releaseName, regexPattern, [ 'disc', 'flags', 'language', 'source' ] );

			// Match title
			matches = releaseNameCleaned.match( toRegExp( regexPattern ) );

			if ( matches ) title = matches[1];

			// Jump to default if no title found
			if ( !title ) type = 'default';
		}

		// TV series or Sports
		if ( type === 'tv' || type === 'sports' || type === 'docu' )
		{
			// Setup regex pattern
			regexPattern = toRegExp( patterns.REGEX_TITLE_TV );
			// regexUsed = 'REGEX_TITLE_TV'

			// Remove groups like T0nK4 before cleanup replaces the group separator.
			const episodeTitle = type === 'sports' && get( 'group' ) !== 'NOGRP'
				? releaseNameCleaned.replace( toRegExp( patterns.REGEX_GROUP ), '' )
				: releaseNameCleaned;
			const releaseNameNoYear = cleanup( episodeTitle, [ 'disc', 'format', 'year' ] );

			// Match title
			matches = releaseNameNoYear.match( regexPattern );

			// Check for matches with regex title tv
			if ( matches )
			{
				title = matches[1];

				titleExtra = parseEpisodeTitle( releaseNameCleaned, type );

				// A second episode number (e.g. E02) can be mistaken for the title.
				if ( titleExtra && titleExtra.length <= 3 && has( 'episode' ) )
				{
					const number = titleExtra.replace( /[a-z]+/gi, '' );
					if ( isNumeric( number ) && String( get( 'episode' ) ).includes( Number( number ) ) )
						titleExtra = '';
				}
			}
			// Try to match Sports match
			else
			{
				// Setup regex pattern
				regexPattern = patterns.REGEX_TITLE_TV_DATE;
				if ( type === 'sports' && has( 'year' ) && !has( 'date' ) )
					regexPattern = regexPattern.replace( '%year%', patterns.REGEX_SPORTS_SEASON );

				// Search and replace pattern in regex pattern for better matching
				regexPattern = cleanupPattern( releaseName, regexPattern, [
					'flags',
					'format',
					'language',
					'resolution',
					'source',
					'regex_date',
					'year',
				] );

				// Match Dated/Sports match title
				matches = releaseNameCleaned.match( toRegExp( regexPattern ) );

				if ( matches )
				{
					// 1st match = event (nfl, mlb, etc.)
					title = matches[1];
					// 2nd match = specific event name (eg. team1 vs team2)
					titleExtra = matches?.[2] ?? '';
				}
			}

			// Jump to default if no title found
			if ( !title ) type = 'default';
		}

		// ANime
		if ( type === 'anime' )
		{
			// Setup regex pattern
			regexPattern = patterns.REGEX_TITLE_TV;
			// regexUsed = 'REGEX_TITLE_TV'

			// Match title
			matches = releaseNameCleaned.match( toRegExp( regexPattern ) );

			// Check for matches with regex title tv
			if ( matches )
			{
				title = matches[1];

				titleExtra = parseEpisodeTitle( releaseNameCleaned, type );
			}

			// Jump to default if no title found
			if ( !title ) type = 'default';
		}

		// XXX
		if ( type === 'xxx' )
		{
			if ( has( 'episode' ) )
			{
				// Setup regex pattern
				regexPattern = toRegExp( patterns.REGEX_TITLE_TV );
				// regexUsed = 'REGEX_TITLE_TV'

				// Match title
				matches = releaseNameCleaned.match( regexPattern );

				// Check for matches with regex title tv
				if ( matches )
				{
					title = matches[1];

					titleExtra = parseEpisodeTitle( releaseNameCleaned, type );
				}
			}

			// Default pattern
			if ( !title )
			{
				// Setup regex pattern
				regexPattern = has( 'date' ) ? patterns.REGEX_TITLE_XXX_DATE : patterns.REGEX_TITLE_XXX;
				// regexUsed = has( 'date' ) ? 'REGEX_TITLE_XXX_DATE' : 'REGEX_TITLE_XXX'

				// Search and replace pattern in regex pattern for better matching
				regexPattern = cleanupPattern( releaseName, regexPattern, [
					'flags',
					'year',
					'language',
					'source',
					'regex_date',
					'regex_date_monthname',
				] );

				// Match title
				matches = releaseNameCleaned.match( toRegExp( regexPattern ) );

				if ( matches )
				{
					// 1st Match = Publisher, Website, etc.
					title = matches[1];
					// 2nd Match = Specific release name (movie/episode/model name, etc.)
					titleExtra = matches?.[6] ?? '';
				}
			}

			// Jump to default if no title found
			if ( !title ) type = 'default';
		}

		// Ebook
		if ( type === 'ebook' )
		{
			// Setup regex pattern
			regexPattern = patterns.REGEX_TITLE_EBOOK;
			// regexUsed = 'REGEX_TITLE_EBOOK'

			// Cleanup release name for better matching
			releaseNameCleaned = cleanup( releaseNameCleaned, 'episode' );

			// Search and replace pattern in regex pattern for better matching
			regexPattern = cleanupPattern( releaseName, regexPattern, [
				'flags',
				'format',
				'language',
				'regex_date',
				'regex_date_monthname',
				'year',
			] );

			// Match title
			matches = releaseNameCleaned.match( toRegExp( regexPattern ) );

			if ( matches )
			{
				// Full match
				title = matches[1];

				// Split the title in the respective parts
				const titleArray = title.split( '-' );

				if ( titleArray )
				{
					// First value is the artist = title
					title = titleArray[0];
					// Unset this before the loop
					titleArray.splice( 0, 1 );
					// Loop remaining parts and set title extra
					titleArray.forEach( ( titlePart ) =>
					{
						if ( titlePart ) titleExtra = titleExtra ? `${titleExtra} - ${titlePart}` : titlePart;
					} );
				}
			}

			// Jump to default if no title found
			if ( !title ) type = 'default';
		}

		// Font
		if ( type === 'font' )
		{
			// Setup regex pattern
			regexPattern = patterns.REGEX_TITLE_FONT;
			// regexUsed = 'REGEX_TITLE_FONT'

			// Cleanup release name for better matching
			releaseNameCleaned = cleanup( releaseNameCleaned, [ 'version', 'os', 'format' ] );

			// Match title
			matches = releaseNameCleaned.match( toRegExp( regexPattern ) );

			if ( matches ) title = matches[1];

			// Jump to default if no title found
			if ( !title ) type = 'default';
		}

		// Bookware
		if ( type === 'bookware' )
		{
			// Only a known provider allows the group to end a title without a Bookware tag.
			regexPattern = patterns.REGEX_TITLE_BOOKWARE;
			if ( bookwareProvider.test( releaseName ) )
			{
				const provider = get( 'source' ).replace( /[.*+?^{}$()|[\]\\]/g, '\\$&' );
				regexPattern = regexPattern.replace( '%source%', provider );
				regexPattern = cleanupPattern( releaseNameCleaned, regexPattern, [ 'flags', 'group' ] );
			}
			// regexUsed = 'REGEX_TITLE_BOOKWARE'

			// Match only the tag in the suffix, even if the course name contains the same language.
			if ( has( 'language' ) )
			{
				const languages = {};
				const pattern = cleanupPattern( releaseNameCleaned, patterns.REGEX_LANGUAGE_BOOKWARE, [ 'flags', 'group' ] );
				for ( const [ code, name ] of Object.entries( get( 'language' ) ) )
				{
					const names = asArray( patterns.LANGUAGES[code] ).join( '|' );
					const regex = toRegExp( pattern.replace( '%language_pattern%', names ) );
					const match = releaseNameCleaned.match( regex );
					if ( !match ) continue;

					// A repeated word with identical casing can be the subject of the course.
					const words = releaseNameCleaned.slice( 0, match.index ).split( /[._-]/ );
					if ( words.includes( match[0].slice( 1 ) ) ) continue;

					languages[code] = name;
					// Keep the boundary so the preceding word cannot join the trailing flags.
					releaseNameCleaned = releaseNameCleaned.replace( regex, '.' );
				}
				set( 'language', Object.keys( languages ).length ? languages : null );
			}
			releaseNameCleaned = cleanup( releaseNameCleaned, 'version' );

			// Match title
			matches = releaseNameCleaned.match( toRegExp( regexPattern ) );

			if ( matches ) title = matches[1];

			// Jump to default if no title found
			if ( !title ) type = 'default';
		}

		// Movie
		if ( type === 'default' || !title )
		{
			// Setup regex pattern
			regexPattern = patterns.REGEX_TITLE_TV_DATE;
			// regexUsed = 'REGEX_TITLE_TV_DATE'

			// Search and replace pattern in regex pattern for better matching
			regexPattern = cleanupPattern( releaseName, regexPattern, [
				'flags',
				'format',
				'language',
				'resolution',
				'source',
			] );

			// Cleanup release name for better matching
			if ( type === 'xxx' )
				releaseNameCleaned = cleanup( releaseNameCleaned, [ 'episode', 'monthname', 'daymonth' ] );

			// Try first date format
			// NFL.2021.01.01.Team1.vs.Team2.1080p...
			regexPattern = regexPattern.replace( '%dateformat%', '(?:\\d+[._-]){3}' );

			// Match Dated/Sports match title
			matches = releaseNameCleaned.match( toRegExp( regexPattern ) );

			if ( matches?.[2] )
			{
				// 1st match = event (nfl, mlb, etc.)
				title = matches[1];
				// 2nd match = specific event name (eg. team1 vs team2)
				titleExtra = matches[2];
			}
			else
			{
				// Setup regex pattern
				regexPattern = patterns.REGEX_TITLE_MOVIE;
				// regexUsed = 'REGEX_TITLE_MOVIE'

				// Search and replace pattern in regex pattern for better matching
				regexPattern = cleanupPattern( releaseName, regexPattern, [
					'audio',
					'disc',
					'flags',
					'format',
					'language',
					'resolution',
					'source',
					'year',
				] );

				// Match title
				matches = releaseNameCleaned.match( toRegExp( regexPattern ) );

				if ( matches )
				{
					title = matches[1];

					// Try to get extra title after year (some cases)
					// regexPattern = cleanupPattern( releaseNameCleaned, patterns.REGEX_TITLE_MOVIE_EXTRA, [ 'audio', 'flags', 'format', 'language', 'resolution', 'source', 'year' ] )
					/*regexPattern = cleanupPattern( releaseNameCleaned, patterns.REGEX_TITLE_MOVIE_EXTRA, [ 'year' ] )
					regexUsed += ' + REGEX_TITLE_MOVIE_EXTRA'

					// Remove the unneeded stuff from release name
					releaseNameCleaned = cleanup( releaseNameCleaned, [ 'audio', 'flags', 'format', 'language', 'resolution', 'source' ] )

					console.log( regexPattern )
					console.log( releaseNameCleaned )

					// Match episode title
					matches = releaseNameCleaned.match( toRegExp( regexPattern ) )

					titleExtra = matches && matches[1] !== '.' ? matches[1] : ''*/
				}
				// No matches? Try simplest regex pattern.
				else
				{
					// Some very old (or very wrong named) releases dont have a group at the end.
					// But I still wanna match them, so we check for the '-'.
					regexPattern = patterns.REGEX_TITLE;
					// regexUsed = 'REGEX_TITLE'

					// This should be default, because we found the '-'.
					if ( releaseNameCleaned.includes( '-' ) ) regexPattern += '-';

					// Match title
					matches = releaseNameCleaned.match( toRegExp( `/^${regexPattern}/i` ) );

					// If nothing matches here, this release must be da real shit!
					title = matches ? matches[1] : '';
				}
			}
		}

		// Sanitize title
		title = sanitize( title );
		title = title === 'VA' ? 'Various' : title;

		// Sanitize and set title
		set( 'title', title );
		// Sanitize and set title extra
		if ( titleExtra ) set( 'titleExtra', sanitize( titleExtra ) || null );
	};

	/**
	 * Parse simple attribute.
	 *
	 * @private
	 * @param {array} attribute - Attribute to parse.
	 * @param {string} type
	 * @return {string|array|null} Found attribute value (string or array) or null if couldn't parse attribute.
	 */
	const parseAttribute = ( attribute, type = '' ) =>
	{
		const attributeKeys = [];

		let releaseNameCleaned = releaseName;

		// Normalize mixed separators only for the current matching pass.
		if ( type === 'source' ) releaseNameCleaned = releaseNameCleaned.replace( /-PROMO[._]/gi, '-PROMO-' );

		if ( type === 'flags' )
		{
			releaseNameCleaned = releaseNameCleaned
				.replace( /[._]((?:SPECIAL|DELUXE)[._-]EDITION)-/gi, '-$1-' )
				.replace( /-((?:SPECIAL|DELUXE)[._-]EDITION)[._]/gi, '-$1-' );
		}

		const lowerName = releaseNameCleaned.toLowerCase();
		const hasParenthesis = releaseNameCleaned.includes( '(' );
		for ( const attrKey in attribute )
		{
			for ( let pattern of asArray( attribute[attrKey] ) )
			{
				// Skip literal tags that cannot occur in this release.
				if ( /^[a-z0-9]+$/i.test( pattern ) && !lowerName.includes( pattern.toLowerCase() ) ) continue;

				const flags = caseSensitive.includes( attrKey ) || caseSensitive.includes( pattern ) ? '' : 'i';

				// V1 historically leaves its placeholders unresolved.
				if ( type === 'flags' && attrKey !== 'V1' && pattern.includes( '%' ) )
				{
					// Only skip patterns known to require the literal flag name.
					if ( flagsWithLiteralName.includes( attrKey ) && !lowerName.includes( attrKey.toLowerCase() ) ) continue;

					recheckFlags = true;
					pattern = cleanupPattern( releaseNameCleaned, pattern, [
						'flags',
						'format',
						'source',
						'language',
						'resolution',
					] );
				}

				const suffix = '(?:-[\\w.]+){1,2}$';
				let matches;
				if ( pattern.endsWith( '$' ) )
				{
					matches = new RegExp( `[._-]${pattern.slice( 0, -1 )}${suffix}`, flags ).test( releaseNameCleaned );
				}
				else
				{
					// Match equal separators on both sides or the group suffix.
					matches = new RegExp( `([._-])${pattern}(?:\\1|${suffix})`, flags ).test( releaseNameCleaned );
					if ( !matches && hasParenthesis )
						matches = new RegExp( `\\(${pattern}\\)`, flags ).test( releaseNameCleaned );
					if ( !matches && type === 'format' )
						matches = new RegExp( `[._]${pattern}$`, flags ).test( releaseNameCleaned );
				}

				if ( !matches ) continue;
				if ( type === 'format' || type === 'resolution' ) return attrKey;
				if ( type === 'source' )
				{
					// Vinyl can occur in an episode title before the actual video source.
					if (
						patterns.SOURCES_VINYL.includes( attrKey )
						&& has( 'season' ) && has( 'episode' )
						&& hasAttribute( patterns.formatsVideo, 'format' )
					) continue;

					// Stan can be a player's first name. Keep it only if no later source matches.
					if ( attrKey !== 'Stan' || !/\.vs\./i.test( releaseName ) || !isType( 'sports' ) )
						return attrKey;
				}

				attributeKeys.push( attrKey );
				break;
			}
		}

		if ( attributeKeys.length === 0 ) return null;
		return attributeKeys.length === 1 ? attributeKeys[0] : attributeKeys;
	};

	/**
	 * Check whether any supplied value matches the attribute, ignoring case.
	 * @param {string|number|(string|number)[]} values
	 * @param {string} attributeName
	 * @return {boolean}
	 */
	const hasAttribute = ( values, attributeName ) =>
	{
		const attribute = get( attributeName );
		if ( attribute == null || attribute instanceof Date ) return false;

		const entries = attributeName === 'language' ? Object.values( attribute ) : asArray( attribute );
		for ( const value of asArray( values ) )
		{
			if ( typeof value !== 'string' && typeof value !== 'number' ) continue;
			const search = String( value ).toLowerCase();
			if ( entries.some( ( entry ) => String( entry ).toLowerCase() === search ) ) return true;
		}
		return false;
	};

	// Dynamic Bookware sources may have no corresponding pattern.
	const getAttributePatterns = ( name, values ) =>
	{
		const lookup = patterns[name.toUpperCase()];
		return asArray( values )
			.filter( ( key ) => Object.hasOwn( lookup, key ) )
			.map( ( key ) => lookup[key] );
	};

	/**
	 * Cleanup release name from given attribute.
	 *
	 * Mostly needed for better title matching in some cases.
	 *
	 * @private
	 * @param {string} releaseName - Original release name.
	 * @param {array|string} informations - Informations to clean up (string or array).
	 * @return {string} Cleaned up release name.
	 */
	const cleanup = ( releaseName, informations ) =>
	{
		// Just return if no information name was passed.
		if ( !informations || !releaseName ) return releaseName;

		asArray( informations ).forEach( ( information ) =>
		{
			// Get information value
			let informationValue = get( information );

			// Get date as value if looking for "daymonth" or "month" (ebooks)
			if ( information.includes( 'month' ) || information.includes( 'date' ) ) informationValue = get( 'date' );

			// Only do something if it's not empty
			if ( informationValue )
			{
				let attributes = [];

				// Get proper attr value
				switch ( information )
				{
					case 'audio':
					case 'device':
					case 'format':
					case 'os':
					case 'resolution':
					case 'source':
						attributes = getAttributePatterns( information, informationValue );
						break;

					case 'daymonth':
						// Clean up day and month number from rls
						attributes = [
							`${informationValue.getDate()}(th|rd|nd|st)?`, // need with leading zeros
							`${informationValue.getDate()}(th|rd|nd|st)?`,
							informationValue.getMonth(), // need with leading zeros
						];
						break;

					case 'disc':
						if ( has( 'disc' ) ) attributes.push( patterns.REGEX_DISC );

						break;

					case 'episode':
						if ( isType( 'ebook' ) || isType( 'abook' ) )
						{
							attributes.push( patterns.REGEX_EPISODE_OTHER );
						}
						else
						{
							attributes.push( patterns.REGEX_EPISODE );
						}
						break;

					case 'flags':
						// Flags are always saved as array, so loop them.
						informationValue.forEach( ( flag ) =>
						{
							// Skip some flags, needed for proper software/game title regex.
							if ( flag !== 'UPDATE' && flag !== '3D' ) attributes.push( patterns.FLAGS[flag] );
						} );
						break;

					case 'language':
						// Get first parsed language code
						for ( const languageCode in informationValue )
						{
							attributes.push( patterns.LANGUAGES[languageCode] );
						}
						break;

					case 'monthname':
					{
						// Replace all ( with (?: for non capturing
						let monthname = patterns.REGEX_DATE_MONTHNAME.replace( '/\\((?!\\?)/i', '(?:' );
						// Get monthname pattern
						monthname = monthname.replace( '%monthname%', patterns.MONTHS[informationValue.getMonth()] );
						attributes.push( monthname );
						break;
					}

					case 'version':
						if ( isType( 'bookware' ) )
						{
							attributes.push( bookwareVersion );
						}
						else
						{
							attributes.push( patterns.REGEX_VERSION );
						}
						break;

					case 'year':
						// We need the simpler year regex for cleanup
						attributes.push( patterns.REGEX_YEAR_SIMPLE );
						break;
				}

				for ( let value of attributes.flat() )
				{
					value = String( value );
					// Exception for OS
					if ( information === 'os' ) value = `(?:for[._-])?${value}`;

					// A repeated device tag can otherwise become part of the version.
					const flags = information === 'device' ? 'gi' : 'i';
					let regexPattern = `/[._(-]${value}[._)-]/${flags}`;

					// Only a trailing $ marks a group suffix. Keep anchors inside lookaheads.
					if ( value.endsWith( '$' ) )
					{
						value = value.slice( 0, -1 );
						regexPattern = `/[._-]${value}-(?:[\\w.-]+){1,2}$/i`;
					}

					// We need to replace all findings with double dots for proper matching later on.
					releaseName = releaseName.replace( toRegExp( regexPattern ), '..' );

					// Replace format at the end if no group name
					if ( information === 'format' )
						releaseName = releaseName.replace( toRegExp( `/[._]${value}$/i` ), '..' );
				}
			}
		} );

		return releaseName;
	};

	/**
	 * Replace %attribute% in regex pattern with attribute pattern.
	 *
	 * @private
	 * @param {string} releaseName - Original release name.
	 * @param {string} regexPattern - The pattern to check.
	 * @param {string[]} informations - Attribute placeholders to replace.
	 * @return {string} Cleaned regex pattern.
	 */
	const cleanupPattern = ( releaseName, regexPattern, informations ) =>
	{
		// Just return if no information name was passed.
		if ( !informations || !releaseName || !regexPattern ) return regexPattern;

		informations.forEach( ( information ) =>
		{
			let informationValue = get( information );

			// Get date as value if looking for "daymonth" or "month" (ebooks, imgset, sports)
			if ( information.includes( 'month' ) || information.includes( 'date' ) )
				informationValue = get( 'date' );

			if ( !informationValue ) return;
			let attributes = [];

			switch ( information )
			{
				case 'audio':
				case 'device':
				case 'format':
				case 'os':
				case 'resolution':
				case 'source':
					attributes = getAttributePatterns( information, informationValue );
					break;

				case 'disc':
					attributes.push( patterns.REGEX_DISC );
					break;

				case 'flags':
					informationValue.forEach( ( flag ) =>
					{
						if ( flag === '3D' ) return;

						// Keep edition names in game titles without removing them from the parsed flags.
						if ( get( 'type' ) === 'Game' && [
							'Portable', 'Remastered', 'Complete', 'Deluxe Edition', 'Special Edition', 'Limited',
						].includes( flag ) ) return;

						attributes.push( patterns.FLAGS[flag] );
					} );
					break;

				case 'group':
					// Match punctuation in a group name literally.
					attributes.push( informationValue.replace( /[.()[\]]/g, '\\$&' ) );
					break;

				case 'language':
					// Use the first detected language to delimit the title.
					attributes.push( patterns.LANGUAGES[Object.keys( informationValue )[0]] );
					break;

				case 'regex_date':
					// Replace all ( with (?: for non capturing
					attributes.push( patterns.REGEX_DATE.replaceAll( '(\\', '(?:\\' ) );
					break;

				case 'regex_date_monthname':
				{
					// Replace all ( with (?: for non capturing
					let regexDateMonthname = patterns.REGEX_DATE_MONTHNAME.replace( /\((?!\?)/i, '(?:' );
					// Get monthname pattern
					regexDateMonthname = regexDateMonthname.replace(
						'%monthname%',
						patterns.MONTHS[informationValue.getMonth() + 1],
					);
					attributes.push( regexDateMonthname );

					break;
				}

				case 'year':
					attributes.push( informationValue );
					break;
			}

			if ( !attributes.length ) return;

			const values = attributes.flat().map( ( attribute ) =>
			{
				let value = String( attribute );
				if ( information === 'os' ) value = `(?:for[._-])?${value}`;
				// Leave the separator before the group for the enclosing title pattern.
				if ( value.endsWith( '$' ) ) value = `${value.slice( 0, -1 )}(?=-(?:[\\w.]+-)?[\\w.]+$)`;
				return value;
			} );

			regexPattern = regexPattern.replaceAll( `%${information}%`, values.join( '|' ) );
		} );

		return regexPattern;
	};

	/**
	 * Remove or fix attributes that were falsely parsed.
	 *
	 * @private
	 */
	const cleanupAttributes = () =>
	{
		const type = get( 'type' ).toLowerCase();

		if ( type === 'movie' || type === 'tv' )
		{
			// Cleanup when source = format
			if ( has( 'source' ) && has( 'format' ) && has( 'resolution' ) && get( 'source' ) === get( 'format' ) )
			{
				set( 'format', null );
			}
		}

		if ( type === 'movie' )
		{
			// Remove version if it's a movie (falsely parsed from release name)
			if ( has( 'version' ) )
			{
				set( 'version', null );
			}
		}
		else if ( type === 'app' )
		{
			// Remove audio if it's an App (falsely parsed from release name)
			if ( has( 'audio' ) )
			{
				set( 'audio', null );
			}

			// Remove source if it's inside title
			if ( has( 'source' ) && get( 'title' ).includes( get( 'source' ) ) )
			{
				set( 'source', null );
			}
		}
		else if ( type === 'game' )
		{
			removeFlag( 'Anime' );
		}
		else if ( type === 'ebook' && get( 'format' ) === 'Hybrid' )
		{
			removeFlag( 'Hybrid' );
		}
		// Remove episode and season from music release, falsely parsed
		else if ( type === 'music' )
		{
			set( 'episode', null );
			set( 'season', null );
		}
		// Bookware
		else if ( type === 'bookware' )
		{
			set( 'flags', null );
		}

		if ( type === 'movie' || type === 'xxx' || type === 'tv' )
		{
			// A bare DVD source denotes a disc. Keep Blu-ray available for the section.
			if ( get( 'source' ) === 'DVD' && !get( 'resolution' ) && !get( 'format' ) )
			{
				set( 'format', 'DVDR' );
				set( 'source', null );
			}
		}

		if ( type !== 'app' && type !== 'game' ) removeFlag( 'TRAiNER' );

		// Keep DC available to earlier passes until the title has been parsed.
		if ( get( 'device' ) === 'Sega Dreamcast' ) removeFlag( 'Directors Cut' );
	};

	const removeFlag = ( flag ) =>
	{
		const flags = get( 'flags' );
		if ( flags?.includes( flag ) )
			set(
				'flags',
				flags.filter( ( value ) => value !== flag ),
			);
	};

	/**
	 * Sanitize given text.
	 *
	 * @private
	 * @param {string} text - Text to sanitize.
	 * @return {string} Sanitized text.
	 */
	const sanitize = ( text ) =>
	{
		if ( !text ) return text;

		// Trim '-' at the end of the string
		text = trimChars( text, '-' );
		// Replace every separator char with whitespaces
		text = text.replace( /[_.]+/gi, ' ' );
		// Put extra whitespace between '-', looks better
		// text = text.replace( '-', ' - ' )
		// Trim and simplify multiple whitespaces
		text = text.trim();
		text = text.replace( /\s{2,}/gi, ' ' );

		// Preserve abbreviations with numbers, such as FORMULA 1.
		if ( text.includes( ' ' ) && /^[A-Z -]+$/.test( text ) ) text = capitalizeWords( text );

		const type = get( 'type' )?.toLowerCase() ?? '';
		// Words which should end with a point
		const specialWordsAfter = [ 'feat', 'ft', 'incl', '(incl', 'inkl', 'nr', 'st', 'pt', 'vol' ];
		if ( type !== 'app' ) specialWordsAfter.push( 'vs' );

		// Punctuate whole words so "vs" never splits a name such as Volkanovski.
		text = text.split( ' ' ).map( ( word ) =>
			specialWordsAfter.includes( word.toLowerCase() ) ? word + '.' : word
		).join( ' ' );

		if ( type === 'xxx' ) text = text.replace( / (com|net|pl)(?= |$)/gi, '.$1' );
		return text;
	};

	const getAll = () => parser.data;

	const get = ( name = 'all' ) =>
	{
		if ( name === 'all' ) return getAll();
		return Object.hasOwn( emptyData, name ) ? parser.data[name] : null;
	};

	const has = ( name = '' ) => name !== 'all' && get( name ) != null;

	const set = ( name, value ) =>
	{
		if ( Object.hasOwn( emptyData, name ) )
			parser.data[name] = Array.isArray( value ) && value.length === 0 ? null : value;
	};

	const parse = ( name, section = '' ) =>
	{
		if ( !name ) return parser;

		releaseName = name;
		recheckFlags = false;
		parser.data = { ...emptyData, release: name };

		// Order matters. Later passes use metadata found by earlier ones.
		parseGroup();
		parseFlags(); // Misc rls name flags
		parseOs(); // For Software/Game rls: Operating System
		parseDevice(); // For Software/Game rls: Device (like console)
		parseVersion(); // For Software/Game rls: Version
		parseSeason(); // For TV rls: Season
		parseEpisode(); // For TV/Audiobook/Ebook (issue) rls: Episode
		parseDate();
		parseYear();
		parseFormat(); // Rls format/encoding
		parseSource();
		parseResolution(); // For Video rls: Resolution (720, 1080p...)
		parseAudio(); // For Video rls: Audio format
		parseLanguage(); // Object with language code as key and name as value (in english)

		// Only flags with metadata placeholders can change on the second pass.
		if ( recheckFlags )
		{
			const before = get( 'flags' ) ?? [];
			parseFlags();
			const after = get( 'flags' ) ?? [];
			if ( before.length !== after.length || after.some( ( flag, i ) => flag !== before[i] ) ) parseLanguage();
		}

		// Normalize legacy hints before using them as type or section fallbacks.
		if ( /^0DAY$/i.test( section ) ) section = 'APPS-0DAY';
		else if ( /^TV-WEB-SD-X264$/i.test( section ) ) section = 'TV-WEB-X264';
		parseType( section );
		if ( get( 'type' ) === 'Music' )
		{
			parseMusicDate();
			cleanupMusicAudio();
		}

		parseTitle(); // Title and extra title
		parseCountry(); // Parse country
		cleanupAttributes();
		set( 'section', parseSection( section ?? '' ) );

		return parser;
	};

	const parser = {
		data: releaseName ? null : { ...emptyData },
		parse,
		get,
		getAll,
		has,
		hasAttribute,
		isType,
		hasValidGroup: () => isValidGroup( get( 'group' ) ),
		isValidGroup,
		toString,
	};
	return parse( releaseName, section );
};

// Pattern strings store the expression and flags together, e.g. /title/i.
const toRegExp = ( pattern ) =>
{
	const end = pattern.lastIndexOf( '/' );
	return new RegExp( pattern.slice( 1, end ), pattern.slice( end + 1 ) );
};

const trimChars = ( text, char ) => text.replace( new RegExp( `^[${char}]+|[${char}]+$`, 'g' ), '' );
const isNumeric = ( text ) => /^\d+$/.test( text );
const capitalizeWords = ( text ) => text.toLowerCase().replace( /(?<=^|[ ._-])[a-z]/g, ( char ) => char.toUpperCase() );
const capitalizeWord = ( text ) => `${text.charAt( 0 ).toUpperCase()}${text.slice( 1 )}`;

ReleaseParser.isValidGroup = isValidGroup;

export default ReleaseParser;
