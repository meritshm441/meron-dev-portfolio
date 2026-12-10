/* ---------------------------------------------------------------------------
 * Sourced from your CV (Meron_Teshome_Resume_Upto_Date.pdf). Nothing here is
 * inferred beyond what that document states.
 * ------------------------------------------------------------------------- */

export const profile = {
  name: 'Meron Teshome',
  fullName: 'Meron Teshome Tadesse',
  /* CV headline is "Senior Full-Stack Engineer | Frontend Team Lead". Kept as
     written — the backend ownership on CCW is what makes it true, and it is a
     stronger claim than "frontend engineer" for the same body of work. */
  role: 'Senior Full-Stack Engineer & Frontend Team Lead',
  company: 'Nedamco Africa',

  positioning:
    'I lead frontend at Nedamco Africa from Addis Ababa — and own the parts of the stack most frontend leads hand off: the authorization layer, the geospatial API, and the design system underneath it all.',

  /** One-line stack summary for the hero — the first thing a recruiter scans. */
  heroStack: ['Vue 3', 'TypeScript', 'React / Next.js', 'Django / DRF', 'Azure'],

  /** Hero availability line. Keep in sync with what you tell recruiters. */
  availability: {
    roles: ['Senior Full-Stack', 'Senior Frontend', 'Frontend Team Lead'],
    relocation: ['Canada', 'the UK', 'Germany', 'the Netherlands'],
  },

  /* Served from /public. The hero shows "Download CV" only when this file is
     present at build time (see vite.config.ts → __CV_AVAILABLE__); otherwise it
     falls back to a mailto asking for the CV, so the link can never 404.
     NEEDS-INPUT: drop your current CV at public/Meron-Teshome-Tadesse-CV.pdf —
     an export WITHOUT your phone number (this file is public to anyone and to
     scrapers). Before publishing it, also update in the CV: the headline
     ("Frontend Engineer | React · TypeScript · REST APIs") to match the site's
     "Senior Full-Stack Engineer & Frontend Team Lead" positioning, and
     "Microsoft Azure (6)" plus the trainee bullet to the 5 active certs. */
  cvPath: '/Meron-Teshome-Tadesse-CV.pdf',

  /** Home-page meta description (≤160 chars). Mirrored in index.html. */
  seoDescription:
    'Senior Full-Stack Engineer & Frontend Team Lead at Nedamco Africa — Vue 3, TypeScript, Next.js, Django/DRF and Azure. Open to remote roles or relocation.',

  location: 'Addis Ababa, Ethiopia',
  remoteContext: 'Nedamco Africa · Netherlands-HQ',
  email: 'meritshm9@gmail.com',
  githubUsername: 'meritshm441',
  linkedinUrl: 'https://www.linkedin.com/in/meron-teshome-74bbb2215',

  /* GitHub's REST API does not expose pinned repos, and star count is not a
     useful ranking signal on this account. So featuring is explicit, and it
     is an ALLOWLIST: only repos named here render as cards, in this order —
     nothing is padded in by recency, so coursework or code you did not write
     can never surface by accident.

     Every repo below is a non-fork with meritshm441 as the only contributor
     (checked via the GitHub contributors API, Dec 2026), except
     eoffice-platform, which also has fkremariamn21 (4 of 10 commits).

     NEEDS-INPUT — these still look like template boilerplate on GitHub. Add a
     description (and replace the create-next-app README) or drop them here:
       · exchange-rate-mine  no description; README is create-next-app boilerplate
       · shop-app            no description; README is create-next-app boilerplate
       · ecommerce-project   no description, no README
       · eoffice-platform    no description, no README
       · training-app        no description, no README
     Not featured (kept off on purpose): shop-app-api (create-next-app README),
     code (no README), SpringCRUD (a luv2code course lab, per its README), and
     the coursework repos (lab1, Socket-Programming-Assignment, …). */
  featuredRepos: [
    'frameline',
    'eoffice-platform',
    'exchange-rate-mine',
    'ecommerce-project',
    'shop-app',
    'training-app',
  ] as string[],

  /* Canonical origin, no trailing slash. Vercel URL until a custom domain
     exists — when it does, change it here AND in index.html,
     public/sitemap.xml and public/robots.txt (grep for the old origin). */
  siteUrl: 'https://meron-dev-portfolio.vercel.app',
} as const

/* ---------------------------------------------------------------------------
 * Of the featured repos, only frameline carries a description on GitHub, so
 * the other cards render without a blurb. Two ways to fix that, in order of
 * preference:
 *
 *   1. Add descriptions on GitHub — they show up here automatically and help
 *      you everywhere else too.
 *   2. Write a one-liner here. Used ONLY when GitHub has none. I have left it
 *      empty rather than guess at what these projects are.
 * ------------------------------------------------------------------------- */
export const repoNotes: Record<string, string> = {
  // 'enterprise-learning-center': 'One line on what it is and why it exists.',
}

/** Compact career spine. Titles and dates match the confirmed timeline
    (Dec 2026); keep them identical to LinkedIn. */
