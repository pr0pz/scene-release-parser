# Changelog

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## 1.12.0 - 2027-01-01

### Added

- Validate group names with `isValidGroup()` and check the parsed group with `hasValidGroup()`.
- Recognize 18 more app groups and 19 more game groups.
- Recognize more Bookware providers, including Coursera, DataCamp and Fireship.
- Recognize more sports broadcasts, including cyclo-cross, netball and wrestling.

### Fixed

- Return `NOGRP` for malformed group names and misplaced title fragments.
- Preserve group names with parentheses such as `WATCHi(N)T`.
- Keep language names and C++ in course titles.
- Separate provider names, update dates and disc tags from course titles.
- Distinguish artists from Bookware providers with the same name.
- Give documentary tags priority over sports names and section hints.
- Preserve film titles after tournament years in sports documentaries.
- Keep relay distances such as `4x100m` in event titles.
- Preserve game titles such as `Grand Theft Auto V` and `Sniper Elite V2 Remastered`.

## 1.11.0 - 2026-12-28

### Added

- Recognize iPad, Pocket PC, Windows Mobile, Symbian and J2ME releases as `APPS-MOBiLE`.
- Map Amiga, C64, ZX Spectrum and more retro platforms to `GAMES-CONSOLE`.
- Add Sega Master System support to the parser and TypeScript declarations.
- Recognize dated WEB broadcasts without a resolution tag.

### Fixed

- Resolve bare `0DAY` hints to `APPS-0DAY` or `GAMES-0DAY`.
- Recognize PARADiGM and RAZORDOX releases as games.
- Normalize `TV-WEB-SD-X264` to `TV-WEB-X264`.
- Recognize Nintendo DS suffixes and keep 3ds Max releases out of `NDS`.
- Keep device names in desktop app titles and distinguish PowerPC from Pocket PC.
- Keep PPC tags out of version numbers and episode titles.
- Classify game trainers and updates as `GAMES-DOX` and app keygens as `APPS`.
- Preserve “Trainer” in game titles, episode names and artist names.
- Classify vinyl pressings as `MP3-ViNYL` or `FLAC-ViNYL` and clear false episode numbers.
- Preserve the video source when “Vinyl” appears in an episode title.
- Treat 3630p and 4096p releases as HD.

## 1.10.1 - 2026-12-25

### Changed

- **1.3× faster batch parsing** vs. v1.10.0 (2,524 → 3,290 releases/sec in a local Node.js benchmark).

## 1.10.0 - 2026-12-25

### Added

- Get the PreDB section with `get('section')` alongside the release type.
- Include the section in CLI output and TypeScript declarations.
- Recognize more sports competitions, season ranges and matchups.

### Fixed

- Keep team and player names intact when they resemble tags or sources.
- Punctuate abbreviations only as whole words and avoid duplicate periods.
- Recognize dated TV broadcasts and anime groups more reliably.
- Keep episode ranges out of titles and ignore false episode markers.
- Distinguish albums and radio shows named XXX from adult releases.
- Recognize tape sources without cutting off titles or misclassifying audiobooks.
- Recognize console discs, software patches and HD WMV tags.
- Keep Blu-ray sources distinct from DVD releases.
- Prefer explicit eBook tags over bookware provider names.
- Preserve full fallback titles and numbered abbreviations.

## 1.9.3 - 2026-12-21

### Fixed

