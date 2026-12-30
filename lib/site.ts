export const site = {
  name: 'Mark Jesper Pillerva',
  brand: 'White Cat Dev',
  /** The name Google Search shows for the whole site. */
  siteName: 'White Cat Developer',
  role: 'Front-end developer',
  location: 'Ontario, Canada',
  email: 'whitecat123dev@gmail.com',
  url: 'https://www.whitecatdev.ca',
  /** ISO date of the site's last change — maintained by `npm run lastmod`. */
  updated: '2026-12-30',
  description:
    'Mark Jesper Pillerva is a front-end developer in Ontario, Canada. He builds React, Next.js and Tailwind interfaces.',
}

export const socials = [
  { label: 'GitHub', href: 'https://github.com/mark123jesper', handle: '@mark123jesper' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mark123jesper/', handle: '@mark123jesper' },
  { label: 'X', href: 'https://twitter.com/shironekomaru69', handle: '@shironekomaru69' },
  { label: 'Facebook', href: 'https://www.facebook.com/whitecatdev', handle: '@whitecatdev' },
]

export const stats = [
  { value: '2 yrs', label: 'at Fligno' },
  { value: '26', label: 'projects shipped' },
  { value: '5', label: 'roles so far' },
]

export const marqueeWords = [
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'Node.js',
  'Laravel',
  'GraphQL',
  'Figma',
]

export const facts = [
  { label: 'Based in', value: 'Ontario, Canada' },
  { label: 'Focus', value: 'Front-end, design systems, motion' },
  { label: 'Education', value: 'B.S. Electrical Engineering, TUP' },
  { label: 'Training', value: 'Software Engineering, KodeGo PH' },
  { label: 'Studio', value: site.siteName },
]

export const skillGroups = [
  {
    title: 'Front-end',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'TypeScript',
      'React.js',
      'Next.js',
      'React Router',
      'Vue.js',
      'Tailwind CSS',
      'SASS',
      'Bootstrap',
      'Material UI',
    ],
  },
  {
    title: 'Back-end, data & AI',
    items: [
      'Node.js',
      'Express.js',
      'PHP',
      'Laravel',
      'GraphQL',
      'Supabase',
      'Turso',
      'MongoDB',
      'MySQL',
      'Firebase',
      'Gemini',
      'Groq',
    ],
  },
  {
    title: 'Design',
    items: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'Canva'],
  },
  {
    title: 'Workflow',
    items: ['VS Code', 'WebStorm', 'PhpStorm', 'Git', 'GitHub', 'GitLab', 'Postman', 'Vercel', 'Netlify', 'Cloudflare'],
  },
]

export type ProjectLegacy = {
  /** What the site was before the rework, or what it became after. */
  title: string
  note: string
  href?: string
}

export type Project = {
  title: string
  year: string
  description: string
  tags: string[]
  image: string
  live?: string
  source?: string
  caseStudy?: string
  /** What the site is used for, in the visitor's words. */
  useCases: string[]
  /** Set when the site was redesigned or rebranded into another version. */
  legacy?: ProjectLegacy
}

export type Experiment = {
  title: string
  description: string
  tags: string[]
  image: string
  live?: string
  source?: string
  useCases: string[]
  /** Short status line, shown when there is nothing to open. */
  note?: string
  legacy?: ProjectLegacy
}

export type ClientProject = {
  title: string
  description: string
  tags: string[]
  useCases: string[]
  legacy?: ProjectLegacy
}

