# __Scene Release Parser__

![Made with JavaScript](https://img.shields.io/static/v1?label&message=JavaScript&color=f0db4f&logo=javascript&logoColor=323330)
![npm package version](https://img.shields.io/npm/v/release-parser?color=CC3534&logo=npm)
![Minified npm package size: 16.2 Kb](https://img.shields.io/bundlephobia/minzip/release-parser?color=CC3534&logo=npm)

## __A library for parsing scene release names into simpler, reusable data.__

_Like it? I'd appreciate the support :)_

[![Watch on Twitch](https://img.shields.io/static/v1?label=Watch%20on&message=Twitch&color=bf94ff&logo=twitch&logoColor=fff)](https://propz.de/twitch/)
[![Sub on YouTube](https://img.shields.io/static/v1?label=Sub%20on&message=YouTube&color=ff0000&logo=youtube&logoColor=fff)](https://propz.de/youtube/)
[![Join on Discord](https://img.shields.io/static/v1?label=Join%20on&message=Discord&color=7289da&logo=discord&logoColor=fff)](https://propz.de/discord/)
[![Donate on Ko-Fi](https://img.shields.io/static/v1?label=Donate%20on&message=Ko-Fi&color=ff5f5f&logo=kofi&logoColor=fff)](https://propz.de/kofi/)

### __Description__

This library parses scene release names and splits the data into smaller, simpler, human readable and therefore more reusable data.

The applied rules are mostly based on studying the [existing collection of Scene rules](https://scenerules.org/) and other release examples from a PreDB, since a lot of releases are not named correctly (specially older ones).

The approach was to implement an algorithm that can really parse a variety of scene releases from all decades. The tests in `tests/` cover complex examples across twelve release categories.


### __Instructions__

I suppose you already know some JavaScript and [Node](https://nodejs.org/en/) is already installed on your computer. The next steps are:

› Install the library via npm ___OR___ download the [latest release](https://github.com/pr0pz/scene-release-parser/releases/latest);

```sh
$ npm install release-parser
```

Import the default function and pass a release name and an optional section hint.

```js
import ReleaseParser from 'release-parser'

const release = ReleaseParser( 'Deadwind.S01E01.German.1080p.WEB.x264.iNTERNAL-BiGiNT', 'tv' )

release.data.title                      // 'Deadwind'
release.get( 'episode' )                // 1
release.get( 'type' )                   // 'TV'
release.get( 'section' )                // 'TV-WEB-HD-X264'
release.has( 'season' )                 // true
release.hasAttribute( 'web', 'source' ) // true
```

The parser derives the PreDB section from the final attributes and the section hint. If no rule applies, it keeps the hint or returns `PRE` when no hint was supplied. An empty parser has a `null` section.

### __Parsing multiple releases__

Create an empty parser with `ReleaseParser()` or reuse an existing result. Each call to `parse(name, section)` returns the same parser and replaces its data. Saved data objects keep their values. Calling `parse()` without a name leaves the current result unchanged.

```js
const parser = ReleaseParser()
const game = parser.parse( 'Orbit_Atari2600-GRP' ).getAll()
const movie = parser.parse( 'Example.2024.4096p.WEB-GRP' ).data

game.device       // 'Atari'
movie.device      // null
movie.resolution  // '4096p'
```

- `get(name)` returns a field value or `null`. `has(name)` checks whether the field is set.
- `getAll()` returns the same object as `.data`.
- `isType(name)` checks the parser's detection rules for `sports`, `bookware`, `music`, `ebook` or `abook`. Use `get('type')` for the final classification.
- `toString()` formats the current result for display.

### __Validating a group name__

Use `hasValidGroup()` to check the most recently parsed release. It returns `false` on an empty parser or when the group is `NOGRP`.

Use `isValidGroup(name)` to check a group name without parsing a release. Pass the name alone, without the leading hyphen. Both checks use the same rules and require no database lookup.

```js
import ReleaseParser, { isValidGroup } from 'release-parser'

const parser = ReleaseParser( 'Casino.Inc-iND', 'MP3' )
parser.hasValidGroup() // true (iND)

isValidGroup( 'PiRaTeS[TGx]' ) // true
isValidGroup( 'RELiABLE]' )    // false
```

The same validator is available as `ReleaseParser.isValidGroup(name)` and `parser.isValidGroup(name)`. Checking a name leaves the parsed data unchanged.

Names can contain letters, digits, internal dots and underscores, and one non-empty pair of square brackets. At least one letter or digit is required. From 20 characters onward, a name can have at most four parts separated by runs of dots or underscores.

Parentheses are allowed only in `(eMission)`, `(eMission)_VINYL`, `(c)rime`, `(32)`, `(64)`, `(NmE)` and `WATCHi(N)T`. The parser matches these full names case-insensitively and preserves their original spelling.

### __CLI__

You're also able to use the script via the command line.

› For that, you'll nee to install the script globally;
```sh
$ npm install -g release-parser
```

› Pass the release name as the first argument and an optional section hint as the second.\
› If you get errors, try enclosing the release name in parenthesis: "Artist--Title-(Bla)-2000-Group". Some shells have issues with some characters (like brackets).

__Example:__
```sh
$ release-parser 24.S02E02.9.00.Uhr.bis.10.00.Uhr.German.DL.TV.Dubbed.DVDRip.SVCD.READ.NFO-c0nFuSed

    => {
        release: '24.S02E02.9.00.Uhr.bis.10.00.Uhr.German.DL.TV.Dubbed.DVDRip.SVCD.READ.NFO-c0nFuSed',
        title: '24',
        titleExtra: '9 00 Uhr bis 10 00 Uhr',
        group: 'c0nFuSed',
        year: null,
        date: null,
        season: 2,
        episode: 2,
        disc: null,
        flags: [ 'READNFO', 'TV Dubbed' ],
        source: 'DVDRip',
        format: 'SVCD',
        resolution: null,
        audio: null,
        device: null,
        os: null,
        version: null,
        language: { de: 'German', multi: 'Multilingual' },
        country: null,
        type: 'TV',
        section: 'TV'
    }
```

That's it!

### __Development__

Vitest 5 supports Node.js 22.12 or later on the 22.x line, 24.x and 26 or later. These requirements apply to the development tools only.

```sh
npm install
npm test
npm run test:watch
```

Run a single release with an optional section, or put one release per line in the local file `tests/releases.txt` for batch debugging.

```sh
npm run debug -- "Show.S01E01.German.1080p.WEB-GRP" tv
npm run debug -- --file
```

Run `npm start` to watch for parser changes and repeat the debug command. Pass a release and section after `--` to replace the default example.

### __Found any Bugs?__

If you find any bugs/errors, feel free to [post an issue](https://github.com/pr0pz/scene-release-parser/issues).

### __Similar projects and inspirations__
- [pr0pz/scene-release-parser-php](https://github.com/pr0pz/scene-release-parser-php) - Identical to this project but in PHP
- [matiassingers/scene-release](https://github.com/matiassingers/scene-release) (JavaScript)
- [thcolin/scene-release-parser-php](https://github.com/thcolin/scene-release-parser-php) (PHP)
- [majestixx/scene-release-parser-php-lib](https://github.com/majestixx/scene-release-parser-php-lib) (PHP)


### __License__

![License: MIT](https://img.shields.io/npm/l/release-parser)

_That's it!_

___Be excellent to each other. And, Party on, dudes!___