- Separated audiobook series and episode titles at markers such as `S1E2` ([#8](https://github.com/pr0pz/scene-release-parser/issues/8)).
- Audiobook series with episode titles now use the labels `Series` and `Title`.
- Game titles now omit release tags such as `DIRFIX` and `PROPER` before console names while keeping edition names.
- Country codes are now stripped from TV titles only.

## 1.9.2 - 2026-12-21

### Fixed

- Fixed TV episodes with hyphenated titles or music tags being mistaken for music videos.
- Fixed TV releases with `S00` or `E00` being mistaken for movies.

## 1.9.1 - 2026-12-21

### Changed

- Maintenance release with no changes to parsing results or CLI output.

## 1.9.0 - 2026-12-21

### Changed

- **5.2× faster batch parsing** vs. v1.8.1 (642 → 3,316 releases/sec in a local Node.js benchmark).

### Fixed

- Preserved `Maxi Singles` in album titles.
- Fixed PAL and NTSC DVD detection.
- Fixed TV season discs being classified as movies.

## 1.8.1 - 2026-12-21

### Changed

- Simplified attribute cleanup and shared episode title parsing across release types.
- Moved Dreamcast flag cleanup after title parsing so `DC` can be removed from the title.

### Fixed

- Match brackets and dots in group names literally when detecting languages and titles.
- Leave dates with a four-digit day unset and return `null` for empty episode titles.
- Fixed crashes on numeric TV titles with a single or missing episode number.
- `hasAttribute()` now matches numbers and language names, accepts mixed lists in TypeScript and returns `false` for dates.
- Vinyl releases now use the `Album` label in string output.

## 1.8.0 - 2026-12-21

### Added

- Added support for the French language code `FR` and Deluxe, Special and Limited Edition tags.
- Added a read-only `$code-review` skill and checks that each commit matches the approved changes and message.

### Fixed

- Split hyphenated artist names from music titles, preserve numeric titles like `3-2-1` and exclude trailing catalogue numbers.
- Short concert dates now use the release year. Venues and dates in descriptive parentheses stay in the title.
- Two-digit years now map to 1970–2069 to match the PHP parser.
- Improved CD and web single detection and preserved the `Promo` flag alongside the source.

## 1.7.0 - 2026-12-21

### Added

- Added `npm run debug` for inspecting one release or a local list of releases.
- Added project instructions and a `$publish` skill for GitHub and npm releases.

### Changed

- Migrated all 106 tests to Vitest and split parser cases into 12 categories with individual field checks.
- Replaced nodemon with Node.js watch mode and added `npm run test:watch`.
- Limited the npm package to the parser, CLI, TypeScript declarations, README and package metadata.

## 1.6.2 - 2026-12-21

### Fixed

- Fixed movies with hyphenated titles being mistaken for music videos.

## 1.6.1 - 2026-12-21

### Changed

- Migrated the JavaScript changelog to Markdown.

### Fixed

- Preserved year ranges in music titles when a separate release year follows.
- Left invalid dates unset instead of displaying `Invalid Date` or rolling into another month.
- Cleared stray season and episode values from music releases.

## 1.6.0 - 2026-12-21

### Added

- Added support for Atari, MSX, Neo Geo, Neo Geo CD and ZX Spectrum.
- Added 3630p and 4096p resolutions.
- Added `parse()` to reuse a parser across releases.
- Exposed `get()`, `getAll()`, `has()` and `isType()` with TypeScript definitions.

### Changed

- Importing the parser now leaves `String.prototype` unchanged. The four custom string methods are now internal, and native `trim()` keeps its standard behavior.
- Updated TypeScript definitions for empty parsers and multiple audio and OS values.

### Fixed

- Fixed PSV being mistaken for a PlayStation Vita in football releases.
- Fixed console tags left in game titles.
- Fixed the CLI failing to start on recent Node.js versions.

## 1.5.3 - 2025-11-24

### Fixed

- Prevented an error when a TV episode title was missing.

## 1.5.2 - 2025-10-16

### Added

- Added test cases.

### Fixed

- Corrected false matches for PAL, OST and DAT in release names.

## 1.5.1 - 2025-10-15

### Changed

- Updated `README.md` and `.gitignore`.

### Fixed

- Corrected parsing of releases containing multiple episodes.

## 1.5.0 - 2024-06-02

### Added

- Added recognition of the game groups HHT and PLAYMAGiC.
- Added support for the POCKET and JAG consoles.
- Added country detection for TV shows.
- Added test cases.

### Changed

- Allowed `&` in release titles.
- Updated release type detection to check for season and episode numbers in streaming releases.
- Improved parsing of group names containing brackets.

### Fixed

- Corrected season detection for some release titles.

## 1.4.4 - 2024-01-12

### Added

- Added recognition of the app group CNC.
- Added support for a section argument in the CLI.

### Changed

- Improved music title parsing and test cases.

### Fixed

- Corrected the TypeScript definitions.

## 1.4.3 - 2024-01-02

### Added

- Added recognition of the game group STRANGE.
- Added recognition of the app groups HOTiSO, EAT, BEAN, MESMERiZE, ZZGiSO, XiSO, iNDiSO, EQUiNOX, SUBSTANCE,
  MAGNETiC, BLZiSO and PFT.
- The parser now recognizes these bookware sources.
  - A.Cloud.Guru
  - Technics.Publications
  - Stone.River.eLearning
  - VTC.com
  - OREILLY
  - Masterclass
  - Manning
  - PEARSON
  - APRESS
  - EC-COUNCIL
  - Skylines.Academy
  - WintellectNOW
  - Egghead.io
  - Linux.Academy
  - Addison.Wesley
  - Sitepoint.com
  - VueMastery
  - INTELLEZY
  - ICOLLEGE
  - PEACHPIT
  - Learnable.com
  - OpenClassrooms
  - Learnnowonline
  - FxpHD
  - RW
  - TVI
  - SCO
  - CG
  - 3DMotive
  - Educator
  - SpinAcademy
  - Total Training
  - The.Gnomon.Workshop
  - PrepLogic
  - M.O.C.
  - Learnflash
  - Winstructor
  - Galileo
  - LinuxCBT
  - UnixCBT
  - La Formation
- The parser now recognizes these sports and events.
  - MLB Championship/Division Series
  - MLB Wild Card
  - AEW Rampage (Wrestling)
  - Saudi Pro League
  - ICC Cricket
  - BWSL
  - Coppa Italia
  - Viaplay Cup
  - WNBL
  - Supercoppa
  - Arnold Clark Cup
  - Showtime Championship Boxing
  - UEFA Youth League
  - Biathlon
  - Porsche Supercup
  - Bellator (MMA)
  - UFC on ABC/Fox/Fuel
  - SBK (Racing)
  - KSW (MMA)
  - Cage Warriors/Fury
  - PFL (MMA)
  - Open Pool Championship
  - Mosconi Cup (Pool)
  - World Pool Masters
  - Invicta FC (MMA)
  - IMSA (Racing)
  - Enfusion (Kickboxing)
  - WSX (Supercross)
  - FIM (Motocross)
  - IIHF (Ice Hockey)
  - Extreme E
  - Frank Warren Boxing
  - PDC (Darts)
  - Joan Gamper Trophy (Football)
  - Coupe de France
  - Scottish Cup
  - Copa del Rey
  - Supercopa de España

### Changed

- Improved PS1 and PS2 detection.
- Improved matching for rugby, WRC Rally, WWE and IndyCar.
- Improved music release detection.

## 1.4.2 - 2023-09-23

### Added

- Added support for NJPW.
- Added the bookware sources ActualTests, Fravo, Pass4sure, testking, Testnow and Skillsoft.
- Added recognition of the game groups BFHiSO, BReWErS, CLONECD, CUBiC, CXZiSO, DARKZER0, DEViANCE, DVN,
  DYNAMIX, gimpsRus, GMiSO, HBD, HYBRID, iMMERSiON, MYSTERY, MYTH, PiZZA, PWZ, razorcd, RiTUEL, Souldrinker,
  TDUJAM, TECHNiC and TNT.
- Added recognition of the app groups AGAiN, BRD, CADZ, CROSSFiRE, DAMN, DiSTiNCT, DSi, dT, ECU, ECZ, ENFUSiA,
  HERiTAGE, iNFECTED, LaTeX, LUCiD, MAS, MIDNIGHT, NiTROUS, PROPHECY, RENEGADE, RiSE, ROR, RORiSO, SCOTCH,
  SCRiPTMAFiA, SoSISO, SSG, TEDOX, TFTDOX, TZ7iSO, UnderPl, ZWT and ZWTiSO.

### Changed

- Improved matching for NASCAR, V8 Supercars, rugby, IPL, NRL, BBL, the Olympics, WWE and boxing.
- Improved detection of multilingual releases and patterns at the end of release names.
- Improved detection of the CD EP source and Saturn devices.

## 1.4.1 - 2023-09-17

### Added

- Added support for Fodbold (Danish football), Volkswagen Racing Cup, DTC (Denmark) and V8 Supercars.
- Added the Scrubbed flag.
- Added recognition of the game groups AUGETY, BLASTCiTY, BREWS, CiFE, CODEX, HR, LiGHTFORCE, LUMA, MONEV,
  NiiNTENDO, NNSSWW, PS5B, RAZOR, VENOM and YOUCANTNUKE.
- Added recognition of the app group ISOBelix.

### Changed

- Improved detection of macOS, Windows and NGC.
- Improved eBook detection and matching of the Comic flag.
- Improved matching for MLS, NWSL, CSL, UEL, UCL, Copa America and CAF.
- Improved season detection and split the episode pattern for more accurate matching.

### Removed

- Replaced the `ebook` and `abook` flags with release type detection.

## 1.4.0 - 2023-09-12

### Added

- The parser now recognizes these bookware sources.
  - CBT Nuggets
  - TutsPlus
  - Macprovideo.com
  - Mycodeteacher.com
  - TrainSignal
  - Infiniteskills
  - Kelby Training
  - CGWorkshop
  - CG Cookie
  - Train Simple
  - Skillfeed
  - Teamtreehouse
  - ostraining
  - PSD tutorials
  - Career Academy
  - Cloud Academy
- Added support for Allsvenskan, Elitserien, Copa America, Fussball Laenderspiel and DFL Supercup.
- Added the M2TS video container flag.
- Added the first sets of game and app release groups to improve detection.
- Added PSN as a game source.
- Added support for the DivX codecs SBC, MM4 and VKI.
- Added test cases.

### Changed

- Improved detection of Music and Font releases, the Audiobook flag and the SBD music source.
- Updated source detection to check for SDTV after WEB when the title contains `TV`.
- Improved detection of TS, HDTV, HDDVD and DVD sources.
- Reclassified UHD and Upscaled UHD as resolutions.
- Moved the Hentai flag from Anime to XXX.
- Renamed the Console DVD source to Console Disc and improved its detection.
- Extended disc matching to include CDs and DVDs.
- Improved matching for La Liga, Bundesliga, EPL and FX.
- Improved detection of DVD, VCD, SVCD, CD and DivX formats.
- Improved Wii detection.
- Refined the Director's Cut flag and Sega Dreamcast pattern to avoid conflicts.

### Removed

- Removed `SOL` from the Solaris OS pattern.
- Removed the VKI flag.
- Removed the WS device because it conflicted with the WS (widescreen) flag.

## 1.3.1 - 2023-09-04

### Added

- Added the Bookware release type and bookware sources.
- Added support for NWSL (US women's football), SPFL (Scottish football), DFB Pokal (German football), Match
  of the Day, UCL (UEFA Champions League), WSL (English women's football) and FIFA Futsal.
- Added support for New Japan Pro-Wrestling, Game Changer Wrestling, UFC and WTA tennis.

### Changed

- Improved matching for Serie A, Bundesliga and UEFA.

### Removed

- Removed the Bookware flag.

## 1.3.0 - 2023-09-02

### Added

- Added the Sizefix, Redump (GBA), Patchfix and Hentai flags.
- Added support for Azerbaijani, Bosnian, Bulgarian, Croatian, Kazakh and Macedonian.
- Added support for the US Open, French Open and Australian Open.
- Added test cases.

### Changed

- Reduced false episode and season matches in older app and game releases.
- Improved matching at the end of release names.
- Improved matching for Bundesliga and rugby.
- Improved type detection for MusicVideo, Music, Movie, Games and App releases.
- Improved device detection, Subbed flag matching and CD and DVD source detection.
- Improved parsing of `title_extra` and the OVA flag for anime.
- Improved Creole language detection.

## 1.2.4 - 2023-08-25

### Added

- Added the HR and Vertical flags.
- Added a test case.

### Changed

- Improved matching for MLB, NHL, Formula X, IndyCar and Moto X.
- Improved detection of Slovenian, Blu-ray sources and the Ringtone flag.
- Improved title parsing for XXX releases.

## 1.2.3 - 2023-08-24

### Added

- Added the Cuefix and Ringtone flags.
- Added a Screener source covering Blu-ray, DVD and VHS.
- Added support for the 3GP format.

### Changed

- Improved Screener and Subbed matching and EP source detection.
- Improved detection of French, music releases and episodes.

### Removed

- Removed the separate Blu-ray Screener and DVD Screener sources.

## 1.2.2 - 2023-08-23

### Added

- Added support for DTM, Porsche Carrera Cup, Porsche Sprint, AEW and WRC.
- Added the TRAiNER flag and other game flags.
- Added support for 1920p resolution.

### Changed

- Improved detection of Cover, Docu and Final flags.
- Improved release type and sports detection.
- Renamed the DOC flag to DOX for games and apps.
- Renamed DOKU to DOCU for international use.

## 1.2.1 - 2023-08-13

### Added

- Added a test case.

### Changed

- Improved title detection for apps, games and anime.

## 1.2.0 - 2023-08-12

### Added

- Added support for Hungarian.
- Added WEBmux (P2P) to WEB source detection.
- Added a Sports release type for releases previously classified as TV.
- Added `disc` information for complete disc releases.
- Added `TODO.md` and `changelog.txt`.
- Added the Audiopack, HDR10, HDR10+, Final and CPOP (Chinese pop) flags.
- Added the P2P flags Upscaled UHD, Regraded, New, V1, V2 and V3.
- Added support for 10BIT, 24BIT, 44K, 48K, 96K, 176K, Dual Audio and Triple Audio.
- Added test cases.

### Changed

- Changed the artist name `VA` to `Various` to match Discogs.
- Improved general pattern matching.
- Preserved the title when the year appears before `S00E00`.
- Separated 480p and 576p from SD.
- Improved detection of iTunes, MiniDisc, HDDVD, DAT and BDR sources.
- Improved detection of multiple language codes and matching for Dutch, Finnish, Icelandic, Turkish, Thai and Estonian.

### Removed

- Removed the Festival flag.

## 1.1.0 - 2023-07-22

### Added

- Added support for Hindi and Ubuntu.
- Added iPhone to iOS detection.
- Added support for DTS, DTS-ES, DTS-HD, DTS:X, EAC3 and DDP (Dolby Digital Plus).
- Added 2.0, 2.1, 3.1, 5.1, 7.1 and 9.1 channels as separate audio formats.
- Added the SE (Special Edition), Criterion, HLG, Superbit and HC (hardcoded subtitles, P2P) flags.
- Added the VODRip source.
- Added a sports pattern to classify sports releases as TV.
- The parser now recognizes these P2P sources.
  - ABC (American Broadcasting Company)
  - Amazon + Amazon Freevee
  - BBC + BBC iPlayer (British Broadcasting Company)
  - BMS (BookMyShow)
  - CBS (CBS Corporation)
  - CC (Comedy Central)
  - CRAV (Crave)
  - CR (Crunchyroll)
  - DCU (DC Universe)
  - DSNP (Disney Plus)
  - DSNY (Disney Networks)
  - DSCP (Discovery Plus)
  - GPLAY (Google Play)
  - HMAX (HBO Max)
  - HDCAM
  - HTSR (Hotstar)
  - Hulu
  - iT (iTunes)
  - LGP (Lionsgate Play)
  - MA (Movies Anywhere)
  - MTV (MTV Networks)
  - Mubi
  - NBC (National Broadcasting Company)
  - NF (Netflix)
  - PMTP (Paramount Plus)
  - PCOK (Peacock)
  - SHO (Showtime)
  - Stan
  - STR (Starz)
  - TBS (Turner Broadcasting System)
  - WOWTV
  - YTRed (YouTube Red)

### Changed

- Renamed `episode` to `issue` in the `toString()` output for eBooks.
- Improved matching for HDR, AAC, AC3, CAM, Dolby Digital audio formats, DV, HDTC, HDDVD, UHDBD, MD (mic
  dubbed), HEVC, VC1 and WEB sources.
- Improved English language detection for US and GBR codes.
- Improved release type detection for game sources.

### Fixed

- Corrected app version and title detection.
- Corrected WEB source detection.

## 1.0.5 - 2023-07-15

### Added

- Added support for the VP8 and VP9 video codecs.

## 1.0.4 - 2023-06-29

### Added

- Added support for DTS-HD MA, Dolby Atmos and Dolby TrueHD audio.
- Added support for the AVC video format and UHDBD source.
- Added the Chapterfix, IMAX, Prooffix, SFVFix, Subfix and Syncfix flags.
- Added support for Slovak.

### Fixed

- Corrected HDR flag detection.
- Corrected year parsing when a release name contains multiple years.

## 1.0.3 - 2023-06-29

### Added

- Added Web Single as a source.
- Added `cleanupAttributes()` to clear incorrectly detected attributes.
- Added test cases.

## 1.0.2 - 2022-11-29

### Changed

- Updated `README.md` and `package.json`.

### Removed

- Removed `package-lock.json`.

## 1.0.1 - 2022-11-23

### Added

- Added funding information.

### Changed

- Updated author information and made minor code improvements.