// The featured five lead the switcher, the /work index and the résumé, in this
// order. Every other project sits below them.
export const featuredProjects: Project[] = [
  {
    title: 'LIB: Living in Bible',
    year: '2026',
    description:
      'A daily Bible PWA: all 31,102 verses of the KJV offline, five reading plans, devotionals, prayer and a journal. It is installable and usable without an account.',
    useCases: [
      'A chapter a day with a streak that survives a closed tab',
      'Studying offline, since the whole KJV ships with the app',
      'Keeping highlights, notes, prayers and a journal in one library',
    ],
    tags: ['Vite', 'React 19', 'TypeScript', 'Supabase'],
    image: '/projects/lib.jpg',
    live: 'https://lib.whitecatdev.ca',
    caseStudy: '/work/living-in-bible',
  },
  {
    title: 'Everly Wedding Planner',
    year: '2026',
    description:
      'A private-beta wedding planner: budget, guest replies, seating, suppliers, checklist, wedding-day run sheet and an assistant that reads the numbers. Free while the 50 beta accounts last, then CA$10 once; guests reply without an account.',
    useCases: [
      'Budget, guest replies, seating and suppliers on one plan',
      'Guests answering for their party without an account',
      'Printing the run sheet and invitations from the same data',
    ],
    tags: ['Next.js', 'TypeScript', 'MongoDB', 'Gemini'],
    image: '/projects/everly.jpg',
    live: 'https://everly.whitecatdev.ca',
    caseStudy: '/work/everly-wedding-planner',
  },
  {
    title: 'Safety, Sparkle & Green',
    year: '2026',
    description:
      'A booking site for a Toronto-area home cleaning service: service pages, a two-minute booking flow and email confirmations.',
    useCases: [
      'Pricing a clean from the catalogue before booking',
      'The office moving a job from request to completed',
      'A customer keeping the arrival window in their inbox',
    ],
    tags: ['Next.js', 'TypeScript', 'MongoDB', 'Tailwind CSS'],
    image: '/projects/safety-sparkle.jpg',
    live: 'https://www.ssghouseservices.ca',
    caseStudy: '/work/safety-sparkle',
  },
  {
    title: 'Inkroll',
    year: '2026',
    description:
      'A mobile-first manhwa, manga and manhua reader: MangaDex as the primary source, MangaRead and Mangapill filling the chapter gaps, and a long-strip reader that remembers how you read.',
    useCases: [
      'Reading a series in one vertical strip without missing chapters',
      'Opening a title whose MangaDex chapters are external or missing',
      'Switching between data saver and high quality on a phone',
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    image: '/projects/inkroll.jpg',
    live: 'https://inkroll.whitecatdev.ca',
    caseStudy: '/work/inkroll',
  },
  {
    title: 'Parlote',
    year: '2026',
    description:
      'A voice-first language PWA: seven courses from A0 to C2 with 252 short lessons and 1,260 practice moments, answerable by microphone or keyboard. Free during beta.',
    useCases: [
      'Learning phrases in seven languages from A0 to C2',
      'Answering by microphone or by keyboard, whichever works',
      'Installing the app and keeping each language’s progress',
    ],
    tags: ['Vite', 'React 19', 'TypeScript', 'Supabase', 'PWA'],
    image: '/projects/parlote.jpg',
    live: 'https://parlote.whitecatdev.ca',
    caseStudy: '/work/parlote',
  },
]

// Product builds, older versions and early projects sit below the featured
// five; they share the home grid and the /work index.
export const projectBuilds: Project[] = [
  {
    title: 'Food Trip',
    year: '2026',
    description:
      'A weekly meal planner built from your filters, one grocery list sorted by aisle, a cook mode for the kitchen, and four AI features fed by its own 60-recipe library.',
    useCases: [
      'Planning a week of dinners from one set of filters',
      'Shopping a list that is already sorted by aisle',
      'Cooking from the phone on the counter in cook mode',
    ],
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Groq'],
    image: '/projects/foodtrip.jpg',
    live: 'https://food-trip-ai.vercel.app',
    caseStudy: '/work/food-trip',
  },
  {
    title: 'Looking Glass',
    year: '2026',
    description:
      'A streaming catalogue for films, series and anime: a cinematic home, a Turso-backed search index, and a player that switches sources, remembers your place and needs no account.',
    useCases: [
      'Browsing new films, series and anime from one catalogue',
      'Picking up a film or episode where you left off',
      'Trying another player source when one is slow or blocked',
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'Turso'],
    image: '/projects/looking-glass.jpg',
    live: 'https://lookingglass.whitecatdev.ca',
    caseStudy: '/work/looking-glass',
  },
  {
    title: 'Hourly',
    year: '2026',
    description:
      'A wage ledger and rate checker: record total pay and hours for each pay period, then check the effective hourly rate against the rate you agreed to or your blended average. Shortfalls are flagged.',
    useCases: [
      'Checking each payslip against the hourly rate you agreed to',
      'Seeing which pay periods came in under your average rate',
      'Taking the ledger with you as a CSV file or a printout',
    ],
    tags: ['Vite', 'React 19', 'TypeScript', 'Supabase'],
    image: '/projects/ledger.jpg',
    live: 'https://ledger.whitecatdev.ca',
    caseStudy: '/work/hourly-wage-ledger',
  },
  {
    title: 'Instrument Magus',
    year: '2026',
    description:
      'Playable piano, guitar and drums studios with 24 guided lessons. Every key, string and pad sounds at concert pitch, and each lesson marks its steps as you play them.',
    useCases: [
      'Trying a piano, guitar or drum lesson without an account',
      'Practising short lessons that mark each step as you play it',
      'Keeping lessons mastered, best scores, practice time and a streak in one account',
    ],
    tags: ['Vite', 'React 19', 'TypeScript', 'Supabase', 'Web Audio API'],
    image: '/projects/instrument-magus.jpg',
    live: 'https://instrument-magus.pages.dev',
    caseStudy: '/work/instrument-magus',
  },
  {
    title: 'White Cat Developer v2',
    year: '2023',
    description:
      'The second version of this site: a teal, sidebar-led single page built as a React app, with a dark-mode toggle and sections for about, skills and projects.',
    useCases: [
      'A hiring manager reading the CV and projects on one page',
      'Opening the site in whichever palette you left it in',
      'A record of where the cat mark and the name started',
    ],
    tags: ['React', 'JavaScript', 'CSS'],
    image: '/projects/v2.jpg',
    caseStudy: '/work/white-cat-v2',
    legacy: {
      title: 'Redesigned as the site you are reading (2026)',
      note: 'The teal rail, the single page and the script-built React app were replaced by this Next.js portfolio. The name, the cat mark and the one-button palette switch carried over.',
      href: '/',
    },
  },
  {
    title: 'Escuela de Sto. Rosario',
    year: '2022',
    description:
      'A school web app with an inquiry and enrollee pipeline, Firebase-backed listings and Auth0 admin access.',
    useCases: [
      'A parent enquiring and enrolling from one form',
      'The office reading every enquiry and enrollee in a grid',
      'A teacher signing in through Auth0 to the portal',
    ],
    tags: ['React', 'Material UI', 'Firebase', 'Auth0'],
    image: '/projects/escuela.jpg',
    source: 'https://github.com/mark123jesper/react-school-web-app',
    caseStudy: '/work/escuela-de-sto-rosario',
  },
  {
    title: 'Mern Memories',
    year: '2022',
    description:
      'A full-stack social feed with posts, likes and editing, built to learn the MERN stack end to end.',
    useCases: [
      'Posting a memory with a photo and tags',
      'Liking and editing what is already on the feed',
      'A worked example of the whole MERN request path',
    ],
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    image: '/projects/memories.jpg',
    source: 'https://github.com/mark123jesper/mern_mermories',
    caseStudy: '/work/mern-memories',
  },
  {
    title: 'DigiLife Magazine',
    year: '2021',
    description:
      'My first KodeGo project: a magazine and digital-services site in plain HTML, CSS and JavaScript.',
    useCases: [
      'Reading one section (business, lifestyle, sports) on its own page',
      'Finding a writer and the pieces they filed',
      'Opening the folder and having the site work, no build step',
    ],
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: '/projects/digilife.jpg',
    live: 'https://mark123jesper.github.io/digi-life-magazine/',
    source: 'https://github.com/mark123jesper/digi-life-magazine',
    caseStudy: '/work/digilife-magazine',
  },
  {
    title: '(dot)Logix',
    year: '2021',
    description:
      'A group build for a fictional web-development studio, with a scroll-driven Bootstrap front end.',
    useCases: [
      'A studio pitch: services, demos and articles in one scroll',
      'Sending a proposal from the slide-in panel',
      'A reference build for SASS partials and CSS transitions',
    ],
    tags: ['Bootstrap', 'jQuery', 'JavaScript'],
    image: '/projects/dotlogix.jpg',
    source: 'https://github.com/mark123jesper/dot-logix',
    caseStudy: '/work/dot-logix',
  },
  {
    title: 'Chainlink',
    year: '2021',
    description:
      'A blockchain forum and social app, my first Laravel and Vue full-stack build, backed by MySQL.',
    useCases: [
      'Asking a question and getting answers in a category',
      'Liking a reply and watching it land in another browser',
      'Keeping notifications in an inbox instead of the thread',
    ],
    tags: ['Laravel', 'PHP', 'Vue.js', 'MySQL'],
    image: '/projects/chainlink.jpg',
    source: 'https://github.com/mark123jesper/laravel-blog',
    caseStudy: '/work/chainlink',
  },
  {
    title: 'React Meetups',
    year: '2022',
    description:
      'A meetup CRUD prototype on React and React-Bootstrap, with Firebase as a tiny JSON database.',
    useCases: [
      'Listing meetups and adding a new one',
      'Collecting favourites while browsing',
      'A smallest-possible CRUD exercise',
    ],
    tags: ['React', 'React-Bootstrap', 'Firebase'],
    image: '/projects/meetups.jpg',
    source: 'https://github.com/mark123jesper/react-meetup',
    caseStudy: '/work/react-meetups',
  },
  {
    title: 'Mark.bit',
    year: '2021',
    description:
      'My first portfolio: a terminal-green single page with Bootstrap scrollspy and jQuery everywhere else.',
    useCases: [
      'A first portfolio that showed the work in one scroll',
      'Reaching skills, projects and contact from the prompt line',
      'The reference list every later version started from',
    ],
    tags: ['HTML', 'CSS', 'jQuery'],
    image: '/projects/markbit.jpg',
    source: 'https://github.com/mark123jesper/mark123jesper-v1',
    caseStudy: '/work/mark-bit',
    legacy: {
      title: 'Rebuilt twice: White Cat v2 (2023), then this site (2026)',
      note: 'The terminal-green page became a teal React app, and that app became the portfolio you are reading. The project-card shape and the running list of references are what survived both rebuilds.',
      href: '/work/white-cat-v2',
    },
  },
]

export const moreProjects: Experiment[] = [
  {
    title: 'White Cat Gaming',
    description: 'A gaming-site concept sharing the design vocabulary of this portfolio.',
    useCases: ['A games landing page as a design exercise', 'Testing a dark palette before using it on a real build'],
    tags: ['React', 'Material UI'],
    image: '/projects/gaming.jpg',
    note: 'Concept only. No public demo.',
  },
  {
    title: 'Healthcare Login Form',
    description: 'Login and registration screens with client-side validation only.',
    useCases: ['Sign-in and registration screens for a clinic intake', 'Client-side validation with no server behind it'],
    tags: ['HTML', 'Bootstrap', 'JavaScript'],
    image: '/projects/healthcare.jpg',
    live: 'https://healthcare-regform.netlify.app/',
    source: 'https://github.com/mark123jesper/healthcare-registration',
  },
  {
    title: 'React Journals',
    description: 'A small to-do journal in React.',
    useCases: ['Writing a to-do and a thought for the day in one screen', 'A first pass at React list state'],
    tags: ['React', 'Bootstrap'],
    image: '/projects/journal.jpg',
    source: 'https://github.com/mark123jesper/react-journals',
    note: 'Demo retired. Source only.',
  },
  {
    title: 'Task and Thoughts',
    description: 'CRUD to-dos persisted to localStorage as JSON.',
    useCases: ['A to-do list that survives a refresh', 'localStorage standing in for a database'],
    tags: ['React', 'localStorage'],
    image: '/projects/tasks.jpg',
    source: 'https://github.com/mark123jesper/react-todos',
    note: 'Demo retired. Source only.',
  },
]

export const clientWork: ClientProject[] = [
  {
    title: 'Finpay',
    description:
      'A payment aggregator for merchants and consumers: PayPal, debit and credit cards via manual entry or NFC.',
    useCases: ['Merchants taking cards, PayPal and NFC in one flow', 'Shoppers paying without leaving the merchant site'],
    tags: ['React', 'Laravel', 'GraphQL', 'Tailwind CSS'],
  },
  {
    title: 'Kwikpay',
    description:
      'A progressive web app for merchant registration and shopper checkout, with Google Pay alongside card payments.',
    useCases: ['A merchant registering from a phone', 'Checkout with Google Pay or a card'],
    tags: ['React', 'Gatsby', 'Next.js', 'GraphQL'],
    legacy: {
      title: 'Rebranded as Joltpay, then Timpay',
      note: 'The same registration and checkout flows were carried through two rebrands and a major interface revamp, each with its own identity.',
    },
  },
  {
    title: 'Joltpay',
    description: 'A rebranded build of the Kwikpay platform, carried through a major interface revamp.',
    useCases: ['The same payments platform under a new brand', 'A checkout rebuilt in the revamp rather than reskinned'],
    tags: ['React', 'Next.js', 'Tailwind CSS'],
    legacy: {
      title: 'Carried over from Kwikpay',
      note: 'The merchant registration and checkout flows came across unchanged; what the revamp replaced was the interface around them.',
    },
  },
  {
    title: 'Timpay',
    description: 'A second rebrand of the same payments platform, with its own identity and flows.',
    useCases: ['A second brand on the same platform', 'Checkout flows adjusted for a new market'],
    tags: ['React', 'Next.js', 'Tailwind CSS'],
    legacy: {
      title: 'A second rebrand of Kwikpay',
      note: 'Its own identity and flows on the platform that started as Kwikpay.',
    },
  },
  {
    title: 'ChangeGPS',
    description: 'Accounting software for business structuring and tax planning.',
    useCases: ['Accountants structuring a business and planning tax', 'Client reports built from the same plan'],
    tags: ['React', 'Next.js', 'Laravel', 'GraphQL'],
  },
]

export type Experience = {
  period: string
  company: string
  role: string
  location: string
  points: string[]
  note?: string
}

export const experience: Experience[] = [
  {
    period: 'Oct 2023 – Present',
    company: 'Tim Hortons',
    role: 'Food Counter Attendant',
    location: 'Ontario, Canada',
    points: [
      'Prepare food and beverages for customers, including baking and order taking.',
      'Run the front counter and cash, keeping service quick through peak hours.',
    ],
  },
  {
    period: 'Oct 2021 – Nov 2023',
    company: 'Fligno Software Philippines Inc.',
    role: 'Associate Software Engineer',
    location: 'Mandaluyong City · Cagayan de Oro City',
    points: [
      'Worked across a range of client web projects with the development team.',
      'Shipped bug fixes and wrote documentation for existing development projects.',
      'Contributed front-end work to FinTech products including Finpay, Kwikpay and ChangeGPS.',
    ],
  },
  {
    period: 'Feb 2021 – Jul 2021',
    company: 'Kennedy Energy and Development Corp.',
    role: 'Team Leader',
    location: 'Mandaluyong City, Philippines',
    points: [
      'Led a team of up to four while holding the line on customer service standards.',
      'Ran construction and installation of telecommunications power upgrades, including site surveys.',
    ],
  },
  {
    period: 'Apr 2021 – Jun 2021',
    company: 'Mekanismo, Inc.',
    role: 'Engineering Internship',
    location: 'Taguig City, Philippines',
    note: 'Held alongside the Team Leader role at Kennedy Energy (Feb – Jul 2021).',
    points: [
      'Supported the technical team through the commissioning phase of a project.',
      'Assisted with project research, field work and preliminary design calculations.',
    ],
  },
  {
    period: 'Aug 2018 – Aug 2020',
    company: 'Powercraft Solutions and Data Infrastructure, Inc.',
    role: 'Field Service Engineer',
    location: 'Pasig City, Philippines',
    points: [
      'Installed, repaired and calibrated systems and equipment on site.',
      'Tested equipment performance and demonstrated operation and servicing to customers.',
      'Recommended design changes and upgrades to improve system performance.',
    ],
  },
]

export type Education = {
  period: string
  title: string
  school: string
  location: string
  note?: string
}

export const education: Education[] = [
  {
    period: 'Mar 2014 – Jul 2018',
    title: 'Bachelor’s Degree in Electrical Engineering',
    school: 'Technological University of the Philippines',
    location: 'Taguig City, Philippines',
    note: 'Canadian equivalency assessed (ECA), Oct 2024',
  },
  {
    period: 'Jul 2021 – Oct 2021',
    title: 'Software Engineering',
    school: 'KodeGo PH',
    location: 'Taguig City, Philippines',
  },
  {
    period: 'Jan 2023',
    title: 'TESOL Certification',
    school: 'International Open Academy',
    location: 'Remote',
  },
]