export const timeline = [
  {
    period: 'Mar 2025 — Present',
    role: 'Frontend Team Lead',
    org: 'Nedamco Africa',
    note: 'Recalled from the Shega Media partnership to lead platform modernisation in-house.',
  },
  {
    period: 'Nov 2023 — Mar 2025',
    role: 'Software Engineer (outsourced to Shega Media & Technology)',
    org: 'Nedamco Africa',
    note: 'Next.js platforms serving 50,000+ monthly active users at sub-2s load times.',
  },
  {
    period: 'Sep 2023 — Nov 2023',
    role: 'Software Engineer',
    org: 'Nedamco Africa',
    note: 'Full-time software engineering role at Nedamco ahead of the Shega Media partnership.',
  },
  {
    period: 'Jul 2022 — Aug 2023',
    role: 'Azure Cloud Specialist (Trainee)',
    org: 'Nedamco Africa',
    // No count on purpose: six were earned on this track, but one (Data
    // Engineer Associate) has lapsed and the site states 5 active.
    note: 'Earned Microsoft Azure certifications on a full-time Azure engineering track; trained and onboarded 12 engineering recruits.',
  },
  {
    period: 'Apr 2022 — Jun 2022',
    role: 'Software Engineer Intern',
    org: 'Dan Energy Research and Development',
    note: 'Flutter application for real-time fuel monitoring across 10+ industrial sites.',
  },
] as const

export const education = [
  {
    degree: 'MSc Software Engineering (MSSE)',
    school: 'HiLCoE School of Computer Science and Technology',
    period: 'In progress — expected Dec 2027',
  },
  {
    degree: 'BSc Computer Science',
    school: 'HiLCoE School of Computer Science and Technology',
    period: 'Graduated Apr 2022',
  },
] as const

export const about = {
  paragraphs: [
    'I work at the seam where interface decisions become architecture decisions — and I have a habit of following that seam past the boundary I was hired to stop at. On the CCW digital twin I led the V2 migration off a monolithic legacy codebase into modular Vue 3, then went on to design the platform’s location-scoped authorization model and its geospatial API from scratch, because the frontend could not be made coherent while those two remained ambiguous.',
    'Leading a team across a Netherlands–Ethiopia split has made me deliberate about how decisions get written down. A choice that lives only in someone’s head does not survive a timezone gap, so I default to explicit boundaries, typed contracts at every service edge, and tokens over ad-hoc styling. Most of my leverage goes into guardrails rather than review comments: Vitest, pre-commit hooks, class sorting and environment-driven config took environment-related deployment errors to zero and cut onboarding time for new engineers.',
    'It is also the direction I want to take into my MSc. The thesis topic I am developing, Architectural Entropy Score, would measure the structural decay that accumulates when code enters a codebase faster than it is reasoned about — the same failure mode I watch for in review, expressed as something a pipeline can gate on rather than something a senior engineer has to happen to notice.',
  ],

  principles: [
    {
      title: 'Default-deny, everywhere it matters',
      body: 'The CCW permission layer denies by default and grants explicitly, including the Microsoft Graph fallback for group-overage tokens. An access model that fails open is not an access model — it is a delay before an incident.',
    },
    {
      title: 'Boundaries before abstractions',
      body: 'I would rather ship two honest modules with a clear seam than one clever abstraction hiding where the coupling really is. Decomposing a 41KB store into single-responsibility modules was not tidying — it was making the coupling visible enough to argue about.',
    },
    {
      title: 'Guardrails scale; review does not',
      body: 'Reviews catch what a reviewer happens to be alert to that day. Pre-commit hooks, a test tier and env-driven config catch it every time. Most of my leadership effort goes into making the correct thing also the easiest thing to type.',
    },
    {
      title: 'Own the layer that is blocking you',
      body: 'Authorization and the geospatial API were backend work. They were also the reason the frontend could not be finished, so I designed both. Seniority is largely the willingness to take the ambiguous layer rather than file a ticket against it.',
    },
  ],

  stack: [
    {
      group: 'Frontend',
      items: ['Vue 3', 'React', 'Next.js', 'TypeScript', 'Pinia', 'Redux', 'Tailwind CSS v4'],
    },
    {
      group: 'Backend',
      items: ['Django / DRF', 'Spring Boot', '.NET / C#', 'Node.js', 'PostgreSQL / PostGIS'],
    },
    {
      group: 'Data & mapping',
      items: ['Mapbox GL', 'COG / GeoJSON', 'ECharts', 'ApexCharts', 'GraphQL', 'WebSockets'],
    },
    {
      group: 'Platform & quality',
      items: ['Azure DevOps', 'Docker', 'CI/CD', 'Vitest', 'Playwright', 'Testcontainers', 'OWASP'],
    },
  ],
} as const

export const contact = {
  headline: 'Open to senior and lead engineering conversations',
  body: 'Architecture reviews, design system work, authorization and geospatial systems, or a team that needs its frontend direction set. Direct email is best — I answer everything that is not a template.',
} as const
