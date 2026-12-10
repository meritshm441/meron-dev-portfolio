import type { CaseStudy } from '@/types'

/* NIB-CRMS. A GROUP capstone (CS625), confirmed by Meron, Dec 2026. The old
   site called it a personal, sole-engineer project: wrong. List only her
   parts: AOP audit trail, notification system, email pipeline, RDF/SPARQL
   linked-data layer, and the JWT/RBAC fix. The test tier and the Thymeleaf
   refactor are NOT credited to her. The repo is under a teammate's account,
   so it is not linked. */
export const nibCrms: CaseStudy = {
  slug: 'nib-crms',
  title: 'NIB Change Request Management System',
  role: 'Backend contributor',
  roleShort: 'Group capstone',
  // NEEDS-INPUT: confirm the dates (2024 – 2025 is from the earlier site).
  timeframe: '2024 – 2025',
  yearShort: '2024–25',
  org: 'Group capstone (CS625)',
  stack: ['Spring Boot', 'Java', 'Spring AOP', 'PostgreSQL', 'JWT / RBAC', 'RDF / JSON-LD', 'SPARQL'],

  summary:
    'In a group capstone, I built four backend subsystems for a change-request system and fixed an auth bug that was silently failing every permission check.',

  context:
    'NIB-CRMS is a change-request management system built by a team as the CS625 capstone, on Spring Boot and PostgreSQL.',

  problem:
    'Records systems fail in predictable ways. Audit logging written by hand at each call site drifts. Notifications sent as side effects get lost. Related data stays locked in one application’s schema. And a permission bug can fail quietly, with no error and no log line.',

  ownership: {
    mine: 'Four subsystems end to end: the AOP audit trail (with CSV and JSON export), the notification system, the transactional email pipeline, and an RDF/JSON-LD linked-data layer with its own ontology and a SPARQL endpoint. I also found and fixed a JWT/RBAC principal mismatch.',
    team: 'My teammates built the rest of the application.',
    // NEEDS-INPUT: team size, if you want it stated; and the repo link if
    // the teammate's repository is public.
  },

  decisions: [
    {
      title: 'Audit as an aspect, never at the call site',
      body: 'Interception makes audit coverage a property of the architecture, not of every contributor remembering to log.',
      tradeoff: 'You can’t see the logging by reading a method, so pointcuts are kept narrow and documented.',
    },
    {
      title: 'Notifications and email as their own subsystems',
      body: 'Not side effects of domain code, so a failed send is a retryable event instead of a lost one.',
      tradeoff: 'Two more subsystems to run and monitor.',
    },
    {
      title: 'Linked data as a read projection',
      body: 'Records stay in PostgreSQL, where transactions belong. The RDF/JSON-LD view is a projection, not a second write path.',
      tradeoff: 'The projection can lag, and the ontology has to be maintained alongside schema changes.',
    },
  ],

  outcome: [
    'Audit coverage is structural: every persistence operation is recorded, with CSV and JSON export.',
    'Fixed a JWT/RBAC principal mismatch that was failing every permission check without an error or a log line.',
    'The same records answer graph-shaped questions through a SPARQL endpoint, with no second write path to keep in sync.',
  ],

  // NEEDS-INPUT: "What I'd do differently", one or two honest sentences.

  metric: { value: '4 subsystems', label: 'Audit, notifications, email and linked data' },

  architecture: {
    caption: 'Solid orange nodes are the parts I built. Dashed nodes were built by teammates.',
    nodes: [
      { id: 'web', label: 'Web UI', detail: 'Thymeleaf', tier: 'client', owner: 'team' },
      { id: 'sec', label: 'JWT / RBAC', detail: 'principal mismatch fixed', tier: 'edge', owner: 'me' },
      { id: 'svc', label: 'Domain services', detail: 'Spring Boot', tier: 'service', owner: 'team' },
      { id: 'aop', label: 'AOP audit aspect', detail: 'intercepts persistence', tier: 'service', owner: 'me' },
      { id: 'notify', label: 'Notification system', detail: 'independent subsystem', tier: 'service', owner: 'me' },
      { id: 'mail', label: 'Email pipeline', detail: 'transactional, retryable', tier: 'service', owner: 'me' },
      { id: 'pg', label: 'PostgreSQL', detail: 'records of truth', tier: 'data' },
      { id: 'audit', label: 'Audit store', detail: 'CSV / JSON export', tier: 'data', owner: 'me' },
      { id: 'rdf', label: 'RDF / JSON-LD', detail: 'custom ontology', tier: 'data', owner: 'me' },
      { id: 'sparql', label: 'SPARQL endpoint', detail: 'graph queries', tier: 'external', owner: 'me' },
    ],
    edges: [
      { from: 'web', to: 'sec' },
      { from: 'sec', to: 'svc' },
      { from: 'aop', to: 'svc', label: 'intercepts' },
      { from: 'aop', to: 'audit', label: 'writes trail' },
      { from: 'svc', to: 'notify' },
      { from: 'notify', to: 'mail' },
      { from: 'svc', to: 'pg' },
      { from: 'pg', to: 'rdf', label: 'projected' },
      { from: 'rdf', to: 'sparql' },
    ],
  },

  details: [],

  links: {
    note: 'Group repository, hosted by a teammate. Walkthrough available on request.',
  },
}
