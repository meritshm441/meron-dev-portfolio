import type { CaseStudy } from '@/types'

/* CCW Digital Twin Platform. Copy approved Dec 2026.
   Ownership confirmed by Meron: the frontend (rebuild, Figma redesign, tests,
   PR validation pipeline) was hers. The authorisation layer and the
   geospatial API were TEAM-OWNED; she integrated them on the frontend
   (Azure MSAL auth flow, Mapbox GL rendering). Do not claim otherwise. */
export const ccw: CaseStudy = {
  slug: 'ccw-digital-twin',
  title: 'CCW Digital Twin Platform',
  role: 'Frontend Team Lead',
  roleShort: 'Frontend lead',
  timeframe: 'Mar 2025 – present',
  yearShort: '2025–',
  org: 'Nedamco Africa',
  stack: ['Vue 3', 'TypeScript', 'Pinia', 'Mapbox GL', 'Azure MSAL'],

  summary:
    'I took over a monolithic frontend for a water and climate digital twin and led its rebuild into a modular, tested Vue 3 app, without taking the live platform down.',

  context:
    'CCW is a digital twin for water and climate data in Ethiopia, with Harar as the model city. It runs on a Mapbox map and is in production.',

  problem:
    'The frontend was one monolith, including a 41KB state store that every feature reached into. Changes were hard to debug and risky to ship. There were no tests, and environment config caused deployment errors. Users needed the live app to keep working during the fix.',

  ownership: {
    mine: 'I led the rebuild: composables, reusable components and a repository layer between components and the backend. I redesigned the UI myself in Figma and built the design system it uses. I added unit, integration and E2E tests and set up the pipeline that runs them on every pull request. On the new foundation I delivered the real-time reporting dashboard and the multi-agent AI chat. I integrated the team-owned authorisation layer and geospatial API on the frontend: the Azure MSAL auth flow and Mapbox GL rendering.',
    team: 'Backend services, the authorisation layer (Azure AD) and the geospatial API were team-owned.',
  },

  decisions: [
    {
      title: 'Rebuild in place, not in parallel',
      body: 'I moved the code into the new structure piece by piece, so the live app stayed stable.',
      tradeoff: 'Old and new patterns ran side by side for a while.',
    },
    {
      title: 'A repository layer between components and the API',
      body: 'Components never see backend payloads, and endpoints are checked in Postman before integration.',
      tradeoff: 'One more layer to maintain.',
    },
    {
      title: 'Split the 41KB store into single-purpose modules',
      body: 'The coupling became visible and features became easier to debug.',
      tradeoff: 'More wiring, and shared reads have to be composed.',
    },
    {
      title: 'Tests gate every pull request',
      body: 'Unit, integration and E2E tests run in the validation pipeline.',
      tradeoff: 'Slower pull requests, in exchange for catching regressions before review.',
    },
  ],

  outcome: [
    'Environment-related deployment errors dropped to zero, and onboarding for new developers got shorter.',
    'The reporting dashboard and the multi-agent chat shipped on the new architecture. The chat streams responses, renders Markdown and maths, and keeps conversation history.',
  ],

  differently:
    'I’d put the test suite and repository layer in place at the start of the rebuild rather than alongside it. Testing a half-migrated codebase meant rewriting some tests twice.',

  metric: { value: '0', label: 'Environment-related deployment errors after the guardrails' },

  architecture: {
    caption:
      'Solid orange nodes are the parts I built. Dashed nodes are team-owned services I integrated on the frontend.',
    nodes: [
      { id: 'ui', label: 'Vue 3 client', detail: 'TypeScript · modular', tier: 'client', owner: 'me' },
      { id: 'stores', label: 'Pinia modules', detail: 'split from one 41KB store', tier: 'client', owner: 'me' },
      { id: 'comp', label: 'Composables', detail: 'REST access · fetching · map setup', tier: 'client', owner: 'me' },
      { id: 'repo', label: 'Repository layer', detail: 'no payloads in components', tier: 'client', owner: 'me' },
      { id: 'ds', label: 'Heather Taupe', detail: 'design system', tier: 'client', owner: 'me' },
      { id: 'map', label: 'Mapbox GL', detail: 'rendering', tier: 'client', owner: 'me' },
      { id: 'dash', label: 'Reporting dashboard', detail: 'real-time sensor data', tier: 'client', owner: 'me' },
      { id: 'chat', label: 'AI chat interface', detail: 'streaming · persisted history', tier: 'client', owner: 'me' },
      { id: 'ci', label: 'PR validation pipeline', detail: 'unit · integration · E2E', tier: 'delivery', owner: 'me' },
      { id: 'msal', label: 'Azure MSAL', detail: 'auth flow (my integration)', tier: 'edge', owner: 'me' },
      { id: 'api', label: 'Platform API', detail: 'authorisation layer', tier: 'service', owner: 'team' },
      { id: 'geo', label: 'Geospatial API', detail: 'raster tiles · GeoJSON', tier: 'service', owner: 'team' },
      { id: 'agents', label: 'Agent backend', detail: 'specialist agents', tier: 'service', owner: 'team' },
      { id: 'aad', label: 'Azure AD', detail: 'identity', tier: 'external' },
    ],
    edges: [
      { from: 'ui', to: 'stores' },
      { from: 'stores', to: 'comp' },
      { from: 'comp', to: 'repo' },
      { from: 'ds', to: 'ui', label: 'tokens' },
      { from: 'repo', to: 'api', label: 'typed requests' },
      { from: 'repo', to: 'geo' },
      { from: 'geo', to: 'map', label: 'tiles and overlays' },
      { from: 'chat', to: 'agents', label: 'streamed tokens' },
      { from: 'msal', to: 'aad', label: 'sign-in' },
      { from: 'msal', to: 'api', label: 'bearer token' },
      { from: 'ci', to: 'ui', label: 'gates every merge' },
    ],
  },

  details: [
    {
      heading: 'The reporting dashboard',
      body: 'Built on the split stores and shared composables, which was the real test of whether the split held up.',
      items: [
        'Sensor filtering and multi-range time selectors',
        'Statistical histograms and dual-axis trend charts',
        'Scatter-plot regression and radial gauges',
      ],
    },
    {
      heading: 'The multi-agent AI chat',
      items: [
        'One conversation, many agents. Switching specialist changes who answers next; it does not start a new session.',
        'Responses stream token by token as Markdown and maths. An unfinished code fence or formula renders as pending, not broken, so the transcript never flickers through a malformed state.',
        'History is persisted and the view is derived from it, so a reload resumes the conversation.',
      ],
    },
    {
      heading: 'Guardrails',
      items: [
        'Vitest, Tailwind class sorting and pre-commit hooks',
        'Environment-variable-driven configuration',
        'Unit, integration and E2E tests in the pull-request validation pipeline',
      ],
    },
  ],

  links: {
    note: 'Proprietary platform. Walkthrough available on request.',
  },
}
