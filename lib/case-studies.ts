export type CaseShot = {
  src: string
  alt: string
  caption: string
}

export type CaseLegacy = {
  /** What the build was replaced by, or what it replaced. */
  title: string
  note: string
  href?: string
}

export type CaseStudy = {
  slug: string
  title: string
  kicker: string
  year: string
  /** ISO date of the study's last commit — bump it when the study or its images change. */
  updated: string
  role: string
  summary: string
  /** What the site is used for, in the visitor's words. */
  useCases: string[]
  stack: string[]
  live?: string
  liveLabel?: string
  source?: string
  sourceNote?: string
  cover: { src: string; alt: string }
  /** What the build left behind once it shipped. */
  outcome: string
  /** The change a second pass would start with. */
  hindsight: string
  sections: { title: string; body: string }[]
  shots?: CaseShot[]
  /** Set when the build replaced, or was replaced by, another version. */
  legacy?: CaseLegacy
}

const studies: CaseStudy[] = [
  {
    slug: 'parlote',
    updated: '2026-12-30',
    title: 'Parlote',
    kicker: 'Product build',
    year: '2026',
    role: 'Design, front-end and back-end',
    summary:
      'A voice-first language PWA with seven courses from A0 to C2: Québec French, Spanish, German, Korean, Mandarin Chinese, Japanese and English. Each course has nine units, 36 short lessons and 180 practice moments, and every exercise can be answered by keyboard when voice is not available.',
    useCases: [
      'Learning a language through short phrases heard, answered and spoken aloud',
      'Practising with the keyboard when the microphone is not available',
      'Keeping a separate streak and progress for each course',
    ],
    stack: ['Vite', 'React 19', 'TypeScript', 'React Router', 'Supabase', 'PWA'],
    live: 'https://parlote.whitecatdev.ca',
    liveLabel: 'parlote.whitecatdev.ca',
    sourceNote: 'The repository is private, but I am happy to walk through the code on request.',
    cover: {
      src: '/projects/parlote.jpg',
      alt: 'The Parlote home page with the headline “Learn it the way it’s really spoken”, a Québec French greeting card and a lesson preview',
    },
    outcome:
      'Live at parlote.whitecatdev.ca and free during beta. The library holds 7 courses, 252 short lessons and 1,260 practice moments, each course with its own progress. A 60-second guest demo runs three questions without an account, and the installable app keeps its lessons in the browser so they open offline.',
    hindsight:
      'The synthetic voices keep the app small and offline, but every device reads a phrase a little differently. The change I would start with is a small set of recorded phrases for each course, with device voices as the fallback. I would also split each course into unit files before an eighth language arrives: the content decides how fast a new course ships, and one large file per language is harder to review with each pass.',
    sections: [
      {
        title: 'Seven courses on one lesson engine',
        body:
          'Every course has the same structure: nine units, 36 short lessons and 180 practice moments, running from A0 to C2. The content lives as typed data, one file per language, and the lesson player reads the same exercise types for all seven: hear a phrase, pick the word that fits, put a sentence in order or say it into the microphone. The counts on the landing page come from those files, so the page and the app cannot disagree about how much a course holds.',
      },
      {
        title: 'Voice first, keyboard always',
        body:
          'A phrase is read aloud through the browser’s speech synthesis, at normal or slow speed, and answers can be spoken through speech recognition. Recognition depends on the browser and on microphone permission, so every exercise also works with the keyboard: number keys pick a choice, Enter checks the answer, and fill-in-the-blank prompts can be typed. Voice is an option in every lesson, not a requirement, and the site says plainly that the voices are synthetic, not human recordings.',
      },
      {
        title: 'Québec French, not generic French',
        body:
          'The French course is the French people speak in Québec: bienvenue is taught as “you’re welcome”, along with à tantôt, jaser, magasiner and the difference between dîner, diner and souper. Each course carries its own greeting and tagline in all seven interface languages, and the interface can be switched between those same seven languages. The English course is hidden while the site is read in English, so the interface never teaches English in English.',
      },
      {
        title: 'A PWA that opens offline',
        body:
          'Parlote is installable and keeps its lessons in the browser after the first visit, so a lesson can open offline. Audio uses the device’s own voices, and progress saves when the connection is there. The 60-second guest demo runs three questions and saves nothing, while a free account keeps the streak, XP, daily goal and lesson progress for each course.',
      },
    ],
    shots: [
      {
        src: '/case/parlote-demo.jpg',
        alt: 'The Parlote demo page with a language picker, a Start the demo button and a note about voice recognition',
        caption:
          'The guest demo takes the first lesson in three questions with no account. The voice note is stated before anything asks for a microphone.',
      },
      {
        src: '/case/parlote-question.jpg',
        alt: 'A Québec French demo question asking “Bonjour, comment ça ___ ?” with three word choices, Hear it buttons and a Check button',
        caption:
          'A lesson exercise: hear the phrase at normal or slow speed, then pick the word that fits with a click or a number key. Voice is available, and the keyboard path stays clear.',
      },
    ],
  },
  {
    slug: 'hourly-wage-ledger',
    updated: '2026-12-30',
    title: 'Hourly',
    kicker: 'Product build',
    year: '2026',
    role: 'Design, front-end and back-end',
    summary:
      'A wage ledger and rate checker: record total pay and hours worked for each pay period, and see every period checked against the hourly rate you were promised or your own blended average. Shortfalls and surpluses are flagged, and the records stay in your account.',
    useCases: [
      'Checking each payslip against the hourly rate you agreed to',
      'Seeing which pay periods came in under your average rate',
      'Taking the ledger with you as a CSV file or a printout',
    ],
    stack: ['Vite', 'React 19', 'TypeScript', 'Supabase'],
    live: 'https://ledger.whitecatdev.ca',
    liveLabel: 'ledger.whitecatdev.ca',
    sourceNote: 'The repository is private, but I am happy to walk through the code on request.',
    cover: {
      src: '/projects/ledger.jpg',
      alt: 'The Hourly sign-in page on a ruled cream background, with the Hourly mark above a sign-in card',
    },
    outcome:
      'Live at ledger.whitecatdev.ca. Each period is checked against the agreed hourly rate or the blended average of everything recorded, and periods outside the tolerance are marked as a shortfall or a surplus. Records are stored in the signed-in account, and the CSV export and print view are built from the same checked rows.',
    hindsight:
      'I would let a visitor open a sample ledger before the sign-in card. The rate check is the whole point of the app, and the first screen asks for an account before showing it. I would also store pay in whole cents and hours in minutes, so every comparison is exact and rounding only happens on the way to the screen.',
    sections: [
      {
        title: 'One payslip, one rate check',
        body:
          'A pay period holds a label, a date, the total pay and the total hours. The effective rate is pay divided by hours, and the check runs on a period straight away, so a payslip tells you what it worked out to as soon as it is entered. The amounts are the totals printed on the payslip or invoice. A sample ledger can be loaded to see the check before any real period is entered, and its made-up rows are marked as sample.',
      },
      {
        title: 'Agreed rate or blended average',
        body:
          'The baseline is either the hourly rate you were promised or the blended rate of the whole ledger, which is total pay divided by total hours. Each period is compared with that baseline: what the hours should have paid, the difference, and the difference as a percentage. A period inside the tolerance is marked consistent; a negative variance is a shortfall, and a positive one is a surplus. Checks run on unrounded figures, and amounts display to two decimals.',
      },
      {
        title: 'More than one way to enter hours',
        body:
          'Hours can be entered as one total, as hours per week across a number of weeks, week by week, or as hours per day across the days worked. The form adds them up for the saved period, so the rate check always divides by one hours total. Pay periods stay as rows in the ledger, and clearing the whole ledger asks for confirmation first.',
      },
      {
        title: 'A drift chart and a ledger table',
        body:
          'The drift chart puts every period’s hourly rate beside the baseline line, so a run of thin payslips stands out before the numbers are read. Below it, the ledger table lists every period and filters to all, consistent, shortfall or surplus rows. The same rows go into the CSV export and the print view, and settings hold the baseline mode, agreed rate, tolerance and currency.',
      },
      {
        title: 'Records stay with the account',
        body:
          'Sign-in uses Supabase email and password accounts straight through its auth and REST endpoints, without adding a client library to the bundle. Pay periods and settings are read after sign-in and saved back to the same account, so the ledger follows you past one browser. Passwords need at least ten characters. If the Supabase keys are missing, the app says that account storage is not configured instead of showing an empty ledger.',
      },
    ],
    shots: [
      {
        src: '/case/ledger-signup.jpg',
        alt: 'The Create an account form on the Hourly sign-in page, with email and password fields and a note that passwords need at least ten characters',
        caption:
          'An account keeps the ledger in one place. The form is the only screen behind it: the rate check itself starts once a pay period is entered.',
      },
    ],
  },
  {
    slug: 'instrument-magus',
    updated: '2026-12-30',
    title: 'Instrument Magus',
    kicker: 'Product build',
    year: '2026',
    role: 'Design, front-end and back-end',
    summary:
      'Three playable instrument studios in the browser: a 49-key piano, a six-string twelve-fret guitar and a nine-piece drum kit. Each studio has eight guided lessons, the next note is highlighted, and each step marks off as you play it. A lesson can be tried without an account; progress stays with one.',
    useCases: [
      'Trying a piano, guitar or drum lesson without an account',
      'Following short lessons that mark each step as you play it',
      'Keeping lessons mastered, best scores, practice time and a streak in one account',
    ],
    stack: ['Vite', 'React 19', 'TypeScript', 'React Router', 'Supabase', 'Web Audio API'],
    live: 'https://instrument-magus.pages.dev',
    liveLabel: 'instrument-magus.pages.dev',
    sourceNote: 'The repository is private, but I am happy to walk through the code on request.',
    cover: {
      src: '/projects/instrument-magus.jpg',
      alt: 'The Instrument Magus home page with the headline “Play piano, guitar, and drums”, the circular seal and the three studio buttons',
    },
    outcome:
      'Live at instrument-magus.pages.dev. Each studio is playable from the first tap: 49 piano keys from C3 to C7, six guitar strings across twelve frets from E2 to E5, and a nine-piece kit with a metronome. The 24 guided lessons run from open strings and single notes to full songs, and an account keeps lessons mastered, best scores, practice time and a streak.',
    hindsight:
      'Lessons are written as flat lists of notes, chords and drum hits, which made the first 24 quick to add but means a phrase used by two songs is written twice. I would add a small notation for bars and repeats before the next batch of songs, so a variation is written once. I would also add a content check that every lesson step names a real key, string and fret or pad, because with 24 lessons and three instrument models a wrong label is easy to miss by eye.',
    sections: [
      {
        title: 'Three studios, one way of playing',
        body:
          'Piano spans C3 to C7 with 49 keys and maps the computer keyboard from A to K, with Z and X shifting the octave. Guitar is a proper fretboard: six strings from low E2 to high E5 across twelve frets, twelve chord shapes, and strumming by dragging across the strings, or with Space and Shift+Space. Drums are a nine-piece acoustic kit (kick, snare, closed and open hats, three toms, ride and crash), hit by tap or key, with a metronome to keep time. Every key, string and pad sounds at concert pitch.',
      },
      {
        title: 'Sound from the browser',
        body:
          'Sound comes from short MP3 samples shipped with the site, one folder each for piano, guitar and drums, and is played through the Web Audio API. Gain and filters shape each note, and notes can overlap when a chord or a roll needs them to. There is no plugin, no video and no setup: the instrument is the page.',
      },
      {
        title: 'Lessons that listen',
        body:
          'Each studio has eight guided lessons, 24 in total, built from steps: a single note, a chord or a drum hit. The lesson view highlights the next key, string or pad, marks a step done when the right note is played, and shows how many lessons are mastered. Drills such as the white-key ladder and the chromatic climb sit beside songs such as Twinkle, Twinkle and Ode to Joy; the drum path moves from a single backbeat to ride grooves and an encore.',
      },
      {
        title: 'One account for progress',
        body:
          'A lesson can be tried without an account. Signing in with Supabase keeps progress across visits: lessons mastered, best scores, practice time and a streak, shown together on the progress page. The progress rows live with the account, so the same record is there on the next visit.',
      },
    ],
    shots: [
      {
        src: '/case/instrument-magus-piano.jpg',
        alt: 'The Instrument Magus piano studio with a 49-key keyboard, computer-key labels, the lesson list and the next step shown',
        caption:
          'The piano studio maps the computer keyboard onto the keys and highlights the next note of the lesson. Each of the eight lessons steps through notes on the same keyboard.',
      },
      {
        src: '/case/instrument-magus-drums.jpg',
        alt: 'The Instrument Magus drum studio with a nine-piece kit and the lesson list',
        caption:
          'The drum studio draws all nine pieces with their keys on each pad. A tap or key plays the piece, and a metronome sits with the kit for keeping time.',
      },
    ],
  },
  {
    slug: 'inkroll',
    updated: '2026-12-24',
    title: 'Inkroll',
    kicker: 'Product build',
    year: '2026',
    role: 'Design, front-end and source pipeline',
    summary:
      'A mobile-first manhwa, manga and manhua reader that treats three sources as one library: MangaDex for the catalogue and chapters, MangaRead for backup chapters and series copies, and Mangapill to fill the English chapter numbers still missing. The reader is a long strip that remembers your display and quality choices, and every image is proxied so source URLs never reach the browser.',
    useCases: [
      'Reading a series in one vertical strip without missing chapters',
      'Opening a title whose MangaDex chapters are external or missing',
      'Switching between data saver and high quality on a phone',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'MangaDex API', 'MangaRead', 'Mangapill'],
    live: 'https://inkroll.whitecatdev.ca',
    liveLabel: 'inkroll.whitecatdev.ca',
    sourceNote: 'The repository is private, but I am happy to walk through the code on request.',
    cover: { src: '/projects/inkroll.jpg', alt: 'The Inkroll home page with the search box and the most-followed pick' },
    outcome:
      'Live at inkroll.whitecatdev.ca, with three source shelves, 416 pages of MangaDex browse and merged chapter lists that survive a missing backup source. A title whose MangaDex entries are external or absent, like Solo Leveling or Tower of God, still opens with readable chapters in the same reader, and the old inkroll-reader hostnames redirect here.',
    hindsight:
      'I would make the chapter-merge rules a single typed module before wiring the reader. Which source wins, how 10.1 and 10.2 cover chapter 10, and when Mangapill may touch a range are the questions every bug came back to, and they currently sit across three parsers. I would also give the three sources one shared client shape for timeouts, rate limits and failure states, so a slow backup is visibly skipped instead of quietly stretching a title page.',
    sections: [
      {
        title: 'Three sources, one chapter list',
        body:
          'MangaDex is the primary source for catalogue data and chapter images, and its readable chapters always win. MangaRead is searched by the MangaDex title, localized titles and alt titles, but a match must be exact after normalizing the title, slug or alt title, and adult genres are rejected. Its chapters are added only where MangaDex has no readable chapter for that number; external-only entries are replaced when a backup exists. Mangapill is used last, only for whole English chapter numbers still missing inside a range where MangaRead already supplied a fallback. Backup and gap chapters keep their source labels and open in the same reader.',
      },
      {
        title: 'A safety gate before any list',
        body:
          'Every browse query, home feed, title page and at-home request sends one rating allowlist: safe, suggestive and erotica. Parsed titles outside that set are dropped rather than filtered at render time, so they cannot leak in through a search result or a stale page. MangaRead and Mangapill chapters are only attached to a title that has already passed the gate. It is the kind of rule that is easy to state and hard to keep honest everywhere, so it lives in the client layer instead of in each screen.',
      },
      {
        title: 'Images stay behind the proxy',
        body:
          'Covers and chapter pages are served through Inkroll’s own image routes, never hotlinked. MangaDex covers go through `/api/cover/[id]`, MangaRead series covers through `/api/mangaread-cover/[slug]`, and pages through `/api/image/[chapterId]/[page]`, which chooses between the MangaDex at-home flow, the MangaRead backup and Mangapill gap pages. Source image URLs stay on the server, and the MangaRead and Mangapill parsers restrict pages to their own hosts. Image routes are cached at the CDN for a week and in the browser for a day, and Inkroll rehosts nothing.',
      },
      {
        title: 'A reader built for a phone',
        body:
          'The reader opens as a vertical long strip, with a page-by-page option that fits each page to the screen width so tall webtoon pages stay readable. Arrow keys turn pages and move to the previous or next chapter at the ends, while Up, Down, PageUp, PageDown and Space scroll a tall page. A chapter drawer lists every readable chapter in the current language, grouped by scanlation group, and the header rule tracks progress through the chapter. Display mode and Data saver or High quality are saved in localStorage, and a failed page shows a retry instead of a blank gap.',
      },
      {
        title: 'Staying inside the source limits',
        body:
          'MangaDex requests pass through a shared limiter at about 4.5 requests per second with a descriptive User-Agent; MangaRead and Mangapill get their own slower limiters and long caches. At-home URLs are cached for four minutes with in-flight request deduplication, so a page turn does not ask twice. A MangaRead or Mangapill outage only removes the backup chapters; the MangaDex page and reader keep working. Browse stops at 416 pages because MangaDex caps offset plus limit at 10,000 results, and a title page shows the newest 200 MangaDex entries behind a Show more control.',
      },
    ],
    shots: [
      {
        src: '/case/inkroll-title.jpg',
        alt: 'The Inkroll title page for Solo Leveling with cover, metadata, Start reading and synopsis',
        caption:
          'A title page merges what MangaDex knows with readable backup chapters. Solo Leveling lists external releases on MangaDex, so Inkroll draws its readable chapters from MangaRead and keeps the same layout as a fully hosted title.',
      },
    ],
  },
  {
    slug: 'looking-glass',
    updated: '2026-12-24',
    title: 'Looking Glass',
    kicker: 'Product build',
    year: '2026',
    role: 'Design, front-end and data pipeline',
    summary:
      'A streaming catalogue for films, series and anime built around three stores: a baked catalogue for instant starts, a Turso/libSQL cache for title detail and search, and TMDB for anything new. The watch page puts ten sources behind one player, keeps your place in localStorage and resumes where you stopped, with no account to make.',
    useCases: [
      'Browsing new films, series and anime from one catalogue',
      'Picking up a film or episode where you left off',
      'Trying another player source when one is slow or blocked',
    ],
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Turso (libSQL)', 'TMDB', 'AniList'],
    live: 'https://lookingglass.whitecatdev.ca',
    liveLabel: 'lookingglass.whitecatdev.ca',
    sourceNote: 'The repository is private, but I am happy to walk through the code on request.',
    cover: { src: '/projects/looking-glass.jpg', alt: 'The Looking Glass home page with the featured hero carousel' },
    outcome:
      'Live at lookingglass.whitecatdev.ca, with the home hero, shelves, search and title pages rendering from the baked catalogue even when TMDB is slow or the Turso credentials are absent. The player falls back to the next source once if Anthra stays silent for fourteen seconds, and progress carries across visits without an account. The old looking-glass-stream hostnames redirect here.',
    hindsight:
      'The provider table is the part I would split first. Each source has its own event shape, resume parameter and sandbox tolerance, and keeping those in one place is what makes a new source safe, but it also makes that file where every playback bug lands. I would write a small adapter contract and test each provider’s messages separately. I would also bake original names into the local catalogue from the start, so a title page does not need one TMDB round-trip to fill in a field the cache should already have.',
    sections: [
      {
        title: 'A baked catalogue with a live fallback',
        body:
          '`data/catalog.json` is built ahead of time from TMDB and AniList, so the home page, shelves and search have something real to show before any network call. A title is read local first, then from the Turso cache, then live from TMDB. Baked titles with a TMDB id still get the live detail so cast and country can link out, an anime that turns out to be a film tries the other TMDB route before giving up, and a missing database never breaks a page: cache reads and writes simply fail soft.',
      },
      {
        title: 'Search that survives original titles',
        body:
          'Search runs two queries in parallel: a Turso full-text search over prefix-matched tokens, and a live TMDB search. Results are merged by kind and TMDB id, and when the index row has no artwork or year, the TMDB copy fills it in. The index stores original-language names, so a search for a title like Solo Leveling can match under its Japanese name, and the merged list brings the English title back. Without Turso the page still answers from TMDB and the baked catalogue, with fewer results.',
      },
      {
        title: 'Ten sources behind one player',
        body:
          '`lib/embed.ts` is a provider table, not a pile of if-statements. Anthra is the default, with VidLink, VidFast, Vidy, VidRift, VidSrc, Flicky, VidRock, Vidly and VidBolt as alternatives. Each entry owns its URL shape, which resume parameter it accepts (`t`, `startAt` or `progress`), whether it reports progress, and whether it tolerates a sandbox. The player uses the site’s glass-blue accent across sources that accept a colour, and every film and series route is built from TMDB ids while anime falls back to AniList ids when needed.',
      },
      {
        title: 'Progress that resumes without an account',
        body:
          'The watch page listens for player messages, but only from a known provider origin and only after matching the event shape that provider uses: Anthra has its own versioned protocol, while VidLink, VidFast, Vidy and Vidly send wrapped or bare player events. Player-supplied resume values are ignored in favour of Looking Glass’s own saved position. Progress is written to localStorage after five seconds of movement, capped at forty entries, cleared when an episode ends, and resumed only when it is past fifteen seconds and before ninety-eight percent. Lights out dims the page around the player and Escape brings it back.',
      },
      {
        title: 'A fallback, and a home that gets out of the way',
        body:
          'If Anthra stays silent for fourteen seconds, the page moves to the next source once, recording the attempt in sessionStorage so it cannot loop. Chrome that refuses a sandbox runs without one; sources that accept it get a frame without allow-popups or top navigation, so an ad script cannot open a tab or move the page. Upstairs, the hero holds each slide for nine seconds, stops entirely when off screen or when reduced motion is requested, pauses on hover or focus, and preloads the next backdrop at 1280px. A service worker registers after first paint for the offline page and install prompt.',
      },
    ],
    shots: [
      {
        src: '/case/looking-glass-title.jpg',
        alt: 'The Looking Glass title page for Avengers: Doomsday with backdrop, poster, metadata, cast and Play film',
        caption:
          'A title page puts the backdrop, logo, match score, cast and country in one column over the artwork, and gives the player the same TMDB id it already has.',
      },
    ],
  },
  {
    slug: 'living-in-bible',
    updated: '2026-12-29',
    title: 'LIB: Living in Bible',
    kicker: 'Product build',
    year: '2026',
    role: 'Design, front-end and back-end',
    summary:
      'A daily Bible PWA: all 31,102 verses of the King James text bundled for offline reading and search, five reading plans, ten devotionals, prayer, a journal, and a reader that can speak a chapter aloud. It is usable as a guest, and it syncs once you make an account.',
    useCases: [
      'A chapter a day with a streak that survives a closed tab',
      'Studying offline, since the whole KJV ships with the app',
      'Keeping highlights, notes, prayers and a journal in one library',
    ],
    stack: ['Vite', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Express', 'Supabase'],
    live: 'https://lib.whitecatdev.ca',
    liveLabel: 'lib.whitecatdev.ca',
    sourceNote: 'The repository is private, but I am happy to walk through the code on request.',
    cover: { src: '/projects/lib.jpg', alt: 'The LIB home screen with the verse of the day and reading streak' },
    outcome:
      'Live at lib.whitecatdev.ca and installable from the browser: the reader, search, plans and devotions work as a guest with no account and no network, and a free account adds synced highlights, notes and prayers. Licensed translations sit behind the server, so the key they depend on never reaches the browser.',
    hindsight:
      'I would build the licensed-translation cache and its per-IP ceiling before the last two translations, because the forty-requests-an-hour limit is what decides how much of the NIV a visitor can actually read. I would also make the verse action sheet a single component from the start, since highlight, note, bookmark, copy and share each reopened the same popover, and to design the plans screen around a resumed day rather than a list of plans, which is the state most people come back in.',
    sections: [
      {
        title: 'The whole King James text, offline',
        body:
          'The reader gets 66 books and 1,189 chapters from a single bundled JSON file: 31,102 verses, shipped with the app rather than fetched. That one decision is what makes the rest possible: the service worker caches the app shell and the pages you have opened, so a chapter read on the train is still there in a tunnel, and full-text search runs locally instead of against an API. Other public-domain translations (WEB, ASV, BBE, Darby, OEB) are fetched from bible-api.com and cached by the worker, and a failed request falls back to the offline KJV rather than to an error page.',
      },
      {
        title: 'A reader built for one thumb',
        body:
          'Every verse is a target: tap it and a sheet offers six highlight colours, a bookmark, a note, copy and share. Text size is adjustable without reflowing the page around it, and a goal verse range can be focused, so a plan reading opens on the passage instead of the whole chapter. The Listen control reads the chapter through the Web Speech API, highlighting each verse as it goes, with previous, next, pause and a speed control. A translation switch sits above the text, and licensed chapters carry the publisher’s copyright line underneath them, as the licence requires.',
      },
      {
        title: 'Plans and devotions that finish',
        body:
          'Five plans run from seven days to twenty-one, each with day-by-day passages and a short teaching focus, and progress is saved per plan, so the second day opens where the first left off. Ten original devotionals rotate by day of the year: Scripture, a reflection and a prayer, about four minutes. The same day-of-year rule picks the verse of the day. A reading streak counts the days in a row something was opened, which is the smallest nudge the app could make and the only one it makes.',
      },
      {
        title: 'Search that understands a reference',
        body:
          'Search covers the whole KJV, plus a set of curated topics for when you know the feeling rather than the book: anxiety, hope, grief and the like. It also parses references: `john 3:16`, `1 cor 13:4-7` and `rom 8` jump straight to the passage, ranges included, so the fastest way into the text is typing what you already know. Everything saved lands in one Library screen instead of five menus: highlights, bookmarks, notes, journal entries, open and answered prayers with their praise notes.',
      },
      {
        title: 'Guest first, accounts second',
        body:
          'Nothing is required to use the app. As a guest, reading, plans, devotions and search work with the library stored in the browser; creating an account moves the same data into Supabase under row-level security scoped to `auth.uid()`. Sign-up sends its own confirmation link through Nodemailer and a Gmail app password rather than leaving that to Supabase, and on a machine without mail configured the link is printed in the API terminal and shown on the verify screen, so the flow stays testable. On Vercel the filesystem is read-only, which is why accounts need Supabase; locally they fall back to a JSON file.',
      },
      {
        title: 'Licensed translations stay on the server',
        body:
          'NIV, NKJV and NLT are copyrighted, so they arrive through API.Bible with the key held server-side. The browser only ever calls `/api/bible/versions` and `/api/bible/chapter`. Licensed chapters are cached for seven days as the terms require, uncached requests are capped per IP per hour and answered with a 429 and a retry time past the ceiling, and the deployment can trust a proxy’s forwarded address when it sits behind one. It is the part of the build where the licence, not the layout, set the design.',
      },
    ],
    shots: [
      {
        src: '/case/lib-reader.jpg',
        alt: 'The reader on John 1 with the translation switch, text-size controls and Listen',
        caption:
          'A chapter is one column of verse targets. The translation switch, text size and Listen sit above the text, and every verse opens highlight, bookmark, note, copy and share.',
      },
      {
        src: '/case/lib-plans.jpg',
        alt: 'Five reading plans shown as coloured cards with their lengths',
        caption:
          'Five plans from seven to twenty-one days, each with its own teaching focus and progress that resumes on the day it stopped.',
      },
      {
        src: '/case/lib-devotions.jpg',
        alt: 'The devotions page with today’s devotion and the archive below it',
        caption:
          'Ten original devotionals rotate by day of the year: Scripture, a reflection and a prayer. The archive sits one scroll below today’s reading.',
      },
    ],
  },
  {
    slug: 'food-trip',
    updated: '2026-12-13',
    title: 'Food Trip',
    kicker: 'Product build',
    year: '2026',
    role: 'Design, front-end and back-end',
    summary:
      'A weekly meal planner that takes the deciding out of dinner: a week built from your filters, one grocery list sorted by aisle, a cook mode for the phone on the counter, and four AI features on Groq that only ever work from Food Trip’s own recipe library.',
    useCases: [
      'Planning a week of dinners from one set of filters',
      'Shopping a list that is already sorted by aisle',
      'Cooking from the phone on the counter in cook mode',
    ],
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Supabase', 'Groq'],
    live: 'https://food-trip-ai.vercel.app',
    liveLabel: 'food-trip-ai.vercel.app',
    sourceNote: 'The repository is private, but I am happy to walk through the code on request.',
    cover: { src: '/projects/foodtrip.jpg', alt: 'The Food Trip home page' },
    outcome:
      'Live at food-trip-ai.vercel.app, with the whole non-AI half usable without an account or a key: preferences, the planner, the derived grocery list and cook mode. The AI routes are quota-limited per account rather than open-ended, so the demo can stay up without an unpredictable bill.',
    hindsight:
      'I would build the recipe record and the grocery derivation before the planner screens. Every AI feature leans on ingredient data being clean, and I ended up reshaping the schema after the scale-by-household maths landed. I would also show the pantry subtraction per ingredient line, because “why is this not on my list” was the question I kept asking while testing.',
    sections: [
      {
        title: 'A week built from filters, not from scratch',
        body:
          'A plan is seven days of breakfast, lunch and dinner, but you never fill it slot by slot. Household size, the diets that apply, a cook-time ceiling and the ingredients you refuse to eat are stored once on the preferences page, and the planner assembles a week from the library using only meals that survive those filters. Autofill, per-slot reassignment, clearing a slot and copying last week sit on top of that as small tools rather than as the main event. Leftovers are a first-class answer: marking a meal as leftovers reuses the previous night instead of sending you shopping again.',
      },
      {
        title: 'One list, merged and sorted by aisle',
        body:
          'The grocery page is derived, never typed. It walks the whole week, merges the same ingredient across recipes, scales every quantity to the household size and subtracts what the pantry page says is already in the cupboard. Rows are grouped in aisle order (produce, dairy, dry goods) because a list you shop in the order of the shop is a list you finish, and ticks persist so a mid-trip refresh does not lose your place. Metric and imperial are converted at render time from one stored quantity, so switching units never edits the plan.',
      },
      {
        title: 'Four AI features, each with a fence around it',
        body:
          'Groq does four jobs behind four routes: build a week from the filters, propose three alternatives for one slot, write a recipe from what is in the pantry, and turn a recipe URL into a library entry. Cheap work goes to `openai/gpt-oss-20b`, full weeks and URL extraction to `openai/gpt-oss-120b`, and `qwen/qwen3.8-27b` takes over when either is throttled. Each prompt carries part of Food Trip’s own catalogue, so the model is choosing from real recipes with real ingredient lists instead of inventing dishes that would not survive the grocery page. The guardrails matter more than the prompts: per-account daily call and token limits, a per-feature quota, a twelve-hour response cache, a fallback model when the first is busy, and honest errors: 503 when the key is missing, 429 when a limit is hit. Without a key every non-AI feature still works.',
      },
      {
        title: 'Cook mode is a screen, not a printout',
        body:
          'Cook mode shows one step at a time with the quantities scaled to the table, reads timers out of the step text, keeps the screen awake while you work, lets you tick ingredients off as they go in and moves with the keyboard. A service worker caches the pages you have opened plus a dedicated offline page, and the manifest makes the whole thing installable, which is the difference between a recipe site and something you actually use with wet hands. The recipe page itself is the unit everything else is built from: ingredients, numbered method and an estimated nutrition panel per serving.',
      },
      {
        title: 'Nothing leaves the browser until you sign in',
        body:
          'Without an account the plan, the pantry and the templates live in localStorage and are never sent anywhere. Signing in is a Supabase magic link, and plans then sync to your own row under row-level security, which is what the paid tier actually buys. A shared week is encoded into the URL, so a link can be read by anyone without an account. The Sunday email is a cron route guarded by a bearer secret and sent through Resend, and Stripe checkout with a webhook is wired but optional: if billing is not configured the upgrade button says so plainly instead of failing.',
      },
    ],
    shots: [
      {
        src: '/case/foodtrip-home.jpg',
        alt: 'The Food Trip home page with the hero heading and recipe cards',
        caption:
          'The home page states the one promise the app keeps, a week of dinners planned from your filters, and describes the four AI features next to the plan they feed.',
      },
      {
        src: '/case/foodtrip-recipe.jpg',
        alt: 'A Food Trip recipe page with ingredients and numbered method',
        caption:
          'Every recipe is a real record: ingredients that scale by serving, a numbered method, aisle data and estimated nutrition. Adding it to a week puts each ingredient on the list automatically.',
      },
    ],
  },
  {
    slug: 'everly-wedding-planner',
    updated: '2026-12-29',
    title: 'Everly Wedding Planner',
    kicker: 'Product build',
    year: '2026',
    role: 'Design, front-end and back-end',
    summary:
      'A wedding planner that keeps the whole wedding in one place: budget, guest replies, seating, suppliers, checklist and the wedding-day run sheet. Free in the private beta (50 accounts), CA$10 once after the beta; guests reply without an account, and an assistant reads the plan before it answers.',
    useCases: [
      'Budget, guest replies, seating and suppliers on one plan',
      'Guests answering for their party without an account',
      'Printing the run sheet and invitations from the same data',
    ],
    stack: ['Next.js App Router', 'TypeScript', 'MongoDB', 'Tailwind CSS 4', 'Gemini', 'Stripe', 'Turnstile'],
    live: 'https://everly.whitecatdev.ca',
    liveLabel: 'everly.whitecatdev.ca',
    sourceNote: 'The repository is private, but I am happy to walk through the code on request.',
    cover: { src: '/projects/everly.jpg', alt: 'The Everly landing page' },
    outcome:
      'A capped private beta: free while the fifty places last, then CA$10 once, with a waitlist that takes over when the last place is taken. Live at everly.whitecatdev.ca. Budget, replies, seating and the run sheet all resolve against one plan, and a guest can answer for their party without an account.',
    hindsight:
      'The eleven tabs each grew their own fields, so the plan document now carries data that only one view reads. A second pass would group the fields by the question they answer and delete the ones nothing reads. I would also cache the assistant brief: assembling it on every message is the expensive part, and it changes far less often than the questions do.',
    sections: [
      {
        title: 'One plan object, eleven views',
        body:
          'Every tab reads and writes a single plan document: overview, budget, guests, seating, suppliers, checklist, wedding day, details, honeymoon, assistant, share. The numbers that matter are derived in one place: cost per head comes from the budget split and the confirmed guest count, committed spending comes from the budget lines, and overdue tasks come from the checklist and the wedding date. Tabs can disagree about layout, not about arithmetic.',
      },
      {
        title: 'An assistant that can see the plan',
        body:
          'The assistant is not a chat window bolted to the side. Before a question is answered, a brief is assembled from the plan: what is committed against the budget, which invitations are still unanswered, what is due next. That brief is what Gemini reasons over. A lightweight Gemini model answers first and a Gemma model takes over if it fails, so a spent quota still gets the couple a reply. The reply talks about this couple’s wedding, using their own numbers, instead of generic planning advice.',
      },
      {
        title: 'Guests reply without an account',
        body:
          'Owners share a link; each guest gets a reply token and answers for their own party, so an eighty-guest list never needs eighty sign-ups. Lists can be pasted in or imported from a CSV, and everything guests type is sanitised before it lands in the plan, so the couple’s data stays theirs and the reply page never sees the budget.',
      },
      {
        title: 'A beta with a queue',
        body:
          'The plan is capped at fifty free accounts, and the site shows how many places remain. When the last one is taken it switches to a waitlist rather than quietly degrading. After the beta, access is CA$10 once through Stripe checkout; donations also run through Stripe checkout, and Turnstile guards the public forms. Accounts keep login, recovery codes and a guarded plan route so a returning couple lands back where they left off.',
      },
      {
        title: 'Printed matter from the same data',
        body:
          'The invitation card, the print-friendly run sheet and the QR code that links to the invitation are generated from the plan itself, with six colour palettes and an optional custom heading. Change a detail in the app and the card follows. There is no second copy of the wedding to keep in sync.',
      },
    ],
    shots: [
      {
        src: '/case/everly-tabs.jpg',
        alt: 'The eleven planning tabs laid out as cards',
        caption:
          'Each tab is a view over the same plan: the guest count feeds the cost per head, and suppliers feed the budget rather than sitting beside it.',
      },
      {
        src: '/case/everly-plan.jpg',
        alt: 'The create-a-plan form asking for two names and a date',
        caption:
          'Starting a plan asks only for two names and a date. The budget split and the 45-day checklist are derived from that, so the first screen is not a form of thirty fields.',
      },
    ],
  },
  {
    slug: 'safety-sparkle',
    updated: '2026-12-13',
    title: 'Safety, Sparkle & Green',
    kicker: 'Client build',
    year: '2026',
    role: 'Design, front-end and back-end',
    summary:
      'A booking site for a Scarborough cleaning company: priced services, a two-minute request form, and an admin dashboard that runs the week, with bookings in MongoDB and email confirmations that stay optional.',
    useCases: [
      'Pricing a clean from the catalogue before booking',
      'The office moving a job from request to completed',
      'A customer keeping the arrival window in their inbox',
    ],
    stack: ['Next.js 15', 'TypeScript', 'Tailwind CSS 4', 'MongoDB', 'Resend', 'Zod'],
    live: 'https://www.ssghouseservices.ca',
    liveLabel: 'ssghouseservices.ca',
    sourceNote: 'The repository is private, but I am happy to walk through the code on request.',
    cover: { src: '/projects/safety-sparkle.jpg', alt: 'The Safety, Sparkle & Green landing page' },
    outcome:
      'Live for the client at ssghouseservices.ca and taking real bookings: an estimate from the service catalogue, a confirmation email with an arrival window, and a dashboard that moves a job through its statuses. One identifier, the document id, covers both the database and the customer’s reference.',
    hindsight:
      'One admin account held in environment variables suited the size of the job, but it turns adding a second staff member into a redeploy instead of a click. I would put the team in a collection now, keeping the same signed-cookie session. The mail templates also deserve a preview screen, because the confirmation email is the only part of the site a customer keeps.',
    sections: [
      {
        title: 'One page that does three jobs',
        body:
          'The landing page has to sell the service, list it with prices and take the booking, without turning into three sites. Prices come from a single service catalogue with a base price, per-bedroom and per-bathroom rates and a duration; the estimate the customer sees is calculated from those numbers, so a quote can never drift from the menu above it.',
      },
      {
        title: 'The reference is the primary key',
        body:
          'Each booking’s document id doubles as the customer-facing reference (SS-7K4QDA), so there is one identifier everywhere instead of a database id plus a reference that can fall out of step. MongoDB guarantees uniqueness, a duplicate-key retry covers the rare collision, and indexes on the date and status fields are created on first connect rather than in a migration nobody runs.',
      },
      {
        title: 'A dashboard that runs the week',
        body:
          'The team signs in to a bookings list with status filters and a week-by-week schedule. Moving a booking between pending, scheduled, completed, declined and cancelled emails the customer the new date and arrival window, keeps a reschedule history capped at the last twenty changes, and locks the date once a job is closed, enforced in the form and again on the server.',
      },
      {
        title: 'No user table',
        body:
          'There is one admin account and an optional read-only member, both configured by environment variables: scrypt password hashes, a signed session cookie, and roles decided by which variable an address lives in. Revoking someone is an edit in Vercel, not a database migration, and every request re-checks the session instead of trusting a long-lived token.',
      },
      {
        title: 'Proof it works after deploy',
        body:
          'A health endpoint pings the database, validates the mail key and says exactly what is missing; a preflight script checks the environment before you deploy; a smoke test books a job against the live site, confirms it reaches the dashboard and deletes it again. Turnstile is wired so a missing key can never block a real booking.',
      },
    ],
    shots: [
      {
        src: '/case/ssg-services.jpg',
        alt: 'Six cleaning services with prices and what is included',
        caption:
          'Services, prices and inclusions come from the catalogue the team edits in the dashboard, so what customers read here is what the booking form quotes.',
      },
      {
        src: '/case/ssg-booking.jpg',
        alt: 'The booking form with an estimated quote',
        caption:
          'The request form prices the job from the same catalogue and confirms the estimate before anything is sent. No account, no payment up front.',
      },
    ],
  },
  {
    slug: 'white-cat-v2',
    updated: '2026-12-29',
    title: 'White Cat Developer v2',
    kicker: 'Site rebuild',
    year: '2023',
    role: 'Design and front-end',
    summary:
      'The second version of this site: a pale-teal, sidebar-led single page where the navigation never scrolls away, a cat mark in the corner, and one button that flips the whole palette.',
    useCases: [
      'A hiring manager reading the CV and projects on one page',
      'Opening the site in whichever palette you left it in',
      'A record of where the cat mark and the name started',
    ],
    stack: ['React', 'Vite', 'JavaScript', 'CSS'],
    cover: { src: '/projects/v2.jpg', alt: 'The v2 home screen: teal sidebar and welcome heading' },
    outcome:
      'A working single page that stayed live for a couple of years: fixed rail, a palette toggle remembered in localStorage, projects and CV on one screen. It is the version that settled the White Cat Dev name and the cat mark this site still uses. The old demo is paused, so the screenshots are its record now.',
    hindsight:
      'I would drop the rail on small screens instead of shrinking it, and give every section a real URL rather than an anchor. Sending someone a link to the projects should not land them back at the top. The palette should follow prefers-color-scheme first and treat the toggle as an override.',
    legacy: {
      title: 'Redesigned as the site you are reading (2026)',
      note: 'The teal rail, the single page and the script-built React app were replaced by this Next.js portfolio. The name, the cat mark and the one-button palette switch are what carried over.',
      href: '/',
    },
    sections: [
      {
        title: 'A sidebar instead of a menu bar',
        body:
          'Navigation sits in a fixed left rail: the cat mark at the top, then Home, About, Skill and Project. The right pane holds the content and swaps what it shows. Nothing competes with the heading, which is the whole screen: “Welcome to White Cat Developer’s Den”, a one-line subtitle and a single Contact Me button. A traditional top bar would have eaten the space that made that opening feel calm.',
      },
      {
        title: 'One button for the lights',
        body:
          'A single toggle in the bottom-left corner of the rail flips a small set of colour variables between the pale teal day palette and its navy counterpart, and writes the choice to localStorage. On the next visit the app reads it back when it initialises, so the site opens in whichever mode you left it in. No theme library, no flash of the wrong palette, and one control instead of a settings menu.',
      },
      {
        title: 'Where the cat came from',
        body:
          'This was the first version to call the site White Cat Dev and to put the cat mark on the brand rather than a photo of me. It also carried a fuller CV than v1 (Fligno, the Finpay and Kwikpay era), plus the corporate projects, education and skills. The current site keeps the monogram and the name; the sidebar and the teal did not survive, but the idea of a single page with nowhere to get lost did.',
      },
    ],
    shots: [
      {
        src: '/case/v2-home.jpg',
        alt: 'The v2 home screen with the fixed teal sidebar',
        caption:
          'The rail holds the cat mark and four destinations; the right pane holds one heading, one subtitle and one button. Nothing else competes with the opening screen.',
      },
      {
        src: '/case/v2-projects.jpg',
        alt: 'The projects list in v2, each card opening a live site',
        caption:
          'Projects were part of the same page rather than a route of their own. The work sat beside the about and skills sections, one click from the rail.',
      },
    ],
  },
  {
    slug: 'escuela-de-sto-rosario',
    updated: '2026-12-29',
    title: 'Escuela de Sto. Rosario',
    kicker: 'School site build',
    year: '2022',
    role: 'Front-end, routing and portal UI',
    summary:
      'A school website with admissions, programmes and two portals: a parent-facing enquiry funnel on a Firebase database, and an admin grid that reads every enquiry back.',
    useCases: [
      'A parent enquiring and enrolling from one form',
      'The office reading every enquiry and enrollee in a grid',
      'A teacher signing in through Auth0 to the portal',
    ],
    stack: ['React', 'React Router', 'Material UI', 'React-Bootstrap', 'Auth0', 'Firebase Realtime DB'],
    source: 'https://github.com/mark123jesper/react-school-web-app',
    cover: { src: '/projects/escuela.jpg', alt: 'The school landing page with enrolment announcements' },
    outcome:
      'A school site: public admissions pages, an enquiry and admission funnel writing to Firebase, and a teacher portal reading both lists back in data grids, with no server to maintain and no account needed for a parent.',
    hindsight:
      'The student portal’s front-end-only login is the thing I would remove before calling this finished: an admin view over every family’s enquiry needs a server-side check, so both portals would sit behind Auth0 with one role table. I would also move the Firebase reads behind a small API route, so the dashboard stops knowing the database’s shape.',
    sections: [
      {
        title: 'A site with two front doors',
        body:
          'Parents get the public pages: home, about, the preschool gallery, programmes and admission. Staff get a teacher portal, students get their own. Routes switch through a TransitionGroup fade, and a ScrollToTop component resets the window on every navigation. Small things, but without them a long admissions page left you halfway down the next screen with no explanation.',
      },
      {
        title: 'Real data, no server of its own',
        body:
          'The contact form writes to an inquiry list and the admission form to an enrollee list, both in Firebase’s Realtime Database, called through its plain JSON endpoints rather than the SDK. The teacher portal fetches both lists, turns the objects into rows and shows them in Material UI data grids behind tabs, so the office sees enquiries and enrolments without anyone maintaining a backend.',
      },
      {
        title: 'Two kinds of sign-in, one lesson',
        body:
          'The teacher portal goes through Auth0 with a redirect back to /teacher-portal. The student portal is a front-end demo: a form that flips a boolean and shows the student dashboard, with no server check behind it. It was fine for a prototype, but an admin screen that can read every family’s enquiry is exactly the wrong place for a demo login. That is the habit I took into later builds, where the session is checked again on every request.',
      },
    ],
    shots: [
      {
        src: '/case/escuela-home.jpg',
        alt: 'The school home page with its announcement carousel',
        caption:
          'The public front door: a carousel for enrolment announcements, then the sections parents actually came for: about, preschool, programmes and contact.',
      },
      {
        src: '/case/escuela-about.jpg',
        alt: 'The About page with the school history and mission',
        caption:
          'Inner pages are their own routes rather than scroll targets, so a parent can be sent straight to the admissions information and land in the right place.',
      },
    ],
  },
  {
    slug: 'mern-memories',
    updated: '2026-12-29',
    title: 'Mern Memories',
    kicker: 'Learning build',
    year: '2022',
    role: 'Full-stack',
    summary:
      'A social feed of photo memories (posts, tags, likes and editing) built to learn the MERN stack end to end, from the Mongoose schema to the Redux store.',
    useCases: [
      'Posting a memory with a photo and tags',
      'Liking and editing what is already on the feed',
      'A worked example of the whole MERN request path',
    ],
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'Redux', 'Material UI'],
    source: 'https://github.com/mark123jesper/mern_mermories',
    cover: { src: '/projects/memories.jpg', alt: 'The memories feed with a create form above it' },
    outcome:
      'A complete MERN exercise: sign-up, sign-in, create, edit, delete, like and search, with the Express routes, the JWT middleware and the Redux store forming one request path instead of separate tutorials.',
    hindsight:
      'Base64 images inside the document were fine for a demo and wrong for anything real. Uploads belong in object storage with a URL on the schema. The middleware that guesses the token type from its length is the other shortcut I would replace: name the issuer on the request and verify each kind properly.',
    sections: [
      {
        title: 'One schema, the whole feed',
        body:
          'A memory is a title, a message, a creator, a list of tags, a base64 image and a list of user ids that liked it, all in one Mongoose model. The Express routes follow the data: list everything in public, then create, edit, delete and like behind an auth middleware. Likes are stored as ids rather than a counter, so the same person cannot like a post twice and the number is always a length, never a number that can drift.',
      },
      {
        title: 'Two tokens, one middleware',
        body:
          'Sign-in issues a JWT signed with a secret, and the client can also sign in with Google through react-google-login. Rather than two middleware paths, the auth file looks at the token: short means my own JWT and it verifies the signature, long means a Google ID token and it decodes the subject instead. It worked, and it taught me why relying on token length is a shortcut. Today I would name the issuer in the request and verify each one properly.',
      },
      {
        title: 'State kept in one place',
        body:
          'The client is split into api, actions, reducers and components, with Redux and redux-thunk handling every fetch, so the feed, the edit form and the like button all read the same store. Material UI cards and a moment-formatted timestamp do the presentation. Half the value of the project was the folder structure: learning where a request belongs before writing it.',
      },
    ],
    shots: [
      {
        src: '/case/memories-auth.jpg',
        alt: 'The sign-in card with email and Google options',
        caption:
          'One auth screen covers both token types: an email and password form for the app’s own JWT, and a Google button that returns an ID token to the same middleware.',
      },
      {
        src: '/case/memories-signup.jpg',
        alt: 'The sign-up form asking for a name, email and password',
        caption:
          'Registration collects the name that appears on every card the person posts. Likes are stored as user ids, so the count is always the length of that list.',
      },
    ],
  },
  {
    slug: 'digilife-magazine',
    updated: '2026-12-13',
    title: 'DigiLife Magazine',
    kicker: 'First KodeGo build',
    year: '2021',
    role: 'Design and front-end',
    summary:
      'My first project at KodeGo: a magazine and digital-services site in plain HTML, CSS and JavaScript, with a page per section and a page per writer.',
    useCases: [
      'Reading one section (business, lifestyle, sports) on its own page',
      'Finding a writer and the pieces they filed',
      'Opening the folder and having the site work, no build step',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://mark123jesper.github.io/digi-life-magazine/',
    liveLabel: 'mark123jesper.github.io/digi-life-magazine',
    source: 'https://github.com/mark123jesper/digi-life-magazine',
    cover: { src: '/projects/digilife.jpg', alt: 'The DigiLife Magazine home page' },
    outcome:
      'Six section pages and three author pages, live on GitHub Pages, each section with its own stylesheet on top of a shared one and no build step anywhere. It was the first project I shipped end to end, and the first where I added pages nobody asked for because the site felt unfinished without them.',
    hindsight:
      'Six hand-copied headers are the lesson. One templating pass, even a static one, would have paid for itself the first time the navigation changed, and the section stylesheets bought less than they cost. I would also design the narrow layout first: the mobile version of each page was an afterthought here.',
    sections: [
      {
        title: 'Six pages, no build step',
        body:
          'Home, business, lifestyle, sports, about us and contact us are six separate HTML files sharing a main stylesheet and adding their own: business.css, lifestyle.css, sports.css. No framework, no bundler, no npm: the folder opens in a browser and works. Making the same navigation, footer and card rhythm behave across six files by hand is where I first felt the cost of repetition, and why componentisation made sense later.',
      },
      {
        title: 'A front page made of parts',
        body:
          'The home page is a masthead, a category dropdown, a social bar and a grid of article cards that drop into their sections. Categories that were not part of the assignment stayed as placeholders in the menu rather than pretending to be pages, and every section got its own accent so the sections read apart at a glance.',
      },
      {
        title: 'A page per writer',
        body:
          'The site had three authors, so it got three author pages (francis.html, mark.html and jonaadres.html), each with a short bio and a portrait. Nobody asked for them. They were the first time I built something because a site felt unfinished without it, which is roughly the instinct the rest of this portfolio runs on.',
      },
    ],
    shots: [
      {
        src: '/case/digilife-business.jpg',
        alt: 'The business section page with its article grid',
        caption:
          'Each section kept its own stylesheet on top of the shared one, so the business page could carry an accent and a card rhythm the sports page did not.',
      },
      {
        src: '/case/digilife-sports.jpg',
        alt: 'The sports section page',
        caption:
          'Six hand-built pages with the same masthead, dropdown and footer, and no build step between editing a file and seeing it in the browser.',
      },
    ],
  },
  {
    slug: 'dot-logix',
    updated: '2026-12-29',
    title: '(dot)Logix',
    kicker: 'Group build',
    year: '2021',
    role: 'Front-end and motion',
    summary:
      'A group build for a fictional web-development studio: a scroll-driven Bootstrap front end with a full-screen sidebar menu, a preloader and SASS partials compiled into one stylesheet.',
    useCases: [
      'A studio pitch: services, demos and articles in one scroll',
      'Sending a proposal from the slide-in panel',
      'A reference build for SASS partials and CSS transitions',
    ],
    stack: ['HTML', 'SASS', 'Bootstrap 5', 'jQuery', 'Swiper'],
    source: 'https://github.com/mark123jesper/dot-logix',
    cover: { src: '/projects/dotlogix.jpg', alt: 'The (dot)Logix studio home page' },
    outcome:
      'A fictional studio site with a scroll-driven entrance, a proposal panel that slides over the page and twelve SASS partials compiled into one stylesheet. It is the build where CSS transitions and a single linked file stopped being abstract advice.',
    hindsight:
      'Both the loader and the full-screen menu stand between a visitor and the content, and I would not make that trade twice: the loader goes, and the menu keeps a visible close control instead of relying on the same corner button that opened it. I would also compile the SASS in a real pipeline, with source maps, rather than through an editor plugin.',
    sections: [
      {
        title: 'A studio site with a big entrance',
        body:
          'The page opens on a loader, then hands over to a layout that animates in as you scroll: services, demos, articles, blogs, careers and contact, with a Swiper slider and a full-screen sidebar menu instead of a conventional navbar. Open and close are two small functions that set the sidebar width, which is either exactly right or a mess. There was no in-between, and that made it a good place to learn where CSS transitions earn their keep.',
      },
      {
        title: 'Twelve partials, one file to link',
        body:
          'The styles are SASS partials (navbar, sidebar, services, demos, blogs, articles, careers, contact, footer, loader, about and a video slider), compiled down to compiled-style.css, the only stylesheet the page loads. Splitting source by section and shipping one file is the habit I still use: the browser never waits on twelve requests, and the file you edit is still small.',
      },
      {
        title: 'The portfolio beside the studio',
        body:
          'A separate portfolio folder went in alongside the agency site (profile, about and contact pages with their own stylesheet and photography), because a design studio that cannot show work is not convincing. There is also a folder of abandoned pages, kept rather than deleted. The site itself is fictional; the practice of building the thing the page claims to be was not.',
      },
    ],
    shots: [
      {
        src: '/case/dotlogix-home.jpg',
        alt: 'The (dot)Logix landing screen with its video hero',
        caption:
          'The entrance is a full-bleed video slide behind the wordmark, with the “Request a Proposal” control pinned to the bottom-left corner instead of a conventional navbar.',
      },
      {
        src: '/case/dotlogix-menu.jpg',
        alt: 'The slide-in proposal panel with its project-type checkboxes',
        caption:
          'That corner control slides a panel over the page. The enquiry form lives inside the navigation rather than on a separate contact page.',
      },
    ],
  },
  {
    slug: 'chainlink',
    updated: '2026-12-13',
    title: 'Chainlink',
    kicker: 'First full-stack build',
    year: '2021',
    role: 'Full-stack',
    summary:
      'A blockchain forum and social app, my first Laravel and Vue build: questions, replies, categories, likes and notifications in MySQL, with replies updating live over Pusher.',
    useCases: [
      'Asking a question and getting answers in a category',
      'Liking a reply and watching it land in another browser',
      'Keeping notifications in an inbox instead of the thread',
    ],
    stack: ['Laravel', 'PHP', 'Vue 2', 'Vuetify', 'MySQL', 'JWT', 'Pusher'],
    source: 'https://github.com/mark123jesper/laravel-blog',
    sourceNote: 'There is no live link. The original database and API keys are long gone, so the repository is the record.',
    cover: { src: '/projects/chainlink.jpg', alt: 'The Chainlink forum interface' },
    outcome:
      'A working forum: questions, replies, categories, likes and notifications, with replies broadcast over Pusher and a JWT-guarded API. No deployment survived the years, but the migrations and the Vue app are still in the repository and still run locally, which is what this case study is built from.',
    hindsight:
      'A JWT in localStorage with a refresh endpoint is the first thing I would change: an httpOnly cookie keeps the token out of anything a script can read. I would also write the API tests before the screens, because the reply and like rules were the parts I broke most while building the interface.',
    sections: [
      {
        title: 'A forum with four tables that matter',
        body:
          'Questions, replies, categories and likes, plus the notifications table Laravel gives you. Resource routes cover questions, categories and replies, and two small endpoints handle like and unlike. The schema carries the rules: a reply belongs to a question and a user, a like belongs to a reply and a user, and a category groups questions. Getting those relationships right before writing a screen was the actual lesson of the project.',
      },
      {
        title: 'JWT instead of sessions',
        body:
          'Because the front end is a Vue app talking to a JSON API, auth runs on tymon/jwt-auth with signup, login, logout, refresh and me under /api/auth, rather than Laravel’s session guard. The Laravel side still serves the app: three catch-all web routes return the same view, so opening /question/some-slug directly or refreshing that page does not 404, which is the detail that makes a history-mode router feel like a real site.',
      },
      {
        title: 'Live replies, and the first inbox',
        body:
          'LikeEvent and DeleteReplyEvent implement ShouldBroadcast and go out over Pusher, so a like in one browser lands in another without a refresh, and a database notification feeds an inbox screen. Vue Router with Vuetify and a markdown editor handled the writing side. It is the project where the back end stopped being a mystery: routes, middleware, events and migrations all had to agree before anything worked.',
      },
    ],
    shots: [
      {
        src: '/case/chainlink-model.jpg',
        alt: 'A card listing Chainlink’s MySQL tables and its Vue front-end pieces',
        caption:
          'No deploy survived, so this is the build from the inside: the tables in database/migrations and the Vue, Vuetify, Pusher and JWT pieces in resources/js.',
      },
    ],
  },
  {
    slug: 'react-meetups',
    updated: '2026-12-29',
    title: 'React Meetups',
    kicker: 'Learning build',
    year: '2022',
    role: 'Front-end',
    summary:
      'A meetup CRUD prototype on React and React Router, with Firebase as a tiny JSON database and a favourites list kept in context.',
    useCases: [
      'Listing meetups and adding a new one',
      'Collecting favourites while browsing',
      'A smallest-possible CRUD exercise',
    ],
    stack: ['React', 'React Router', 'Firebase Realtime DB', 'CSS Modules'],
    source: 'https://github.com/mark123jesper/react-meetup',
    cover: { src: '/projects/meetups.jpg', alt: 'The React Meetups listing page' },
    outcome:
      'A small, complete CRUD app: list, add, favourite, with Firebase called as a plain REST endpoint and CSS modules per component. It is the project where routing and shared state clicked, in the smallest frame that could hold them.',
    hindsight:
      'Favourites that vanish on refresh were the point of the exercise, and also the first thing a visitor tries to keep. I would persist them in localStorage and leave the context as the API in front. Fetching the list on every mount would become one cached request, invalidated by the POST that adds a meetup.',
    sections: [
      {
        title: 'Three routes, one layout',
        body:
          'All meetups, new meetup and favourites share a Layout with a navigation bar that carries the count, and each component owns a CSS module rather than reaching into a global stylesheet. It is the smallest app in this portfolio, and the one that made routing click: the URL is the state, and a page that can be linked to is a page that can be refreshed.',
      },
      {
        title: 'Firebase as a JSON box',
        body:
          'Instead of pulling in the Firebase SDK, the app calls the Realtime Database’s REST endpoint for meetups.json: a GET that returns an object keyed by id, and a POST when a meetup is added. Mapping that object into an array with the key folded in as id is done in one place, and the list refetches when it mounts, so a new meetup is on screen without any cache to invalidate.',
      },
      {
        title: 'Favourites without a store',
        body:
          'Favourites live in a context: add, remove, check and a total, consumed by the nav badge and the cards. No Redux, no persistence, no accounts. Refresh the page and the list is empty again. That was the point of the exercise, and the honest limit of it: a context is a fine place for a list you can afford to lose.',
      },
    ],
    shots: [
      {
        src: '/case/meetups-home.jpg',
        alt: 'The All Meetups listing with an Add to Favorites button on each card',
        caption:
          'The list is fetched from a single Firebase endpoint when the page mounts. There is no store to invalidate, and a new meetup is on screen after a refresh.',
      },
      {
        src: '/case/meetups-new.jpg',
        alt: 'The New Meetup form with title, image, address and description fields',
        caption:
          'Adding a meetup posts to the same endpoint and navigates back to the list. The favourites count in the nav is the only shared state in the app.',
      },
    ],
  },
  {
    slug: 'mark-bit',
    updated: '2026-12-30',
    title: 'Mark.bit',
    kicker: 'First portfolio',
    year: '2021',
    role: 'Design and front-end',
    summary:
      'My first portfolio: a terminal-green single page with a typewriter heading, Bootstrap scrollspy navigation pinned to the bottom edge, and a preloader in front of it all.',
    useCases: [
      'A first portfolio that showed the work in one scroll',
      'Reaching skills, projects and contact from the prompt line',
      'The reference list every later version started from',
    ],
    stack: ['HTML', 'CSS', 'Bootstrap 5', 'jQuery'],
    source: 'https://github.com/mark123jesper/mark123jesper-v1',
    cover: { src: '/projects/markbit.jpg', alt: 'The Mark.bit home screen in green on black' },
    outcome:
      'The first portfolio: a terminal-green single page with a typewriter heading, scrollspy navigation pinned to the bottom edge and the project-card shape this site still uses. It is where the name, the colour discipline and the habit of keeping references started.',
    hindsight:
      'The loader and the typewriter both stand between a visitor and the work. I would keep the typewriter as a flourish and delete the loader. I would also write the project copy as outcomes rather than feature lists. That difference is most of the distance between this version and the current one.',
    legacy: {
      title: 'Rebuilt twice: White Cat v2 (2023), then this site (2026)',
      note: 'The terminal-green page became a teal React app, and that app became the portfolio you are reading. The project-card shape and the running list of references survived both rebuilds.',
      href: '/work/white-cat-v2',
    },
    sections: [
      {
        title: 'A portfolio that looked like a terminal',
        body:
          'Green on near-black, a monospaced face, a prompt line reading `<mark.bit>` across the bottom with the navigation: Top, About Me, Skills, Projects, Contact. Bootstrap’s scrollspy set body data attributes, so the active item followed the page as you read. Choosing a look that was not a template was the first design decision of the site, and the reason it still reads as mine.',
      },
      {
        title: 'A typewriter and a loader',
        body:
          'The heading types and deletes a rotating list of phrases one character at a time, with the cursor sitting at the end of the line. A small TxtRotate class does it in about forty lines of JavaScript and a recursive setTimeout. A preloader covers the page until load, which is exactly the kind of flourish I would now cut. It delays the one thing a portfolio should do quickly, which is show the work.',
      },
      {
        title: 'The folder of references',
        body:
          'Beside the page sits list-of-website.md: a running list of sites kept as references (a music feed, a shoe shop, a Japanese photography portfolio), screenshots and links, saved because something in each one worked. Building the portfolio was really the excuse to look at a lot of other people’s, and keeping the list is the habit that survived: every version of this site since has started the same way.',
      },
    ],
    shots: [
      {
        src: '/case/markbit-home.jpg',
        alt: 'The Mark.bit home screen in green on black',
        caption:
          'The heading types itself out above the fold while the prompt-line navigation at the bottom edge tracks the section you are reading.',
      },
      {
        src: '/case/markbit-projects.jpg',
        alt: 'The projects section listing educational work with live demos',
        caption:
          'Project cards carried a screenshot, a short note on what was learned and a live demo link, the same shape this portfolio still uses.',
      },
    ],
  },
]

// Recent product builds lead the index; older versions, school and bootcamp
// work follow, and Inkroll and Looking Glass keep their place at the very end,
// below every other study. The next/previous links follow this order.
const order = [
  'living-in-bible',
  'parlote',
  'hourly-wage-ledger',
  'instrument-magus',
  'food-trip',
  'everly-wedding-planner',
  'safety-sparkle',
  'white-cat-v2',
  'escuela-de-sto-rosario',
  'mern-memories',
  'digilife-magazine',
  'dot-logix',
  'chainlink',
  'react-meetups',
  'mark-bit',
  'inkroll',
  'looking-glass',
]

export const caseStudies = [...studies].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug))

export const getCaseStudy = (slug: string) => caseStudies.find((study) => study.slug === slug)

export const getNextCaseStudy = (slug: string) => {
  const index = caseStudies.findIndex((study) => study.slug === slug)
  if (index === -1) return undefined
  return caseStudies[(index + 1) % caseStudies.length]
}

export const getPreviousCaseStudy = (slug: string) => {
  const index = caseStudies.findIndex((study) => study.slug === slug)
  if (index === -1) return undefined
  return caseStudies[(index - 1 + caseStudies.length) % caseStudies.length]
}
