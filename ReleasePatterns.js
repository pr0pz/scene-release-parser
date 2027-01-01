/**
 * ReleasePatterns - All needed patterns for properly parsing releases.
 *
 * @author Wellington Estevo
 * @version 1.12.0
 */

// Reusable vars
const regexYear = '(19\\d[\\dx]|20\\d[\\dx])';
const regexDate = '(\\d{2}|\\d{4})[._-](\\d{2})[._-](\\d{2}|\\d{4})';
const regexDateMonthname =
	'(\\d{1,2})?(?:th|rd|st|nd)?[._-]?(%monthname%)[._-]?(\\d{1,2})?(?:th|rd|st|nd)?[._-]?(\\d{4})[._-]?(?:day[._-]?)?(\\d{1,2})?';
const regexSportsSeason = '\\d{4}(?:-(?:\\d{4}|\\d{2}))?';
const regexTitle = '([\\w&.()-]+?)'; // last ? = JS fix for ungreedy
// Relay distances such as 4x100m and 4x5km belong to the title.
const regexEpisodeTv =
	'(?<!^)(?:(?:(?:[ST]|saison|staffel|temp)[._-]?\\d+)?[._-]?(?:ep?|o[av]+[._-]?|eps[._-]?|episode[._-]?)[\\d-]+(?:[-_]e?\\d+)?|\\d+x\\d+(?!\\d|k?m[._-])|[STD]\\d+)';
const regexVersionText = '(?:v(?:ersione?)?|Updated?[._-]?v?|Build)';
const regexVersion = `${regexVersionText}[._-]?(\\d[\\d.]+[a-z\\d]{0,3}(?![._-]gage))`;
const regexDisc = '(?:s\\d+[._-]?)?(?:d|di[cks][cks]|cd|dvd)[._-]?(\\d+)';

