/* ---------------------------------------------------------------------------
 * Sourced from your CV (Meron_Teshome_Resume_Upto_Date.pdf). Nothing here is
 * inferred beyond what that document states.
 * ------------------------------------------------------------------------- */

export const profile = {
  name: 'Meron Teshome',
  fullName: 'Meron Teshome Tadesse',
  /* Matches the CV headline "Senior Full-Stack Engineer | Frontend Team Lead". */
  role: 'Senior Full-Stack Engineer & Frontend Team Lead',
  company: 'Nedamco Africa',

  /* Hero copy, approved Dec 2026. The authorisation layer and geospatial
     API on CCW were team-owned, so the hero claims only the frontend rebuild. */
  hero: {
    eyebrow: ['Addis Ababa', 'EAT (UTC+3)', 'Open to remote & relocation'],
    headline: 'Frontend team lead and full-stack engineer for data-heavy web platforms.',
    support:
      'I lead frontend at Nedamco Africa, rebuilding the platform for a water and climate digital twin modelled on Harar. Before that I built Next.js platforms for 50,000+ monthly users. I hold five active Azure certifications, two at Expert level.',
  },

  /** Used as the home meta description and in the case-study footer. */
  positioning:
    'Frontend team lead and full-stack engineer for data-heavy web platforms: a water and climate digital twin, Next.js platforms for 50,000+ monthly users, five active Azure certifications.',

  availability: {
    roles: ['Senior Full-Stack', 'Frontend Team Lead'],
    relocation: ['Canada', 'the UK', 'Germany', 'the Netherlands'],
    line: 'Open to remote roles, or relocation to Canada, the UK, Germany or the Netherlands.',
  },

  /* Working hours. Facts only: never promise Pacific-time hours.
     CET/CEST is UTC+1/+2 (1–2 h behind EAT); US Eastern is UTC−5/−4 (7–8 h). */
  hours: {
    zone: 'EAT (UTC+3)',
    core: '09:00–17:00 EAT',
    europe: 'Central Europe is 1–2 hours behind, so my core hours cover most of the European working day.',
    usEast: 'US Eastern is 7–8 hours behind. I’m flexible into the evening to overlap with their mornings.',
  },

  /* Served from /public; the Download CV buttons always link here.
     The PDF is public to anyone (and to scrapers): keep the phone number out
     of it, and keep its headline and certification count in step with the
     site when you replace it. */
  cvPath: '/Meron-Teshome-Tadesse-CV.pdf',

  /** Home-page meta description (≤160 chars). Mirrored in index.html. */
  seoDescription:
    'Senior Full-Stack Engineer & Frontend Team Lead at Nedamco Africa. Vue 3, TypeScript, Next.js, Azure. Open to remote roles or relocation.',

  /** Short mono tag beside the name in the header (desktop only). */
  headerTag: 'Frontend Team Lead · Full-Stack',
  /** Addis Ababa, as a survey mark. Used in the footer and hero metadata. */
  coordinates: '09.03°N 38.74°E',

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

/** Proof strip under the hero. Every number is already stated elsewhere:
    4+ years (since the Apr 2022 internship), 50,000+ MAU and +15% (Shega,
    CV), two Expert certifications (certifications.ts). */
export const proof = [
  { value: '4+ years', label: 'Shipping production software' },
  { value: '50,000+', label: 'Monthly active users on Shega platforms' },
  { value: '+15%', label: 'Engagement on the real-time exchange-rate tool' },
  { value: '2× Azure Expert', label: 'Solutions Architect · DevOps Engineer' },
] as const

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
