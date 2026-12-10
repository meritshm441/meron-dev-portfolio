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

/** Experience, newest first. One outcome-focused line each.
    Titles and dates match the confirmed timeline (Dec 2026). */
export const timeline = [
  {
    period: 'Mar 2025 – present',
    role: 'Frontend Team Lead',
    org: 'Nedamco Africa',
    note: 'Leading the CCW frontend rebuild into modular, tested Vue 3. Environment-related deployment errors are down to zero.',
  },
  {
    period: 'Nov 2023 – Mar 2025',
    role: 'Software Engineer',
    org: 'Nedamco Africa, outsourced to Shega Media & Technology',
    note: 'Next.js platforms for 50,000+ monthly users at sub-2-second loads. Real-time rates contributed to a 15% engagement lift.',
  },
  {
    period: 'Sep 2023 – Nov 2023',
    role: 'Software Engineer',
    org: 'Nedamco Africa',
    note: 'Frontend work on internal projects and tooling, plus Azure knowledge transfer to internal teams.',
  },
  {
    period: 'Jul 2022 – Aug 2023',
    role: 'Azure Cloud Specialist (Trainee)',
    org: 'Nedamco Africa',
    // No count on purpose: six were earned on this track, but one (Data
    // Engineer Associate) has lapsed and the site states 5 active.
    note: 'Earned Azure certifications, including two at Expert level. Trained and onboarded 12 engineering recruits.',
  },
  {
    period: 'Apr 2022 – Jun 2022',
    role: 'Software Engineer Intern',
    org: 'Dan Energy Research and Development',
    note: 'A Flutter app for real-time fuel monitoring across 10+ industrial sites, replacing manual reporting.',
  },
] as const

export const education = [
  {
    degree: 'MSc Software Engineering',
    school: 'HiLCoE School of Computer Science and Technology',
    period: 'Expected Dec 2027',
    /* Proposed, not yet approved: worded as a direction, not ongoing work. */
    note: 'Proposed thesis direction: an Architectural Entropy Score that measures structural decay in a codebase and can gate a CI pipeline.',
  },
  {
    degree: 'BSc Computer Science',
    school: 'HiLCoE School of Computer Science and Technology',
    period: '2022',
  },
] as const

/** About: 120–180 words across the paragraphs. */
export const about = {
  paragraphs: [
    'I’m a senior full-stack engineer and the frontend team lead at Nedamco Africa, a Netherlands-headquartered company, working from Addis Ababa. I started in Azure cloud engineering, moved to Next.js platforms for Shega Media, and now lead the rebuild of the CCW digital twin’s frontend.',
    'I lead by writing decisions down, so they survive a time-zone gap, and by adding guardrails instead of repeating review comments. On CCW that means tests on every pull request, a typed layer between components and the API, and tokens instead of one-off styles. I also like teaching: as a trainee I onboarded 12 engineering recruits.',
    'Next, I’m looking for a Senior Full-Stack or Frontend Team Lead role on a data-heavy product: remote, or with relocation to Canada, the UK, Germany or the Netherlands.',
  ],

  howIWork: [
    {
      title: 'Write decisions down',
      body: 'A decision that lives in one person’s head doesn’t survive a time-zone gap. It goes in a doc, a type or a token.',
    },
    {
      title: 'Guardrails over review comments',
      body: 'Hooks, tests and config checks catch problems every time. Reviewers catch what they notice that day.',
    },
    {
      title: 'Boundaries before abstractions',
      body: 'Two plain modules with a clear seam beat one clever abstraction. Splitting CCW’s 41KB store made the coupling visible.',
    },
    {
      title: 'Accessibility is a component contract',
      body: 'WCAG belongs in the primitives, so every page gets it by default instead of at review time.',
    },
  ],

  stack: [
    { group: 'Frontend', items: ['Vue 3', 'React', 'Next.js', 'Nuxt', 'TypeScript'] },
    { group: 'Backend', items: ['.NET / C#', 'Spring Boot', 'Django / DRF', 'Node.js', 'PostgreSQL / PostGIS'] },
    { group: 'Maps & data', items: ['Mapbox GL', 'D3'] },
    { group: 'Cloud & quality', items: ['Azure', 'Azure DevOps', 'Cypress', 'Playwright', 'Vitest'] },
  ],
} as const

export const contact = {
  headline: 'Hiring a senior full-stack engineer or frontend lead? Let’s talk.',
  body: 'Email is the fastest way to reach me. Tell me about the team and the problem you’re solving.',
} as const