const patterns = {
	// Declaration of some needed regex patterns.
	// https://regex101.com/ is your best friend for testing those patterns.
	// %varname% will be replaced with the parsed valued for better macthing.

	// Find language (old: (?!sub))
	REGEX_LANGUAGE:
		'/[._(-]%language_pattern%[._)-][._(-]?(?:%source%|%format%|%audio%|%flags%|%year%|%os%|%device%|%resolution%|bookware|[ae]book|(?:us|gbr|eng|nl|fi|fr|no|dk|de|se|ice)|multi|ml[._)-]|dl[._)-]|dual[._-]|%group%)/i',
	// Find date
	REGEX_DATE: regexDate,
	REGEX_SPORTS_SEASON: regexSportsSeason,
	// Special date with month name: 24th January 2002 / Sep. 2000 day 5 / January 2000 1
	REGEX_DATE_MONTHNAME: regexDateMonthname,
	// Description with date inside brackets is nearly always music or musicvideo
	REGEX_DATE_MUSIC: `/\\([a-z._]+[._-]${regexDate}\\)/i`,
	// Get right year
	REGEX_YEAR_SIMPLE: regexYear,
	REGEX_YEAR: `/(?=[(._-]${regexYear}[)._-])/gi`,
	// Extract the candidate. Only the listed names may contain parentheses.
	REGEX_GROUP: '/-([\\w.()\\[\\]]+)$/i',
	GROUPS_WITH_PARENTHESES: [ '(emission)', '(emission)_vinyl', '(c)rime', '(32)', '(64)', '(nme)', 'watchi(n)t' ],
	// Extract OS
	// REGEX_OS : ''
	// Episode pattern matches: S01E01 / 1x01 / E(PS)1 / OVA1 / F123 / Folge_123 / Episode 1 / Issue 1 etc.
	// Good for tv and audiobook rls
	REGEX_EPISODE: `(?:(?:s\\d+[._-]?)?(?:ep?s?|episode|o[av]+|f(?:olge)?)[._-]?(\\d[\\de_-]*)|(?:\\d+x)(\\d+))`,
	REGEX_EPISODE_OTHER:
		'(?:ep?|se[._-]?|eps[._-]?|episode[._-]?|f(?:olge[._-]?)?|band[._-]?|issue[._-]?|ausgabe[._-]?|n[or]?[._-]?|(?:silber[._-])?edition[._-]?|sets?[._-]?)([\\d_-]+)',
	REGEX_EPISODE_TV: regexEpisodeTv,
	// For Disc numbers: Disc1 / DVD1 / CD1 / (S01)D01
	REGEX_DISC: regexDisc,
	// Season pattern matches: S01E01 / 1x01 / S01D01
	REGEX_SEASON:
		'/[._-](?:(?:[ST]|season[._-]?(?=\\d+[._-]disc[._-]?\\d)|saison[._-]?|staffel[._-]?|temp[._-]?)(\\d+)[._-]?(?:(?:ep?|eps[._-]?|episode[._-]?|f(?:olge[._-]?)|d|di[cks][cks][._-]?|cd[._-]?|dvd[._-]?)\\d+)?|(\\d+)(?:x\\d+))[._-]/i',
	// The fallback must reach the last group separator, even with hyphens in the title.
	REGEX_TITLE: regexTitle.replace( '+?', '+' ),
	// Good for Ebooks
	REGEX_TITLE_EBOOK:
		`/^${regexTitle}[._(-]+(?:%year%|%language%|%flags%|%format%|%regex_date%|%regex_date_monthname%|ebook)[._)-]/i`, // ungreedy
	// Good for Fonts
	REGEX_TITLE_FONT: `/^${regexTitle}-/i`,
	// Good for Movies
	REGEX_TITLE_MOVIE:
		`/^${regexTitle}[._(-]+(?:%disc%|%year%|%language%|%source%|%flags%|%format%|%resolution%|%audio%)[._)-]/i`, // ungreedy
	REGEX_TITLE_MOVIE_EXTRA: `/%year%[._-]${regexTitle}[._(-]\\.+/i`, // ungreedy
	// A language ends a music title only before metadata, e.g. _NL_CDM but not _de_Jong.
	REGEX_TITLE_MUSIC:
		`/^${regexTitle}(?:\\([\\w-]+\\))?[._(-]+(?:\\(?%source%\\)?|%year%(?!.*[._(-]%year%[._)-])|%group%|%audio%|%flags%|%format%|%regex_date%|%regex_date_monthname%|(?:%language%)(?=[._-](?:%year%|%source%|%format%|%flags%|%audio%|%group%)(?:[._)-]|$)))/i`,
	// Prefer a hyphenated artist before an explicit separator or a multi-word title.
	REGEX_MUSIC_ARTIST:
		/^(VA|[a-z0-9]+(?:-(?!\d{2}-\d{2}-\d{2}_)[a-z0-9]+)+(?=_-_|--|-[a-z0-9]+_)|[a-z]-[a-z0-9]+|[a-z0-9]+-[a-z]|[^-]+?)(?:_-_|-+)(.+)$/i,
	REGEX_MUSIC_CATALOGUE: /-\d*[A-Z]{2,}\d[A-Z0-9]*$/,
	REGEX_TITLE_ABOOK:
		`/^${regexTitle}(?:[._-](S\\d+E\\d+)(?:[._-]${regexTitle})??)?[._(-]+(?:%source%[._)-]?|A(?:UDiO?)?BOOKs?|%year%|%group%|%audio%|%flags%|%format%|%language%)[._)-]/i`, // ungreedy
	REGEX_TITLE_MVID:
		`/^${regexTitle}[._(-]+(?:%source%|%year%|%group%|%audio%|%flags%|%format%|%regex_date%|%regex_date_monthname%|%language%[._)-])/i`, // ungreedy
	// Good for general Software releases (also Games)
	// REGEX_TITLE_APP: `/^${regexTitle}[._(-]+(?:${regexVersionText}[._)-]?\\d|%language%|%flags%|%device%|%format%|%os%|%group%|%source%)/i`, // ungreedy
	REGEX_TITLE_APP:
		`/^${regexTitle}[._(-]+(?:${regexVersion}|(?:(?:%flags%)[._-])*(?:%device%)|%disc%|%os%|%source%|%resolution%|%language%)[._)-]/i`, // ungreedy
	// Bookware
	// Require a long language tag in the release suffix. IT, NO and ML are common title words.
	REGEX_LANGUAGE_BOOKWARE:
		'/(?<![._]in)[._(-](?=[a-z]{4})(?!europ[ae]?[._-])(?:%language_pattern%)(?=[._-](?:(?:\\w+[._-])?retail[._-]|(?:(?:%flags%|DVD[R\\d]?)[._-])*(?:bookware[._)-]|%group%$)))/i',
	// Course names can include programming languages such as C++.
	REGEX_TITLE_BOOKWARE:
		'/^(?:%source%|\\w+?)[._-]+(?![._-])([\\w&.()+-]+?)(?:[._(-]bookware[._)-]|(?:[._-](?:%flags%|DVD[R\\d]?))*[._-]+%group%$)/i',
	// Good for all kind of series (also Anime)
	REGEX_TITLE_TV: `/^${regexTitle}[._-](?:${regexEpisodeTv}|${regexDisc}[._)-])/i`, // ungreedy
	REGEX_TITLE_TV_EPISODE: `/${regexEpisodeTv}[._-](?:${regexTitle}[._(-]+)??\\.+/i`, // ungreedy
	REGEX_TITLE_TV_DATE:
		`/^${regexTitle}[._(-]+(?:%regex_date%|%year%)[._)-]${regexTitle}??[._(-]?(?<=[._(-])(?:%language%|%resolution%|%source%|%flags%|%format%)(?=[._)-]|$)/i`, // ungreedy
	// Good for XXX paysite releases
	REGEX_TITLE_XXX: `/^${regexTitle}[._(-]+(?:%year%|%language%[._)-]|%flags%)/i`, // ungreedy
	// REGEX_TITLE_XXX_DATE: `/^${regexTitle}[._-](?:\\d+\\.){3}${regexTitle}[._-](?:xxx|%language%)/iU`,
	REGEX_TITLE_XXX_DATE:
		`/^${regexTitle}[._(-]+(?:%regex_date%|%regex_date_monthname%)[._)-]+${regexTitle}[._(-]+(?:%flags%|%language%[._)-])/i`, // ungreedy
	// Extract software version
	REGEX_VERSION_TEXT: regexVersionText,
	REGEX_VERSION: regexVersion,
	REGEX_VERSION_BOOKWARE: `updated?[._-](\\d{8}|\\d{4}[.-]\\d{2}[.-]\\d{2}|${regexDateMonthname})`,

	// Type patterns.
	// Default type will be set to 'Movie' if no other matches.
	TYPE: {
		// Audiobook
		ABook: 'a.*book',
		// Anime
		Anime: 'anime',
		// Software Sections
		App: [ 'app', 'apps-0day', 'pda', 'mobile' ],
		// Bookware
		Bookware: 'bookware',
		// Ebook
		eBook: 'book',
		// Font
		Font: 'font',
		// Game/Console Sections
		Game: [ 'GAME', 'D[SC]', 'G[BC]', 'NINTENDO', 'NSW', 'PLAYSTATION', 'PS[pvx\\d]', 'XBOX', 'X360', 'WII' ],
		// Music Sections
		Music: [ 'mp3', 'flac', 'music', 'ringtones' ],
		// Music Video Sections
		MusicVideo: 'm(vid|dvd|bluray)',
		// TV Sections
		TV: 'tv',
		// Sports
		Sports: 'sport',
		// XXX Sections
		XXX: [ 'xxx', 'imgset', 'imageset', 'paysite' ],
		// Movie Sections
		Movie: [ 'movie', '(?!tv).*26[45]', 'bluray', 'dvdr', 'xvid', 'divx' ],
	},

	// Map parsed attributes to PreDB section names.
	SECTION_HD: [
		'720p', '1080i', '1080p', '1920p', '2160p', '2700p', '2880p', '3072p', '3160p', '3600p', '3630p', '4096p', '4320p',
	],
	SECTION_FORMATS: {
		MDVDR: 'MDVDR', DVDR: 'DVDR', MViD: 'MViD', FLAC: 'FLAC', MP3: 'MP3', AVC: 'AVC',
		DiVX: 'XViD', XViD: 'XViD', VCD: 'VCD', CVCD: 'VCD', CVD: 'SVCD', SVCD: 'SVCD',
		Bluray: 'BLURAY', MBluray: 'MBLURAY',
		x264: 'X264', h264: 'X264', x265: 'X265', h265: 'X265', HEVC: 'X265',
	},
	SOURCES_WEB: [
		'Amazon', 'Amazon Freevee', 'ATVP', 'BBC iPlayer', 'BookMyShow', 'Crave', 'Crunchyroll',
		'DC Universe', 'DD', 'DDC', 'Disney Plus', 'Discovery Plus', 'Google Play', 'HBO Max', 'HLS',
		'Hotstar', 'Hulu', 'iTunes', 'Lionsgate Play', 'Movies Anywhere', 'MTV Networks', 'Mubi', 'Netflix',
		'Paramount Plus', 'Peacock', 'Showtime', 'Stan', 'Stream', 'Starz', 'VODRip', 'Web Single', 'WEB',
		'WOW tv', 'YouTube Red',
	],
	SOURCES_VINYL: [ 'LP', 'Maxi Single', 'VLS', 'Vinyl' ],
	OS_MOBILE: [
		'Android', 'BlackBerry', 'iOS', 'PalmOS', 'Symbian', 'WebOS', 'Windows CE', 'Windows Mobile',
	],
	SECTION_DEVICES: {
		'Nintendo DS': 'NDS', 'Nintendo 3DS': '3DS', 'Nintendo GameBoy': 'GBC', 'Nintendo GameBoy Color': 'GBC',
		'Nintendo GameBoy Advanced': 'GBA', 'Nintendo Gamecube': 'NGC', 'Nintendo Switch': 'NSW',
		'Nintendo WII': 'Wii', 'Nintendo WII-U': 'Wii',
		'Nokia N-Gage': 'APPS-MOBiLE', 'Pocket PC': 'APPS-MOBiLE',
		Playstation: 'PSX', 'Playstation 2': 'PS2', 'Playstation 3': 'PS3', 'Playstation 4': 'PS4',
		'Playstation 5': 'PS5', 'Playstation Portable': 'PSP', 'Playstation Vita': 'PSV',
		'Microsoft Xbox': 'XBOX', 'Microsoft Xbox One': 'XBOX', 'Microsoft Xbox360': 'XBOX', 'Sega Dreamcast': 'DC',
		'Nintendo Entertainment System': 'GAMES-NiNTENDO', 'Nintendo iQue Player': 'GAMES-NiNTENDO',
		'Super Nintendo Entertainment System': 'GAMES-NiNTENDO',
		'3DO': 'GAMES-CONSOLE', 'Analogue Pocket': 'GAMES-CONSOLE', Atari: 'GAMES-CONSOLE',
		'Atari Jaguar': 'GAMES-CONSOLE', 'Bandai WonderSwan Color': 'GAMES-CONSOLE',
		'Commodore Amiga': 'GAMES-CONSOLE', 'Commodore Amiga CD32': 'GAMES-CONSOLE',
		'Commodore C64': 'GAMES-CONSOLE', 'Commodore C264': 'GAMES-CONSOLE', MSX: 'GAMES-CONSOLE',
		'NEC PC Engine': 'GAMES-CONSOLE', 'Neo Geo': 'GAMES-CONSOLE', 'Neo Geo CD': 'GAMES-CONSOLE',
		'Sega Master System': 'GAMES-CONSOLE', 'Sega Mega CD': 'GAMES-CONSOLE', 'Sega Mega Drive': 'GAMES-CONSOLE',
		'Sega Saturn': 'GAMES-CONSOLE', 'Tiger Telematics Gizmondo': 'GAMES-CONSOLE',
		'VTech V.Flash': 'GAMES-CONSOLE', 'ZX Spectrum': 'GAMES-CONSOLE',
	},

	// Video/Audio source patterns
	SOURCE: {
		// Bigger prio for music discs, so stuff in release title doesnt get parsed as source
		MBluray: 'MBLURAY',
		MDVDR: 'MDVDR?',
		ABC: 'ABC', // American Broadcasting Company (P2P)
		Amazon: [ 'AZ', 'AMZN', 'AmazonHD' ], // (P2P)
		'Amazon Freevee': 'Freevee', // (P2P)
		ATVP: 'ATVP', // Apple TV+
		AUD: 'AUD', // Audience Microphone
		'BBC iPlayer': 'iP', // (P2P)
		BDRip: 'b[dr]+[._-]?rip',
		BookMyShow: 'BMS', // (P2P)
		Bootleg: '(?<!MBluRay.)(?:LIVE|\\d*cd)?.?BOOTLEG',
		CABLE: 'cable.\\d+',
		CAM: '(?:new)?cam([._-]?rip)?',
		CBS: 'CBS', // CBS Corporation (P2P)
		'CD Album': '\\d*cda', // CD Album
		'CD EP': '\\d*cd.?ep',
		'CD Single': [ 'cds', 'cd[._-]?single', '(?<!web[._-]|maxi[._-])single(?=-(?:(?:19|20)\\d{2}|CD|FLAC)-)' ],
		'Comedy Central': 'CC', // (P2P)
		'Console Disc': [
			'xbox.*dvd[a-z0-9]*',
			'dvd[a-z0-9]*.*xbox',
			'cd.*xbox',
			'pscd[a-z0-9]*',
			'PS2(?:.?d[vw]d[a-z0-9]*|.?cd|.?rip)?',
			'ps3.?bd[a-z0-9]*',
			'(?:blue?ray).*ps3',
			'xbox360.?dvd[a-z0-9]*',
			'Wii[iu]?(.?dvd[a-z0-9]*)',
		],
		Crave: 'CRAV', // (P2P)
		Crunchyroll: 'CR', // (P2P)
		DAB: 'dab', // Digital Audio Broadcast
		'DC Universe': 'DCU', // (P2P)
		DD: 'dd(?![._-]?d)', // Digital Download
		DDC: 'ddc', // Downloadable/Direct Digital Content
		'DAT Tape': '\\d*DAT', // Digital Audio Tape (after ddc, rare case)
		'Disney Plus': [ 'DP', 'DSNP' ], // (P2P)
		'Disney Networks': 'DSNY', // (P2P)
		'Discovery Plus': 'DSCP', // (P2P)
		DSR: [ 'dsr', 'dth', 'dsr?[._-]?rip', 'sat[._-]?rip', 'dth[._-]?rip' ], // Digital satellite rip (DSR, also called SATRip or DTH)
		DVB: [ 'dvb[sct]?(?:[._-]?rip)?', 'dtv', 'digi?[._-]?rip' ],
		DVDA: '\\d*dvd[_-]?a', // Audio DVD
		DVDS: 'dvd[_-]?s', // DVD Single
		DVDRip: '(?:r\\d[._-])?dvd[._-]?rip(?:xxx)?',
		EDTV: 'EDTV(?:[._-]rip)?', // Enhanced-definition television
		FM: '\\d*FM', // Analog Radio
		'Google Play': 'GPLAY', // (P2P)
		'HBO Max': [ 'HM', 'HMAX', 'HBOM', 'HBO[._-]Max' ], // (P2P)
		HDCAM: 'HDCAM',
		HDDVD: '\\d*hd[\\d._-]?dvd(?:r|rip)?',
		HDRip: [ 'hd.?rip', 'hdlight', 'mhd' ],
		HDTC: 'HDTC(?:[._-]?rip)?', // High Definition Telecine
		HDTV: 'a?hd[._-]?tv(?:[._-]?(?:rip|src))?',
		HLS: 'HLS', // HTTP Live Streaming
		Hotstar: 'HTSR', // (P2P)
		Hulu: 'Hulu(?:UHD)?', // (P2P)
		iTunes: [ 'iT', 'iTunes(?:HD)?' ], // (P2P)
		'Lionsgate Play': 'LGP', // Lionsgate Play (P2P)
		LP: '\\d*lp', // Vinyl Album
		// Keep "Maxi Singles" inside album titles.
		'Maxi CD': [ 'cdm', 'mcd', 'maxi[._-]?single', '(?:cd[._-]?)?maxi(?![._-]singles)' ], // CD Maxi
		'Maxi Single': [
			'maxi[._-]?single(?![a-z0-9])|single[._-]?maxi',
			'(?<!cd[._-])maxi(?![._-]singles)',
			'12[._-]?inch',
		], // Maxi Single (Vinyl) / 12 inch
		'Movies Anywhere': '(?<!(?:DTS|HD)[._-])MA', // (P2P)
		'MP3 CD': '\\d*mp3cd',
		'MTV Networks': 'MTV', // (P2P)
		Mubi: 'MUBI', // (P2P)
		NBC: 'NBC', // National Broadcasting Company (P2P)
		Netflix: [ 'NF', 'NFLX', 'Netflix(?:HD)?' ], // (P2P)
		'Nintendo eShop': 'eshop', // Nintendo eShop
		'Paramount Plus': 'PMTP', // (P2P)
		Peacock: 'PCOK', // (P2P)
		PDTV: 'PDTV',
		PPV: 'PPV(?:[._-]?RIP)?', // Pay-per-view
		PSN: 'PSN', // Playstation Network
		RAWRiP: 'Rawrip', // Anime
		SAT: 'sat', // Analog Satellite
		Scan: 'scan',
		Screener: '(b[dr]+|bluray|dvd|vhs?|t[cs]|line)?.?(scr|screener)',
		Showtime: 'SHO', // (P2P)
		SBD: 'SBD', // Soundboard
		Stan: 'Stan(?:HD)?', // (P2P)
		Stream: 'stream',
		Starz: 'STA?R?Z', // (P2P)
		TBS: 'TBS', // Turner Broadcasting System
		Telecine: [ 'tc', 'telecine' ],
		Telesync: [ '(?:hd[._-])?ts(?:[._-]?src)?', 'telesync', 'pdvd' ], // ‘CAM’ video release with ‘Line’ audio synced to it.
		UHDBD: 'UHD[\\d._-]?BD',
		UHDTV: 'A?UHD[._-]?TV',
		VHS: 'VHS(?!.?scr|.?screener)(?:[._-]?rip)?',
		VLS: 'vls', // Vinyl Single
		Vinyl: [ '(?:Complete[._-]|\\d+x(?:7|10|12)[._-](?:inch[._-])?)?Vinyl', '12inch' ],
		VODRip: [ 'VOD.?RIP', 'VODR' ],
		'Web Single': '(?:web[._-]single|single[._-](?:\\d{2}bit[._-])?web)', // Web single
		// If we have more than 1 source with WEB: the general WEB source needs to be the last one to be parsed
		WEB: 'WEB[._-]?(?!single)(?:tv|dl|u?hd|rip|cap|flac|mux)?',
		'WOW tv': 'WOWTV', // (P2P)
		XBLA: 'XBLA', // Xbox Live Arcade
		'YouTube Red': 'YTred', // (P2P)
		MiniDisc: [ 'md', 'minidisc' ], // Needs to be at the end, since some music releases has MD as source, but normally is MicDubbed for movies, so would wrongfully parse
		// Misc Fallback
		Line: 'line(?![._-]dubbed)',
		CD: [ '\\d*cdr?\\d*', 'cd.?(?:rom|rip)', '(retail.?|m)cd' ], // Other CD
		DVD: [ '\\d+dvd[r\\d]?', 'dvd' ], // Just normal DVD
		Bluray: [ '(?<!complete.(uhd.)?)bl?u.?r[ae]y', '\\d*bdr' ],
		SDTV: '(?:sd)?tv(?:[._-]?rip)?',
		RiP: 'rip', // If no other rip matches
		BBC: 'BBC', // British Broadcasting Company (P2P)
		// Prefer explicit sources like WEB when Tape is part of the title.
		Tape: '(?<=[(-])tape(?=[)-])',
		// Parse EP source last, it's part of the name if other source given
		EP: [ 'EP', '7.?inch' ],
	},

	// Video Encoding patterns
	// https://en.wikipedia.org/wiki/List_of_codecs#Video_compression_formats
	FORMAT: {
		// Video formats
		AVC: 'AVC',
		XViD: 'XV?iD',
		// Type of Divx codecs:
		// SBC (Smart bitrate control), VKI (Variable Keyframe Intervals), MM4
		DiVX: [ '(?:DV)?DiVX\\d*', 'VKI', 'SBC', 'MM4' ],
		x264: 'x\\.?264',
		x265: 'x\\.?265',
		h264: 'h\\.?264',
		h265: 'h\\.?265',
		HEVC: '(?:HDR10)?HEVC',
		VP8: 'VP8',
		VP9: 'VP9',
		MP4: 'MP4',
		MPEG: 'MPEG',
		MPEG2: 'MPEG2',
		VCD: '[m\\d]?VCD',
		CVD: 'CVD',
		CVCD: 'D?CVCD', // Compressed Video CD
		SVCD: '[X\\d]?SVC[de](?:rip)?',
		VC1: '(?:Blu.?ray.)?VC.?1',
		WMV: '(?:hd)?WMV',
		MDVDR: 'MDVDR?',
		DVDR: [ '(?:cn|mini)?DVD-?[R59]', '(?:complete.(?:pal|ntsc)(?:DVD[R59])?|(?:pal|ntsc).complete)' ],
		MBluray: '(Complete.?)?MBLURAY',
		Bluray: [ '(complete.?)?bluray', 'bd\\d+' ],
		MViD: 'MViD',
		'3GP': '3gp',
		// Ebook formats
		AZW: 'AZW',
		'Comic Book Archive': 'CB[artz7]',
		CHM: 'CHM',
		ePUB: 'EPUB',
		Hybrid: 'HYBRID',
		LIT: 'LIT',
		MOBI: 'MOBI',
		PDB: 'PDB',
		PDF: 'PDF',
		// Music formats
		DAISY: 'DAISY', // Audiobook
		FLAC: '(?:WEB.?)?FLAC',
		KONTAKT: 'KONTAKT',
		MP3: 'MP3',
		WAV: 'WAV',
		// Software format
		ISO: '(?:Bootable.)?ISO',
		// Font format
		CrossPlatform: 'Cross(?:Format|Platform)',
		OpenType: 'Open.?Type',
		TrueType: 'True.?Type',
		// Software/Game format
		'Java Platform, Micro Edition': 'j2me(?:v\\d*)?',
		Java: 'JAVA',
		// Misc
		Multiformat: 'MULTIFORMAT',
	},

	// Video resolution patterns
	RESOLUTION: {
		'480p': '480p',
		'576p': '576p',
		'720p': '720p',
		'1080i': '1080i',
		'1080p': '1080p',
		'1920p': '1920p',
		'2160p': '2160p',
		'2700p': '2700p',
		'2880p': '2880p',
		'3072p': '3072p',
		'3160p': '3160p',
		'3600p': '3600p',
		'3630p': '3630p',
		'4096p': '4096p',
		'4320p': '4320p',
		UHD: 'UHD',
		'Upscaled UHD': 'UpsUHD',
		NTSC: 'NTSC', // = 480p
		PAL: 'PAL', // = 576p
		SD: 'SD',
	},

	// Audio quality patterns
	AUDIO: {
		'10BIT': '10B(?:IT)?',
		'16BIT': '16B(?:IT)?',
		'24BIT': '24B(?:IT)?',
		'44K': '44kHz',
		'48K': '48kHz',
		'96K': '96KHZ',
		'160K': '16\\dk(?:bps)?',
		'176K': '176khz',
		'192K': '19\\dk(?:bps)?',
		AAC: 'AAC(?:\\d)*',
		AC3: 'AC3(?:dub|dubbed|MD)?',
		AC3D: 'AC3D',
		EAC3: 'EAC3',
		EAC3D: 'EAC3D',
		'Dolby Atmos': 'ATMOS',
		'Dolby Digital': [ 'DOLBY.?DIGITAL', 'dd[^p]?\\d+' ],
		'Dolby Digital Plus': [ 'DOLBY.?DIGITAL', 'ddp.?\\d' ],
		'Dolby Digital Plus, Dolby Atmos': 'ddpa.?\\d',
		'Dolby trueHD': '(?:Dolby)?[._-]?trueHD',
		DTS: 'DTSD?(?!.?ES|.?HD|.?MA)[._-]?\\d*',
		'DTS-ES': 'DTS.?ES(?:.?Discrete)?',
		'DTS-HD': 'DTS.?(?!MA)HD(?!.?MA)',
		'DTS-HD MA': [ 'DTS.?HD.?MA', 'DTS.?MAD?' ],
		'DTS:X': 'DTS[._-]?X',
		OGG: 'OGG',
		// Channels
		'2.0': [ 'd+2[._-]?0', '\\w*(?<!v[._-]?)2[._-]0', '2ch' ],
		2.1: [ 'd+2[._-]?1', '\\w*(?<!v[._-]?)2[._-]1' ],
		3.1: [ 'd+3[._-]?1', '\\w*(?<!v[._-]?)3[._-]1' ],
		5.1: [ 'd+5[._-]?1', '\\w*(?<!v[._-]?)5[._-]1(?:ch)?' ],
		7.1: [ 'd+7[._-]?1', '\\w*(?<!v[._-]?)7[._-]1' ],
		7.2: [ 'd+7[._-]?2', '\\w*(?<!v[._-]?)7[._-]2' ],
		9.1: [ 'd+9[._-]?1', '\\w*(?<!v[._-]?)9[._-]1' ],
		// Misc
		'Dual Audio': '(Dual[._-]|2)Audio',
		'Tripple Audio': '(Tri|3)Audio',
	},

	// Game Console patterns
	DEVICE: {
		'3DO': '3DO',
		'Analogue Pocket': '(?<=_)POCKET(?=-[\\w.]+$)',
		Atari: 'Atari\\d*$',
		'Atari Jaguar': '(?<=_)JAG(?=-[\\w.]+$)',
		// 'Bandai WonderSwan': 'WS',
		'Bandai WonderSwan Color': 'WSC',
		'Commodore Amiga': 'AMIGA$',
		'Commodore Amiga CD32': '(?<=_)CD32(?:_AMIGA)?$',
		'Commodore C64': 'C64$',
		'Commodore C264': 'C264$',
		'Neo Geo': 'NEOGEO$',
		'Neo Geo CD': 'NGCD$',
		'Nintendo Entertainment System': 'NES',
		'Super Nintendo Entertainment System': 'SNES',
		'Nintendo GameBoy': [ 'GB', 'GAMEBOY' ],
		'Nintendo GameBoy Color': 'GBC',
		'Nintendo GameBoy Advanced': 'GBA',
		'Nintendo Gamecube': [ 'N?GC', 'GAMECUBE' ],
		'Nintendo iQue Player': 'iQP',
		'Nintendo Switch': 'NSW',
		'NEC PC Engine': 'PCECD',
		'Nokia N-Gage': '(?:nokia[._-])?n.?gage(?:[._-]qd)?',
		Playstation: 'PS[X1]?(cd)?',
		'Playstation 2': '(?:jap|\\d)?PS2(?:.?[ed][vw]dr?[a-z0-9]*|.?cd[a-z0-9]*|.?rip|.?hdd)?',
		'Playstation 3': 'PS3(?:.?bd[a-z0-9]*)?',
		'Playstation 4': 'PS4',
		'Playstation 5': 'PS5',
		'Playstation Portable': 'PSP',
		'Playstation Vita': 'PSV$',
		'Pocket PC': '(?:PPC|PocketPC)(?:200\\d)?',
		'Sega Dreamcast': [ 'DC$', 'DREAMCAST' ],
		'Sega Master System': '(?<=_)SMS(?=-[\\w.]+$)',
		'Sega Mega CD': 'MEGACD',
		'Sega Mega Drive': 'SMD',
		'Sega Saturn': 'SATURN$',
		'Tiger Telematics Gizmondo': 'GIZMONDO',
		'VTech V.Flash': 'VVD',
		'Microsoft Xbox': 'xbox(?:.?dvdr?i?p?\\d?|rip|full|cd|manual|pack)?',
		'Microsoft Xbox One': 'XBOXONE',
		'Microsoft Xbox360': [ 'XBOX.?360(?:.?dvd)?', 'X360' ],
		MSX: 'MSX$',
		'ZX Spectrum': 'ZXS$',
		// Higher prio (last has higher prio) for Wii + NDS, because of virtual console and release titles containing older consoles
		'Nintendo DS': [ 'DS(?:[._-]dsi)?', 'NDS(?:[._-]dsi)?$' ],
		'Nintendo 3DS': '(?:vc[._](?:\\w+[._])?|new|n)?3DS(?!.max|max|.max\\d|max\\d)(?:ware)?',
		'Nintendo WII': '(?:vc[._](?:\\w+[._])?)?Wiii?(.?dvd[r\\d]?|clone|ware)?',
		'Nintendo WII-U': '(?:vc[._](?:\\w+[._])?)?WII[._-]?U',
	},

	// Operating System patterns for Software/Game releases
	OS: {
		'IBM AIX': 'AIX', // Advanced Interactive eXecutive
		Android: 'Android',
		BlackBerry: 'Blackberry',
		BSD: '(?:Free|Net|Open)?BSD',
		'HP-UX': 'HPUX', // Hewlett Packard Unix
		iOS: [ 'iOS', 'iPhone', 'iPad(?:[._-](?:iPad2|iPod[._-]Touch))?(?=-[\\w.]+$)' ],
		Linux: 'Linux(?:es)?',
		macOS: [ 'mac.(retail|iso|all|regged|incl|french|german|multi\\w+)', 'mac$', 'ma?c[._-]?os[x\\d]?', 'osx' ],
		PalmOS: 'Palm.?OS\\d*',
		Solaris: '(Open)?Solaris',
		SunOS: 'Sun.?OS',
		Symbian: 'Symbian(?:OS\\d*[._-]?\\d*)?',
		Ubuntu: 'Ubuntu',
		Unix: 'Unix(.?All)?',
		WebOS: 'WebOS',
		// Found these hillarious (but rule conform) windows tags for software releases:
		// win9xnt2000 / WinNT2kXPvista / Win2kXP2k3Vista / winxp98nt2kse / win2kxpvista / Win2KXP2003Vista / WinXP2k3Vista2k8
		Windows: 'win(?:[.]?(?:[\\d]+[\\dxk]?|nt|all|dows|x[xp]|vista|[msp]e)){1,6}',
		'Windows CE': 'wince',
		'Windows Mobile': '(?<!\\()wm(?:200[2-6]|0?[2-6])(?:[._-]?se)?',
	},

	// Release language + language code patterns
	// https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes
	LANGUAGES: {
		am: 'Amharic',
		ar: 'Arabic',
		az: 'Azerbaijani',
		bg: 'Bulgarian',
		bs: 'Bosnian',
		ch: [ 'Swiss', 'CH' ],
		cs: [ 'Czech', 'CZ' ],
		cy: 'Welsh',
		de: [ 'German', 'GER', 'DE' ],
		dk: [ 'Danish', 'DK' ],
		el: [ 'Greek', 'GR' ],
		en: [ 'English', 'VOA', 'USA?', 'AUS', 'UK', 'GBR', 'ENG' ],
		es: [ 'Spanish', 'Espanol', 'ES', 'SPA', 'Latin.Spanish' ],
		et: [ 'Estonian', 'EE' ],
		fa: [ 'Persian', 'Iranian', 'IR' ],
		fi: [ 'Finnish', 'FIN?' ],
		fil: 'Filipino',
		fr: [ 'French', 'Fran[cç]ais', 'TRUEFRENCH', 'VFF', 'FR' ],
		ga: 'Irish',
		he: 'Hebrew',
		hi: 'Hindi',
		hr: 'Croatian',
		ht: [ 'Creole', 'Haitian' ],
		hu: 'Hungarian',
		id: 'Indonesian',
		is: [ 'Icelandic', 'ICE' ],
		it: [ 'Italian', 'ITA?' ],
		jp: [ 'Japanese', 'JA?PN?' ],
		ko: [ 'Korean', 'KOR' ],
		km: 'Cambodian',
		lo: 'Laotian',
		lt: [ 'Lithuanian', 'LIT' ],
		lv: 'Latvian',
		mi: 'Maori',
		mk: 'Macedonian',
		ms: [ 'Malay', 'Malaysian' ],
		nl: [ 'Dutch', 'HOL', 'NL', 'Flemish', 'FL' ],
		no: [ 'Norwegian', 'NOR?(?![._-]?\\d+)' ],
		ps: 'Pashto',
		pl: [ 'Polish', 'PO?L' ],
		pt: [ '(?<!brazilian.)Portuguese', 'PT' ],
		'pt-BR': [ 'Brazilian(?:.portuguese)?', 'BR' ],
		ro: 'Romanian',
		ru: [ 'Russian', 'RU' ],
		sk: [ 'Slovak', 'SK', 'SLO', 'Slovenian', 'SI' ],
		sv: [ 'Swedish', 'SW?E' ],
		sw: 'Swahili',
		tg: 'Tajik',
		th: 'Thai',
		tl: 'Tagalog',
		tr: [ 'Turkish', 'Turk', 'TR' ],
		uk: 'Ukrainian',
		vi: 'Vietnamese',
		zh: [ 'Chinese', 'CH[ST]' ],
		// Misc
		multi: [
			'Multilingual',
			'Multi.?(?:languages?|lang|lingual|\\d*)?',
			'EURO?P?A?E?',
			'(?<!WEB.?)[MD]L',
			'DUAL(?!.Audio)',
		],
		nordic: [ 'Nordic', 'SCANDiNAViAN' ],
	},

	// Release flags patterns
	FLAGS: {
		'3D': '3D',
		Abridged: [ 'ABRIDGED', 'gekuerzte?(?:.(?:fassung|lesung))' ], // Audiobook
		Addon: 'ADDON', // software
		Anime: 'ANiME',
		ARM: 'ARM', // software
		Audiopack: 'Audio.?pack', // Only audio releases for movies
		Beta: 'BETA', // software
		Boxset: 'BOXSET',
		Chapterfix: 'CHAPTER[._-]?FIX', // Disc
		Cheats: 'Cheats', // games
		Chrono: 'CHRONO',
		Colorized: 'COLORIZED',
		Comic: 'COMICS?(.ebook(.\\d+)?)?$',
		Complete: 'Complete',
		Convert: 'CONVERT',
		Cover:
			'(?:(?:CUST?OM|%language%|%format%|%source%|%resolution%|scans?|disc|ps[\\dp]*|xbox\\d*|gamecube|gc|unrated|\\d*DVD\\w+|hig?h?.?res|int|front|retail|\\d+dpi|r\\d+|original)[._-]?)COVERS?',
		CPOP: 'CPOP', // Chinese-pop
		'Incl. Crack': [ 'CRACK.ONLY', '(?:incl|working)[._-](?:[a-zA-Z]+[._-])?crack' ], // software
		Cracked: 'CRACKED', // software
		Crackfix: 'CRACK.?FIX', // software
		Criterion: 'CRITERION', // special movie rls
		Cuefix: 'Cue.?fix',
		'Deluxe Edition': 'DELUXE[._-]EDITION',
		Digipack: 'DIGIPAC?K?', // music
		'Directors Cut': [ 'Directors?.?cut', 'dir[._-]?cut', 'DC' ],
		DIRFiX: 'DIR.?FIX',
		DIZFiX: 'DIZ.?FIX',
		DLC: '(?:incl.)?DLCS?(?!.?(?:Unlocker|Pack))?', // games
		DOX: 'D[O0]X',
		Docu: 'DO[CK]U?',
		'Dolby Vision': [ 'DV', 'DoVi' ],
		Dubbed: [ '(?<!(?:line|mic|micro|tv).)Dubbed', 'E.?Dubbed', '(?!over|thunder)[a-z]+dub' ],
		Extended: 'EXTENDED(?:.CUT|.Edition)?(?!.MIX)',
		Final: 'FINAL[._-]?(%language%|%flags%)?',
		FiX: '(?<!hot.|sample.|nfo.|rar.|dir.|crack.|sound.|track.|diz.|menu.)FiX(?:.?only)?',
		Font: '(Commercial.)?FONTS?',
		Fontset: '(Commercial.)?FONT.?SET',
		Fullscreen: 'FS', // Fullscreen
		FSK: 'FSK', // German rating system
		'Hardcoded Subtitles': 'HC', // (P2P)
		HDLIGHT: 'HDLIGHT',
		HDR: 'HDR',
		HDR10: 'HDR10(?:hevc)?',
		'HDR10+': 'HDR10(Plus|\\+)',
		Hentai: 'Hentai',
		HLG: 'HLG', // Hybrid log-gamma (like HDR)
		HOTFiX: 'HOT[._-]?FIX',
		HOU: 'HOU',
		HR: 'HRp?.(%format%|%source%|%year%|%flags%)', // High resolution
		HSBS: 'HS(?:BS)?', // Half side-by-side (3D format)
		Hybrid: 'HYBRID',
		Imageset: [ '(?:Full[._-]?)?(?:IMA?GG?E?|photo|picture|pic|foto).?SETS?', 'pic.?xxx' ],
		IMAX: 'IMAX',
		Internal: 'iNT(ERNAL)?',
		IVTC: 'IVTC', // Inverce telecine
		JAV: 'JAV', // Japanese Adult Video
		KEY: 'GENERIC.?KEY',
		KEYGEN: [ '(?:Incl.)?KEY(?:GEN(?:ERATOR)?|MAKER)(?:.only)?', 'KEYFILE.?MAKER' ],
		Intel: 'INTEL',
		'Line dubbed': [ 'ld', 'line.?dubbed' ],
		Limited: 'LIMITED(?:[._-]EDITION)?',
		M2TS: 'M2TS', // Video container
		Magazine: 'MAG(AZINE)?',
		Menufix: 'MENU.?FIX',
		'Micro dubbed': [ '(?:ac3)?md', 'mic(ro)?.?dubbed' ],
		MIPS: 'MIPS', // software (MIPS CPU)
		New: 'New[._-](%format%|%language%|%source%|%resolution%)',
		NFOFiX: 'NFO.?FiX',
		OAR: 'OAR', // Original Aspect Ratio
		OVA: 'O[AV]+\\d*', // Original Video Anime/Original Anime Video
		OAD: 'OAD', // Original Anime DVD
		ONA: 'OMA', // Original Net Animation
		OEM: 'OEM', // Original equipment manufacturer
		OST: 'OST', // Music - Original Soundtrack
		// 'PACK': 'PACK',
		'Incl. Patch': [
			'(?:incl.)?(?:[a-z]+[._-])?patch(?:ed)?(?:[._-]only)?',
			'no[a-zA-Z]+[._-]patch(?:ed)?(?:[._-]only)',
		], // software
		Patchfix: 'patchfix', // SOftware
		Paysite: 'PAYSITE', // xxx
		Portable: 'Portable', // Software
		Preair: 'PREAIR',
		Proper: '(?:REAL)?PROPER',
		Promo: 'PROMO(?:[._-](?:%source%))?',
		Prooffix: 'PROOF.?FIX',
		Rated: 'RATED',
		RARFix: 'RARFIX',
		READNFO: 'READ.?NFO',
		Redump: '(?:introfree.|new.)?REDUMP(?:.no.intro)?', // Games, GBA
		Refill: 'Refill',
		Reissue: 'REISSUE', // music
		Regged: 'REGGED', // software
		Regraded: 'regraded', // Movie (p2p)
		Remastered: 'REMASTERED',
		Remux: 'REMUX',
		Repack: '(working.)?REPACK',
		RERiP: 're.?rip',
		Restored: 'RESTORED',
		Retail: 'RETAIL',
		Ringtone: 'rtones?',
		Samplefix: 'SAMPLE.?FIX',
		Scrubbed: 'scrubbed', // "scrubbing" refers to removing garbage or empty data from a game dump'SDR': 'SDR',
		Serial: 'SERIAL(?!.Killer)?', // Software
		SFVFix: 'SFV.?FIX',
		SH3: 'SH3', // Software (SH3 CPU)
		Sizefix: 'Size.?fixed?',
		Soundfix: 'SOUNDFIX',
		'Special Edition': [ 'SE(?![._-]\\d*)', 'SPECIAL[._-](?:EXTENDED[._-])?EDITION' ],
		STV: 'STV', // Straight To Video (never released in theaters)
		// https://ccm.net/sound-image/tv-video/2227-what-is-vostfr/
		Subbed: [
			'[a-zA-Z]*SUB(?:BED|S)?',
			'(?:vo.?|fan.?)?SUB(?!pack)[._-]?\\w+',
			'(c|custom).SUB(?:BED|s)',
			'(ST.?|VOS.?|VO.?ST.?)(FR[EA]?)?',
		],
		Subfix: 'SUB.?FIX',
		Subpack: '(custom.|vob.)?\\w*sub?.?pack',
		Superbit: 'Superbit', // https://de.wikipedia.org/wiki/Superbit
		Syncfix: 'SYNC.?FIX', // Video AUdio
		Theatrical: 'THEATRICAL',
		Trackfix: 'TRACK.?FiX', // Music
		Trailer: 'TRAILER',
		TRAiNER: 'Trainer(?![._-](?:XXX|Simulator))(?:.(?:%flags%))?', // Games
		Tutorial: 'TUT(?:ORIALS?)?',
		'TV Dubbed': 'tv.?dubbed',
		Unabridged: [ 'UNABRIDGED', 'Ungekuerzt' ], // Audiobook
		Uncensored: 'UNCENSORED',
		Uncut: 'UNCUT',
		Unlicensed: 'UNLiCENSED',
		Unrated: 'UNRATED',
		Untouched: 'UNTOUCHED',
		USK: 'USK', // German rating system
		Update: '(WITH[._-])?UPDATE',
		V1: 'V1.(%format%|%language%|%source%|%resolution%)',
		V2: 'V2.(%format%|%language%|%source%|%resolution%)',
		V3: 'V3.(%format%|%language%|%source%|%resolution%)',
		Vertical: 'Vertical.(hrp?|xxx|%format%|%source%|%resolution%)',
		VR: 'VR', // Virtual reality
		VR180: 'VR180', // Virtual reality video format with a 180° panorama
		Workprint: [ 'WORKPRINT', 'WP' ],
		Widescreen: [ 'widescreen', 'WS' ], // Widescreen
		x64: 'x64', // software
		x86: 'x86', // software
		XSCale: 'Xscale', // software
		XXX: 'XXX(?!.radio)',
	},

	// Format: DE + EN + NL / FR / IT / ES
	MONTHS: {
		1: 'Januar[iy]?|Janvier|Gennaio|Enero|Jan',
		2: 'Februar[iy]?|Fevrier|Febbraio|Febrero|Feb',
		3: 'Maerz|March|Moart|Mars|Marzo|Mar',
		4: 'A[bpv]rile?|Apr',
		5: 'M[ae][iy]|Maggio|Mayo',
		6: 'Jun[ie]o?|Juin|Giugno|Jun',
		7: 'Jul[iy]o?|Juillet|Luglio|Jul',
		8: 'August|Aout|Agosto|Augustus|Aug',
		9: 'Septemb[er][er]|Settembre|Septiembre|Sep',
		10: 'O[ck]tob[er][er]|Ottobre|Octubre|O[ck]t',
		11: 'Novi?emb[er][er]|Nov',
		12: 'D[ei][cz]i?emb[er][er]|De[cz]',
	},

	// All different Sports
	SPORTS: [
		// Football
		'[aw]-league', // Australia
		'Allsvenskan\\.(U\\d+\\.)?\\d{4}', // Sweden
		'(?:Fussball.)?(?:Barclays.)?Premier.?League', // England (also darts)
		`(?:Fussball.)?La.?Liga.(?:(?:Santander|EA.Sports|Hypermotion).)?(?:${regexSportsSeason}|\\d{2,4})`, // Spain
		'Joan.Gamper.Trophy', // Spain (Barcelona)
		'Copa.del.rey', // Spain Cup
		'Supercopa', // Spain
		`(?:Fussball.)?(?:\\d.|Frauen[._-])?Bundesliga\\.(?:${regexSportsSeason}|${regexDate})`, // Germany
		'Fussball.Laenderspiel.\\d+', // German international friendly
		'Fussball.dfl.supercup', // German international friendly
		`(?:Fussball.)?DFB.Pokal.(?:${regexSportsSeason}|${regexDate}|\\d.Runde|(?:Achtel|Viertel|Halb)?finale)`, // Germany Cup
		'Eredivisie', // Netherlands
		'KNVB\\.(?:Beker|Cup)',
		'Ligue.?1', // France
		'Coupe.De.France.\\d{2,4}', // France Cup
		'(?:Fussball.)?Serie.?A', // Italy
		'Coppa.Italia', // Italy Cup
		'Sup{1,2}ercoppa', // Italy
		'(?:Fussball\\.)?F\\.?A.?Cup', // England
		'FA.(?:Youth.Cup|Community.Shield|Premier.League).\\d{4}',
		'(?:fussball.)?EPL', // England
		'EFL\\d?.(?:\\d{1,4}|(?:carabao\\.)?cup|championship|league\\.(?:one|two))', // England
		'B?WSL', // England women
		'Arnold.Clark.Cup', // England women
		'(?:Carling|League)\\.Cup',
		'SPFL', // Scottland
		'Viaplay.Cup', // Scottland
		'Scottish.cup', // Scottland Cup
		'Fodbold', // Denmark
		`(?:SAS\\.Liga|(?:Danish\\.)?Superliga(?:en)?)\\.${regexDate}`,
		'MLS.(?:Leagues\\.Cup\\.)?\\d{4}', // USA
		'NWSL.\\d{4}', // USA women
		'USL.(?:Championship|League.One).\\d{4}',
		'CSL.\\d+', // China
		'(?:Fussball.)?fifa.(?:fotbolls(?:.VM)?|futsal|(?:Frauen.)?wm|weltmeisterschaft|vm|mundial|U\\d+(?:.wm)?).\\d{4}', // International
		'fifa.(?:world.cup.(?:U\\d+.)?)?womens.\\d{4}',
		'fifa.(?:womens.|club.|futsal.)?(?:U-?\\d+.)?world.cup.\\d{4}',
		'international.(?:champions.cup|friendly(?:.football)?).\\d{4}',
		'(?:international.(?:friendly.)?)?football.(?:australia|womens|sydney|friendly|ligue1|serie.a|uefa|conference|league)', // International
		'womens.international',
		'(?:(?:womens|Fussball).)?UEFA.(champions|cl|cup|euro|eurocopa|europa|nations.league|super.?cup|Bajnokok|european|pokal|futsal|el|under\\d+|u\\d+|womens|em|conference\\.league|youth.league|\\d{4})', // European
		'UCL.\\d+(?:-\\d{4})?',
		`Champions.League.${regexSportsSeason}`,
		'UEL.\\d{4}',
		'Europa.league', // UEFA Europa league
		'concacaf', // North and Middle America
		'conmebol', // South America
		'Copa\\.Libertadores',
		'copa.?america',
		'(?:CAF.)?Africa.Cup.Of.Nations', // African
		'Saudi.pro.league', // Saudi Arabia
		'afc.(?:asian|champions\\.league)', // Asian
		'match.of.the.day',
		'pre.season.friendly', // Misc football
		'Argentina\\.Liga\\.Profesional\\.\\d{4}',
		'NOS\\.Studio\\.(?:Sport|Voetbal)',
		`(?:Football\\.Focus|Eurogoals(?:\\.Weekend)?|Revista\\.de\\.la\\.Liga|FIFA\\.Futbol\\.Mundial)\\.${regexDate}`,
		// Racing
		'Formul[ae].?[1234E].(?:Academy\\.)?\\d{4}(?:x\\d{2}|\\d{4})?',
		'Formel.?[1234E].\\d{4}',
		'(?:british.)?F\\d.\\d{4}.(?:Grosser|GP|Testfahrten)',
		'(?:F1|Formul[ae]\\.?1|Formel\\.?1|Moto\\.?GP)\\.(?:GP\\d{0,2}\\.[a-z0-9-]+|Gran\\.Premio|Grosser\\.Preis|Grand\\.Prix\\.D[eu]?)',
		'Formul[ae]\\.?1\\.(?:[a-z]+\\.Grand\\.Prix|Race\\d+)',
		'(?:Formel\\.?[123]|Moto\\.?(?:GP|[23])|DTM)\\.(?:[\\w.-]+\\.)?(?:Rennen|Qualifying|Qualifikation|Warmup|Training\\.\\d{4})',
		'(?:GP[23](?:\\.Series)?|WTCC|BSB|ADAC\\.GT\\.Masters|Super\\.GT|Super\\.Formula\\.Championship)\\.\\d{4}',
		'Superleague.Formula',
		'Nascar.(?:cup|truck|xfinity|monster|raceday|camping|america|sprint|nextel|busch|\\d{4})',
		'(?:ntt.)?Indycar\\.(series|racing|\\d{4})',
		'DTM.(\\d{2,4}|spa|lauszitzring|gp\\d+|\\d+.lauf)', // Deutsche Tourenwagen Masters
		'DTC.\\d{4}', // Danish Touringcar Championship
		'[ew]rc[._-](?:\\d{4})',
		'(?:[ew]rc|rx)[._-]fia[._-](?:world|european).rally(?:cross)?.championship.\\d{4}', // Rallye
		'Supercars.championship',
		'V8.Supercars.\\d{4}',
		'Porsche.(Carrera|sprint|supercup)',
		'Volkswagen.Racing.Cup',
		'W.series.\\d{4}',
		`Motorsport\\.UK\\.${regexDate}`,
		'IMSA',
		'Nitro[.]RX',
		'Extreme[.]e',
		// Moto racing
		'Moto.?(GP|E|\\d).\\d{4}',
		'A?SBK.(?:\\d{4}|world)', // Australian Superbike
		'Moto\\.?GP\\.World\\.Championship',
		'WSX', // Supercross
		'FIM[.](?:ewc|superbike|speedway|cev|isde|motocross|x-trial|superenduro|wsx|world)', // International Moto events
		// Cycling
		'Cycling.(?:volta|giro|tour|strade|paris(?:-nice|-roubaix)?|criterium|liege(?:-bastogne-liege)?|fleche(?:-wallonne)?|amstel|la.vuelta|uci.(?:world.tour|world.championships|proseries)|(?:uci.|uec.)?cyclo.cross)', // International
		'giro.d.?italia', // Italy
		'Tour\\.Down\\.Under\\.(?:Womens\\.)?\\d{4}',
		'la.vuelta.(?:a.espana.)?\\d{4}', // Spain
		'tour.de.france.(?:femmes.)?(?:\\d{4}.)?(?:stage|etapp?e).?\\d+', // France
		'UCI', // International
		// Rugby
		'(?:(?:premiership|super|six.nations).)?rugby.(?:cup.|womens.)?\\d{4}',
		'rugby.(?:super.rugby|super.league|itm.cup|international).\\d{4}',
		'(?:Super.|six.?nations.)?rugby.(world.cup|championship|pacific|aupiki|league.(?:test.match|anzak|challenge|nsw|four|toyota|trans|state|super|womens|international|world|\\d{4}))',
		'International.rugby',
		'IPL.\\d{4}', // India
		'NRLW?.(\\d{4}|state)', // Australasian
		// Netball
		'(?:Suncorp\\.Super\\.)?Netball\\.(?:(?:ANZ\\.Championship|World\\.Cup|Constellation\\.Cup)\\.)?\\d{4}',
		// Basketball
		'NBA.(?:\\d{4}.)?(?:East|eastern|West|western|Finals|playoffs|summer.league|all.star|\\d{2}.\\d{2})',
		`NBA.(?:action|fastbreak|preseason).${regexDate}`,
		'WNBA.(?:\\d{4}|finals|playoffs)', // USA women
		`NBL.(?:finals.)?${regexSportsSeason}`,
		'Eurocup', // Europe
		'Euroleague',
		'WNBL', // Australia women
		'Fiba', // International
		// Cricket
		'T20',
		`BBL.${regexSportsSeason}`,
		'ICC.Cricket',
		// American Football
		'NFL',
		'Super\\.Bowl\\.[XLVI]+',
		// Australian football
		'(?:AFL[WX]?|VFL)\\.\\d{4}',
		// Require a matchup for ambiguous names. A lone V before a number can be a version.
		'(?:NBA|NHL|MLB|NCAA(?:BB|W)?|CFL|NRL|ICC|ATP|WTA|SHL|SDHL|DEL|Hockeyallsvenskan|(?:E?is)?Hockey|' +
			'USL|ISL|SPL|BL|WK|EK|EM|LNFS|(?:\\d{4}\\.)?FIFA|UEFA|Euro|Liga|Superliga|Champions\\.League|Championship|Super\\.League|Club\\.Friendly|' +
			'Fussball|Fotboll|Football|Oefeninterland|(?:Dam)?Allsvenskan|Superettan|Rugby|Cricket|Netball|Haandbold|Handball|' +
			'Tennis|Roland\\.Garros|Hopman\\.Cup|U\\.S\\.Open|eSport)\\.(?!S\\d+E\\d+\\.)[\\w.-]+\\.v(?:s|(?=\\.[a-z]))',
		// Wrestle
		'wwe',
		'All\\.Elite\\.Wrestling',
		'iMPACT.Wrestling',
		`(?:WWF|WCW|ECW|ROH|Ring\\.of\\.Honor|NWA(?:[.-]TNA)?|TNA|CZW)[._-](?:[\\w.-]+[._-])?(?:\\d{6}|${regexDate})`,
		'aew.(?:collision|dynamite|dark|rampage)',
		'New.Japan.Pro.Wrestling',
		'NJPW',
		'Game.changer.wrestling',
		// Fighting
		'(?:(?:HBO|Showtime|Classic|ESPN|Top\\.Rank)\\.)?(?:Boxing|Boxen|Strikeforce|M-1)\\.[\\w.-]+\\.vs',
		'(hbo.|uk.|frank.warren.)?boxing.\\d{4}.\\d{2}.\\d{2}',
		'Grand.Sumo',
		'UFC.(\\d+|on.(?:espn|abc|fo?x|fuel|versus)|(?:ultimate\\.)?fight.night|primetime|main\\.event)',
		'showtime.championship.boxing',
		'Bellator.(?:fighting|\\d{2,4})',
		'KSW[._-]\\d{2,4}',
		'Cage[.](?:fury|warriors)[.]\\d{2,4}',
		'PFL.\\d{4}',
		'Invicta.fc',
		'Enfusion(?:[.]ece|[.]live)?[.]\\d{2,4}',
		'(?:Glory|LFA)\\.\\d{2,3}',
		'MMA\\.(?:Pancrase|EFN|Titan\\.FC|Brace|AFC|Invicta\\.FC|Cage\\.Warriors|Eddie\\.Bravo\\.Invitational)\\.\\d+',
		'K-1\\.World\\.(?:GP|MAX|Grand\\.Prix)\\.(?:Final\\.)?\\d{4}',
		// Icehockey
		'NHL\\.(?:\\d{4}|stanley.cup|playoffs|all.stars?|pre.?season|awards|global.series)',
		`(?:NHL|AHL|KHL)\\.${regexDate}`,
		`(?:SHL|CHL|Hockeyallsvenskan|Tipsport.(?:Extraliga|ELH))\\.(?:\\d{8}|${regexSportsSeason})`,
		'Ishockey.J?VM.\\d{4}',
		'Elitserien', // Swedish icehockey
		'(?:Wo)?mens\\.EuroHockey\\.Championship(?:s|\\.II)\\.\\d{4}',
		'IIHF', // International Icehoceky
		// Handball
		'EHF.(?:(?:wo)?mens\\.)?(?:champions.league|european.league|euro|W?CL|cup)',
		'IHF.(?:world.)?mens.handball',
		'FIB\\.Mundial\\.\\d{4}',
		// Baseball
		'MLB.(?:\\d{4}|spring|(?:world|championship|division).series|pre.?season|playoffs|ws|alcs|wild.card)',
		// Olympics
		'(?:\\w+.|Milano\\.Cortina\\.)?(?:winter|summer).(paralympics|olympics)',
		'(?:\\w+\\.\\d{4}|\\d{4}\\.\\w+)\\.(?:paralympics|olympics)',
		'Beijing\\.Olympic\\.Games',
		'Olympische\\.Spelen\\.\\d{4}',
		'\\w+.(paralympics|olympics)',
		// Tennis
		'(?:(?:tennis|[AW]TP|WTA).)?(?:wimbledon|u\\.?s.open|french.open)(?:.tennis)?.\\d{4}',
		'(?:(?:tennis|ATP|WTA).)?australian.open',
		'WTA.\\d{4}',
		'World\\.TeamTennis\\.\\d{4}',
		'(?:Tennis|ATP)\\.Roland\\.Garros\\.\\d{4}',
		// Pool and snooker
		'[a-z0-9]+.open.pool.championship.\\d{4}',
		'world.pool.masters',
		'mosconi.cup',
		'World\\.Snooker\\.Championship\\.\\d{4}\\.(?:\\d+(?:st|nd|rd|th)\\.)?(?:Round|Quarter|Semi|Final|Highlights|Extra)',
		// MISC
		'Biathlon.(?:\\d{4}|WC|VM|EM|Weltcup|world)',
		'^pdc[.](?:.*darts|players.championship|world\\.championship\\.\\d{4})', // Darts
		'Darts\\.(?:WM|PDC|BDO|International|\\d{4})',
		'(?:Alpine\\.Skiing|Ski\\.Jumping)\\.(?:(?:Mens|Womens)\\.)?World\\.Cup',
		'Worlds\\.Strongest\\.Man\\.\\d{4}',
		// eSports
		'LPL.PRO',
		'eSport.eSuperliga.\\d{4}',
		// World cup of whatever
		'World.cup',
	],

	// Bookware/elearning platforms
	BOOKWARE: [
		'3DMotive', 'Academy.Moz', 'A.?Cloud.?Guru', 'Actualtests', 'Addison.?Wesley', 'AppDev', 'APRESS', 'Artstation',
		'Ask.?video', 'Bassgorilla', 'Career.Academy', 'CBT.?Nuggets', 'CG.?(Circuit|workshops?|cookie)?', 'Cloud.academy',
		'Codeschool.com', 'Coursera', 'Craftsy', 'CreativeLive', 'DataCamp', 'Digital.?tutors', 'EC.?COUNCIL', 'Educator',
		'Egghead.?io', 'Expanding[._-]Security', 'Fireship', 'Fravo', 'Foundation.patreon', 'Fxp.?HD',
		'Galileo.(press|computing|design)', 'Groove3', 'Gumroad', 'Houdini[._-]School', 'ICOLLEGE', 'INE(.com)?',
		'Infinite.?skills', 'INTELLEZY', 'kelbyone', 'Kelby.?(one)?Training', 'La.?formation', 'Learnable.com',
		'Learnflash(.com)?', 'Learnnowonline', 'LinkedIn(?:.learning)?', 'Linux.Academy', 'Linux.?CBT', 'Lynda(?:.com)?',
		'MacProVideo.com', 'Manning', 'Masterclass', 'Mixwiththemasters', 'M.O.C', 'Mycodeteacher.com', 'Open.?Classrooms',
		'OREILLY', 'ostraining', 'Outdoor[._-]Photography[._-]Guide', 'packt', 'Pass4sure', 'PEACHPIT', 'PEARSON(.it)?',
		'Peltier[._-]Photo[._-]Courses', 'PluralSight', 'Pragmatic(.?ai)?', 'PrepLogic', 'PSD.?tutorials',
		'Retouching.Academy', 'RW', 'School[._-]of[._-]Motion', 'SCO', 'Simon[._-]Sez[._-]IT', 'Sitepoint.com',
		'Skillshare', 'skillfeed', 'Skillsoft', 'Skylines.?Academy', 'Sonic.academy', 'Spin.?academy', 'Starweaver',
		'Stone.?River.?eLearning', 'Syngress', 'Tech[._-]Journey[._-]With[._-]Ankit', 'Technics.?Publications?',
		'(team)?treehouse', 'Testking', 'Testnow', 'The.?Gnomon.?Workshop', 'The[._-]?Great[._-]?Courses[._-]?Plus',
		'Trainsignal', 'Train.?simple', 'Total.?Training', 'Tutsplus', 'TVI', 'Video2Brain', 'Videomaker.com',
		'VTC(.com)?', 'VueMastery', 'Unix.?CBT', 'Wintellect.?NOW', 'Winstructor', 'Udemy(?:.com)?',
		'Zenva(?:[._-]Academy)?',
		// These names also occur on music and video releases.
		'(?:JTC|Lick[._-]Library|TrueFire)(?=.*[._-](?:BOOKWARE|TUTORIAL)[._-])',
	],

	GROUPS_GAMES: [
		'0RANGECHiCKEN', '0x0007', '0x0815', '1C', 'ABSiSO', 'ACTiVATED', 'ADDONiA', 'ALiAS', 'ANOMALY', 'AUGETY',
		'AVENGED', 'BACKLASH', 'bADkARMA', 'Bamboocha', 'BAT', 'BAZOOKA', 'BFHiSO', 'BiTE', 'BLASTCiTY', 'BReWErS',
		'BREWS', 'BREWZ', 'CiFE', 'CLANDESTiNE', 'CLONECD', 'CLS', 'CODEX', 'COGENT', 'CUBiC', 'CXZiSO',
		'DarKmooN', 'DARKSiDERS', 'DARKZER0', 'DDumpers', 'DELiGHT', 'DEViANCE', 'DINOByTES', 'DOGE', 'DUPLEX', 'DVN',
		'DVNiSO', 'DYNAMIX', 'ENiGMA', 'FANiSO', 'FAS', 'FASiSO', 'FASDOX', 'FCKDRM', 'FIX_LTD', 'FLT', 'FLTDOX',
		'GENESIS', 'gimpsRus', 'GMiSO', 'GOW', 'GREENPEACE', 'HATRED', 'HBD', 'HEiST', 'HHT', 'HI2U', 'HOODLUM', 'HR',
		'HYBRID', 'I_KnoW', 'iMMERSiON', 'iNLAWS', 'iTWINS', 'JAGDOX', 'JAGUAR', 'Kirin', 'LaKiTu', 'LiGHTFORCE',
		'LUMA', 'MOEMOE', 'MONEV', 'MoNGoLS', 'MYSTERY', 'MYTH', 'N0DRM', 'NiiNTENDO', 'NNDOX', 'NNSSWW', 'OUTLAWS',
		'PARADiGM', 'PARADIGM', 'PiKMiN', 'PiMoCK', 'PiZZA', 'PiZZADOX', 'Playable', 'PLAYMAGiC', 'PLAZA', 'POSTMORTEM',
		'PRELUDE', 'ProCiSiON', 'PROPHET', 'PS5B', 'PSFR33', 'PUSSYCAT', 'PWZ', 'RESPAWN', 'TCD', 'TCGiSO', 'TENOKE',
		'TENOKE1', 'THG', 'TiNYiSO', 'TRSi', 'TSC', 'RELOADED', 'RAZOR', 'Razor1911', 'RAZORCD', 'RazorDOX', 'RAZORDOX',
		'ReVOLVeR', 'RiTUEL', 'RUNE', 'SCRUBS', 'SiLENTGATE', 'SiMPLEX', 'SKIDROW', 'SMACKs', 'Souldrinker', 'SPLATTER',
		'SPLATTERKiNGS', 'STEAMPUNKS', 'STRANGE', 'SUXXORS', 'TDUJAM', 'TECHNiC', 'TEDOX', 'TNT', 'VACE', 'VENGEANCE',
		'VENOM', 'ViTALiTY', 'VREX', 'Unleashed', 'WiiZARD', 'YOUCANTNUKE', 'ZEKE',
	],

	GROUPS_APPS: [
		'ACME', 'AGAiN', 'AMPED', 'BEAN', 'BLiZZARD', 'BLZiSO', 'BONDYE', 'BRD', 'BTCR', 'BTCRiSO', 'BYTE', 'CADZ', 'CAFE',
		'CaviaR', 'CGM', 'CNC', 'CODePDA', 'CORE', 'CRD', 'CROSSFiRE', 'CYGiSO', 'DAMN', 'DARKLEASH', 'DIGERATI',
		'DiSTiNCT', 'DSi', 'dT', 'DVT', 'DVTiSO', 'EAT', 'ECLiPSE', 'ECU', 'ECZ', 'EMBRACE', 'EMSPDA', 'ENFUSiA', 'EPS',
		'EQUiNOX', 'EXPANSION', 'EXPLOSiON', 'F4CG', 'FALLEN', 'FCN', 'FSOCIETY', 'GiZPDA', 'HERiTAGE',
		'HOTiSO', 'iNDiSO', 'iNFECTED', 'iNTENSiON', 'iOSPDA', 'iPWNPDA', 'ISO', 'ISOBelix', 'iSOTOPE', 'KiNETiC', 'LaTeX',
		'LAXiTY', 'LND', 'LUCiD', 'Lz0', 'Lz0PDA', 'MAS', 'MASCHiNE', 'MAGNETiC', 'MAGNiTUDE', 'MESMERiZE', 'MIDNIGHT',
		'MSGPDA', 'NAViGON', 'NGEN', 'NGNPDA', 'NiTROUS', 'oNePiEcEPDA', 'ORiON', 'PARADOX', 'PFT', 'PGC', 'PH',
		'PROPHECY', 'RENEGADE', 'rG', 'rGPDA', 'RINDVIEH', 'RiSE', 'RLTS', 'ROR', 'RORiSO', 'SCOTCH', 'SCRiPTMAFiA',
		'SONiTUS', 'SoSISO', 'SSG', 'SUBSTANCE', 'TBE', 'TBEPDA', 'TE', 'TFTDOX', 'TFTISO', 'TMG', 'TNO', 'TSZ',
		'TUkEY', 'TZ7iSO', 'UP2DATE', 'V5PDA', 'ViRiLiTY', 'UCF', 'UnderPl', 'XFORCE', 'XiSO', 'ZWT', 'ZWTiSO', 'ZZGiSO',
	],

	// Flags for identifying release type ( guessTypeByParsedAttributes )
	flagsMovie: [
		'Dubbed', 'AC3 Dubbed', 'HDR', 'HDR10', 'HDR10+', 'IMAX', 'Line dubbed', 'Micro dubbed', 'THEATRICAL', 'UNCUT',
		'Remux', 'Subbed', 'Directors Cut',
	],
	flagsEbook: [ 'Magazine', 'Comic', 'ePUB' ],
	flagsMusic: [ 'CPOP', 'OST' ],
	flagsApps: [
		'CRACKED', 'REGGED', 'KEYGEN', 'Incl. Patch', 'CRACKFIX', 'ISO', 'ARM', 'INTEL', 'x86', 'x64', 'Portable', 'Patchfix',
	],
	flagsGames: [ 'DLC', 'TRAiNER' ],
	flagsAnime: [ 'Anime', 'OVA', 'ONA', 'OAD' ],
	flagsXxx: [ 'XXX', 'JAV', 'Imageset', 'Hentai' ],
	flagsVideo: [ 'IVTC' ],
	// Formats
	formatsVideo: [
		'AVC', 'VCD', 'SVCD', 'CVCD', 'XViD', 'DiVX', 'x264', 'x265', 'h264', 'h265', 'HEVC', 'MP4', 'MPEG', 'MPEG2',
		'VC1', 'WMV',
	],
	formatsMusic: [ 'FLAC', 'KONTAKT', 'MP3', 'OGG', 'WAV' ],
	formatsMvid: [ 'MBluray', 'MDVDR', 'MViD' ],
	// Sources
	sourcesGames: [ 'Console Disc', 'Nintendo eShop', 'XBLA', 'PSN' ],
	sourcesMovies: [ 'Bluray', 'CAM', 'DVD', 'HDCAM', 'HDTC', 'Screener', 'Telecine', 'Telesync', 'UHDBD' ],
	sourcesMusic: [
		'AUD', 'CD Album', 'CD EP', 'CD Single', 'DAT Tape', 'DVDA', 'EP', 'FM', 'LP', 'Maxi CD', 'Maxi Single',
		'MP3 CD', 'SBD', 'Tape', 'VLS', 'Vinyl', 'Web Single',
	],
	sourcesMvid: [ 'DDC', 'MBluray', 'MDVDR' ],
	sourcesTv: [
		'ATVP', 'DSR', 'EDTV', 'HDTV', 'PDTV', 'SDTV', 'UHDTV', 'ABC', 'BBC iPlayer', 'CBS', 'Comedy Central',
		'DC Universe', 'Discovery Plus', 'HBO Max', 'Hulu', 'MTV Networks', 'NBC', 'TBS',
	],
};

export default patterns;
