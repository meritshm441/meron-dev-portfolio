import type { CaseStudy } from '@/types'

/* Shega platforms. Sources: the CV (Nov 2023 – Mar 2025; 50,000+ MAU at
   sub-2s; WebSockets on the exchange-rate tool "contributing to" a 15%
   engagement rise; WCAG 2.2 component library; NextAuth; four backends;
   .NET team) and the existing case study's decisions and trade-offs.
   The backends were other teams' services; she integrated them. */
export const shega: CaseStudy = {
  slug: 'shega-platform',
  title: 'Shega platforms',
  role: 'Software Engineer (outsourced from Nedamco Africa)',
  roleShort: 'Software engineer',
  timeframe: 'Nov 2023 – Mar 2025',
  yearShort: '2023–25',
  org: 'Shega Media & Technology',
  stack: ['Next.js', 'React', 'TypeScript', 'GraphQL', 'WebSockets', 'NextAuth', 'Tailwind CSS', 'Vitest'],

  summary:
    'I built and maintained Next.js platforms for Ethiopia’s leading tech news site and its digital finance sibling, serving 50,000+ monthly users at sub-2-second loads.',

  context:
    'Shega Media is Ethiopia’s leading tech news platform, and DFS Ethiopia is its digital finance platform. I worked on both as a Nedamco engineer outsourced to Shega.',

  problem:
    'Editorial pages live on search, so they had to be fast and crawlable for readers on slow connections. The finance tools needed data that goes stale in seconds, like exchange rates. And content came from four backends (Appwrite, Strapi, Node.js services and a .NET team’s APIs), each with its own shape.',

  ownership: {
    mine: 'I built and maintained the frontends: SEO-critical rendering, real-time rates on the exchange-rate tool, a WCAG 2.2 component library and NextAuth authentication. I integrated all four backends behind one typed client layer and worked with the .NET team to fix data-flow issues.',
    team: 'The backends (Appwrite, Strapi, the Node.js services and the .NET APIs) were owned by other teams.',
    // NEEDS-INPUT: size of the frontend team, if you want it stated.
  },

  decisions: [
    {
      title: 'WebSockets for the rate feed only',
      body: 'A persistent connection is worth its cost only where data changes continuously. Exchange rates qualify; articles don’t.',
      tradeoff: 'Two data paths to build and monitor, and a connection lifecycle on pages people leave open.',
    },
    {
      title: 'Accessibility as a component contract',
      body: 'WCAG 2.2 is enforced in the primitives, so it holds for every page by default instead of depending on review.',
      tradeoff: 'Stricter, less flexible primitives. Deviating means arguing for it.',
    },
    {
      title: 'Four backends behind one typed client layer',
      body: 'No backend’s payload shape reaches a component, so a backend change isn’t automatically a frontend change.',
      tradeoff: 'A mapping layer to maintain, and a lag between a backend adding a field and the UI using it.',
    },
  ],

  outcome: [
    '50,000+ monthly active users served at sub-2-second load times on the editorial pages.',
    'Real-time rates on the exchange-rate tool contributed to a 15% increase in user engagement.',
    'Accessibility became the default through the component library, not a recurring review item.',
    'Vitest coverage reduced regression risk during constant editorial updates.',
  ],

  // NEEDS-INPUT: "What I'd do differently", one or two honest sentences.

  metric: { value: '50,000+', label: 'Monthly active users at sub-2-second loads' },

  architecture: {
    caption:
      'I built the frontend and the client layer. The backends belonged to other teams; the client layer kept their shapes out of the components.',
    nodes: [
      { id: 'next', label: 'Next.js apps', detail: 'SEO-critical rendering', tier: 'client', owner: 'me' },
      { id: 'lib', label: 'Component library', detail: 'WCAG 2.2', tier: 'client', owner: 'me' },
      { id: 'client', label: 'Typed client layer', detail: 'normalises four backends', tier: 'client', owner: 'me' },
      { id: 'auth', label: 'NextAuth', detail: 'OAuth · JWT', tier: 'edge', owner: 'me' },
      { id: 'ws', label: 'GraphQL + WebSockets', detail: 'live exchange rates', tier: 'edge', owner: 'me' },
      { id: 'node', label: 'Node.js services', detail: 'financial data', tier: 'service', owner: 'team' },
      { id: 'dotnet', label: '.NET APIs', detail: 'partner team', tier: 'service', owner: 'team' },
      { id: 'cms', label: 'Strapi / Appwrite', detail: 'editorial content', tier: 'data', owner: 'team' },
      { id: 'vercel', label: 'Vercel', detail: 'hosting', tier: 'external' },
    ],
    edges: [
      { from: 'next', to: 'lib' },
      { from: 'next', to: 'client' },
      { from: 'next', to: 'auth' },
      { from: 'client', to: 'ws' },
      { from: 'ws', to: 'node', label: 'streamed' },
      { from: 'client', to: 'dotnet' },
      { from: 'client', to: 'cms' },
      { from: 'next', to: 'vercel', label: 'deployed on' },
    ],
  },

  details: [
    {
      heading: 'From Figma to production',
      body: 'I translated high-fidelity Figma designs into responsive components with Tailwind CSS, Sass and Material UI, and deployed and maintained the apps on Vercel.',
    },
  ],

  links: {
    live: 'https://shega.co/',
    note: 'Company platforms. Source not public.',
    more: [{ label: 'DFS Ethiopia', url: 'https://digitalfinance.shega.co/' }],
  },
}
