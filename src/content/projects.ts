import type { CaseStudy } from '@/types'

/* ---------------------------------------------------------------------------
 * Selected work. Every claim traces to the CV; nothing is embellished past it.
 * Format is fixed: Problem → Approach → Architecture → Outcome.
 * ------------------------------------------------------------------------- */

export const projects: CaseStudy[] = [
  {
    slug: 'ccw-digital-twin',
    title: 'CCW Digital Twin Platform',
    context: 'Nedamco Africa · V2 architecture · frontend lead',
    year: 'Mar 2025 — present',
    positioning:
      'Led the V2 migration of a legacy enterprise platform into modular Vue 3 — then designed the authorization model and geospatial API it depended on, because neither existed yet.',
    role: 'Frontend Team Lead — owned the V2 frontend architecture, the design system and the AI chat interface, and independently designed the Django/DRF authorization layer and geospatial data API.',
    problem:
      'A proprietary enterprise digital twin had accumulated into a monolithic legacy codebase that could not carry what the product now needed: a Mapbox-driven map over real geospatial data, multi-tenant access scoped to physical location, and an AI assistant on top. The frontend was the visible problem, but it was not the whole one. There was no location-scoped authorization model to render against and no geospatial API to render from — so any frontend architecture would have been guessing at both. Rewriting the client while those layers stayed ambiguous would have produced a cleaner codebase built on the same unresolved questions.',
    approach: [
      'Migrated the monolith to modular Vue 3 with TypeScript rather than rewriting it. Modernisation that stops shipping loses the argument internally; the V2 architecture was introduced as a structure the legacy code could be moved into incrementally.',
      'Designed the location-scoped authorization layer for the Django/DRF backend from scratch: Azure AD security groups mapped to tenants, a default-deny permission layer, automated group provisioning, and a Microsoft Graph fallback for group-overage tokens — with a 45-test suite, because an access model without one is an assertion rather than a guarantee.',
      'Built the geospatial API layer that the map consumes — COG raster tiles for imagery and GeoJSON overlays for interactive features. Splitting the two matters: raster streams by tile and never needs feature identity, while overlays need per-feature interaction and are far smaller.',
      'Decomposed 41KB monolithic Pinia stores into single-responsibility modules and extracted composables for REST access, data fetching and map initialisation. A store that size is not a state container, it is an undocumented coupling surface between every feature that touches it.',
      'Delivered the real-time reporting layer on the same foundation — sensor filtering, multi-range time selectors, statistical histograms, dual-axis trend charts, scatter-plot regression and radial gauges — which is what proved the decomposed stores and shared composables actually held under a demanding surface.',
      'Introduced the engineering guardrails as part of the migration, not after it: Vitest, Tailwind class sorting, pre-commit hooks, and environment-variable-driven configuration.',
    ],
    architecture: {
      summary:
        'Modular Vue 3 client with single-responsibility Pinia stores over shared composables; Azure MSAL v3 acquires tokens for a default-deny, location-scoped permission layer in Django/DRF, which serves COG raster tiles and GeoJSON overlays from PostgreSQL/PostGIS to Mapbox GL.',
      nodes: [
        { id: 'ui', label: 'Vue 3 Client', detail: 'TypeScript · modular V2', tier: 'client' },
        { id: 'stores', label: 'Pinia Stores', detail: 'single-responsibility modules', tier: 'client' },
        { id: 'comp', label: 'Shared Composables', detail: 'REST · fetching · map init', tier: 'client' },
        { id: 'map', label: 'Mapbox GL', detail: 'raster tiles + vector overlays', tier: 'client' },
        { id: 'ds', label: 'Design System', detail: 'Tailwind v4 tokens · headless', tier: 'client' },
        { id: 'chat', label: 'AI Chat Interface', detail: 'multi-agent, streaming', tier: 'client' },
        { id: 'msal', label: 'Azure MSAL v3', detail: 'token acquisition', tier: 'edge' },
        { id: 'authz', label: 'Default-Deny Authz', detail: 'security group → tenant', tier: 'edge' },
        { id: 'drf', label: 'Django / DRF', detail: 'platform API', tier: 'service' },
        { id: 'geo', label: 'Geospatial API', detail: 'COG tiles · GeoJSON', tier: 'service' },
        { id: 'pg', label: 'PostgreSQL / PostGIS', detail: 'spatial data', tier: 'data' },
        { id: 'aad', label: 'Azure AD', detail: 'identity · security groups', tier: 'external' },
        { id: 'graph', label: 'Microsoft Graph', detail: 'group-overage fallback', tier: 'external' },
      ],
      edges: [
        { from: 'ui', to: 'stores' },
        { from: 'stores', to: 'comp' },
        { from: 'comp', to: 'map' },
        { from: 'ds', to: 'ui', label: 'tokens' },
        { from: 'chat', to: 'ui' },
        { from: 'ui', to: 'msal' },
        { from: 'msal', to: 'aad', label: 'auth' },
        { from: 'msal', to: 'authz', label: 'bearer' },
        { from: 'authz', to: 'graph', label: 'overage lookup' },
        { from: 'authz', to: 'drf', label: 'scoped request' },
        { from: 'drf', to: 'geo' },
        { from: 'geo', to: 'pg' },
      ],
      decisions: [
        {
          decision: 'Default-deny permissions keyed to Azure AD security groups mapped to tenants.',
          rationale:
            'Access scoped by physical location has no safe fallback. Denying unless a mapping exists means a provisioning gap shows up as a support request, never as someone seeing another tenant’s site.',
          tradeoff:
            'Every new capability needs an explicit grant and a provisioning path, so onboarding is slower by design. Automated group provisioning is what makes that cost bearable.',
        },
        {
          decision: 'Microsoft Graph fallback for group-overage tokens.',
          rationale:
            'Azure AD stops embedding group claims in the token past its limit and sets an overage indicator instead. Without the fallback, the users in the most groups — the most senior ones — silently lose access.',
          tradeoff:
            'Adds a Graph round trip on exactly the accounts with the most groups. Contained because it only triggers on the overage indicator, not on every request.',
        },
        {
          decision: '41KB stores decomposed into single-responsibility modules behind composables.',
          rationale:
            'A store that large couples every feature that touches it, and the coupling is invisible until two people change it in one sprint. Splitting it makes the dependencies explicit enough to argue about.',
          tradeoff:
            'More modules and more deliberate wiring than one convenient global. Cross-cutting reads now have to be composed rather than reached for.',
        },
        {
          decision: 'COG raster tiles and GeoJSON overlays served as separate paths.',
          rationale:
            'Imagery and interactive features have opposite characteristics — one is large, static and streamable by tile; the other is small and needs per-feature identity. One delivery format would compromise both.',
          tradeoff:
            'Two paths to build, cache and monitor rather than one endpoint.',
        },
      ],
    },
    outcome: [
      'The V2 architecture landed as a migration rather than a rewrite — the legacy monolith moved into a modular Vue 3 + TypeScript structure without stopping delivery.',
      'Authorization is a designed layer, not an accumulation: security-group-to-tenant mapping, default-deny, automated provisioning and a group-overage fallback, covered by a 45-test suite.',
      'The geospatial layer serves COG raster tiles and GeoJSON overlays to Mapbox from PostGIS — built to fit how a map actually consumes data rather than what was easiest to expose.',
      'Guardrails took environment-related deployment errors to zero and measurably cut onboarding time for new team members.',
      'The demanding surfaces — the reporting dashboard and the AI chat interface — were built on the decomposed stores and shared composables, which is the real test of whether that decomposition was correct.',
    ],
    headlineMetric: {
      value: 'Auth + geospatial',
      label: 'Two backend layers designed from scratch by the frontend lead',
    },
    stack: [
      'Vue 3',
      'TypeScript',
      'Pinia',
      'Tailwind CSS v4',
      'Mapbox GL',
      'Azure MSAL v3',
      'Django / DRF',
      'PostgreSQL / PostGIS',
      'COG / GeoJSON',
    ],
    links: {
      live: null,
      repo: null,
      privateNote: 'Proprietary — private network (Nedamco Africa). Architecture discussed here, source not public.',
    },
  },

  {
    slug: 'multi-agent-chat',
    title: 'Multi-Agent AI Chat Interface',
    context: 'Nedamco Africa · production surface on the CCW platform',
    year: '2025',
    positioning:
      'A GPT-powered chat interface where a user switches between specialist agents mid-conversation, with streamed Markdown and maths that stays correct while it is still arriving.',
    role: 'Engineered the interface end to end — streaming, incremental rendering, agent switching and conversation persistence.',
    problem:
      'The platform needed an assistant that was genuinely useful to specialists, which ruled out one general-purpose agent: the useful answers came from different specialist agents, and users needed to move between them inside a single line of enquiry rather than restarting elsewhere. Three things make that harder than a standard chat pane. Responses stream token by token, so the renderer is always handling a partial document. That document contains Markdown and mathematical notation, where a half-arrived block is not merely incomplete but syntactically wrong. And switching agents mid-conversation only helps if the conversation itself survives the switch — otherwise the user has restarted, just without saying so.',
    approach: [
      'Made the conversation the durable object and the agent a property of a turn within it. Switching specialists is then a change of who answers next, not a new session — which is the entire reason to offer switching rather than separate chats.',
      'Rendered streamed content incrementally with partial-token safety. An unterminated code fence or a half-written maths expression is rendered as pending rather than parsed as broken syntax, so the transcript never flickers through a malformed state on its way to being correct.',
      'Rendered mathematical notation alongside Markdown, because the specialist answers this interface exists to deliver are not plain prose and degrade badly as raw source.',
      'Persisted conversation history as the source of truth and derived the view from it, so a reload resumes rather than restarts — the difference between a demo and a tool people keep open.',
      'Made agent switching a runtime concern with a shared contract, so adding a specialist is registration rather than a new UI path.',
    ],
    architecture: {
      summary:
        'A persisted conversation store is the source of truth; streamed turns render incrementally through a Markdown and maths pipeline with partial-token safety, and a runtime agent registry decides which specialist answers next.',
      nodes: [
        { id: 'ui', label: 'Chat Interface', detail: 'transcript + composer', tier: 'client' },
        { id: 'render', label: 'Incremental Renderer', detail: 'Markdown + maths, partial-safe', tier: 'client' },
        { id: 'registry', label: 'Agent Registry', detail: 'runtime specialist switching', tier: 'client' },
        { id: 'store', label: 'Conversation Store', detail: 'persistent history', tier: 'client' },
        { id: 'stream', label: 'Streaming Transport', detail: 'real-time token delivery', tier: 'edge' },
        { id: 'agents', label: 'GPT Multi-Agent Backend', detail: 'specialist agents', tier: 'service' },
      ],
      edges: [
        { from: 'ui', to: 'store', label: 'reads' },
        { from: 'registry', to: 'agents', label: 'selects specialist' },
        { from: 'agents', to: 'stream' },
        { from: 'stream', to: 'render', label: 'tokens' },
        { from: 'render', to: 'store', label: 'commits turn' },
        { from: 'store', to: 'ui' },
      ],
      decisions: [
        {
          decision: 'One conversation, many agents — not one conversation per agent.',
          rationale:
            'Users arrive with a question, not with a choice of specialist. Preserving the thread across a switch is what makes switching worth offering at all.',
          tradeoff:
            'Turns must carry their agent identity and the transcript has to make authorship visible, which is more state than a single-agent thread needs.',
        },
        {
          decision: 'Partial-token-safe incremental rendering rather than re-parsing the whole buffer.',
          rationale:
            'Markdown and maths have delimiters that are invalid until closed. Naive re-parsing on every chunk makes the transcript flicker through malformed states at exactly the moment the user is reading it.',
          tradeoff:
            'The renderer must track open constructs across chunks — real complexity, in exchange for a stream that is readable while it arrives.',
        },
        {
          decision: 'Persisted history as the source of truth; the view is derived.',
          rationale:
            'Anything held only in component state is lost on reload, and an assistant that forgets the conversation is one people stop opening.',
          tradeoff:
            'Every turn transition has to be persisted, including failures, so the write path is busier than an ephemeral UI would need.',
        },
      ],
    },
    outcome: [
      'Users move between specialist agents inside a single conversation, with the thread intact across the switch.',
      'Streamed responses render Markdown and mathematical notation as they arrive, without passing through a broken intermediate state.',
      'Conversations survive reload, which is what moved the feature from something people tried to something they returned to.',
      'Adding a specialist agent is a registration against an existing contract rather than a new interface path.',
    ],
    headlineMetric: { value: 'In production', label: 'Runtime agent switching with streamed Markdown and maths' },
    stack: ['Vue 3', 'TypeScript', 'GPT APIs', 'Real-time streaming', 'Markdown + maths rendering'],
    links: {
      live: null,
      repo: null,
      privateNote: 'Proprietary — part of the Nedamco Africa platform. Not publicly accessible.',
    },
  },

  {
    slug: 'nib-crms',
    title: 'NIB Change Request Management System',
    context: 'Personal project · full-stack owner & repo maintainer',
    year: '2024 — 2025',
    positioning:
      'Four backend subsystems built end to end — AOP audit trail, notifications, transactional email and an RDF/JSON-LD layer with its own ontology and SPARQL endpoint — plus the test tier that caught a JWT/RBAC bug silently failing every permission check.',
    role: 'Sole engineer and repo maintainer — backend subsystems, schema, security, semantic layer, UI refactor and the entire test tier.',
    problem:
      'Records systems fail in predictable ways. Audit logging written by hand at each call site is inconsistent within a quarter and absent within a year. Authorisation scatters until nobody can state who can see what. Richly related data stays locked in a shape only the writing application understands. And the templates duplicate until a change has to be made in six places. I built this to solve each of those structurally rather than by discipline — and, as it turned out, to demonstrate why the test tier is not optional: a JWT/RBAC principal mismatch was failing every single permission check silently, and no amount of careful reading had surfaced it.',
    approach: [
      'Implemented the audit trail as an AOP cross-cutting concern over a redesigned schema, with CSV and JSON export. No business method contains logging code, so audit coverage cannot drift as features are added — the mechanism is structural, not a convention someone has to remember.',
      'Built the notification system and a transactional email pipeline as separate subsystems rather than as side effects of the domain code, so a failed send is a retryable event instead of a lost one.',
      'Added an RDF/JSON-LD linked-data layer with a custom ontology and a SPARQL endpoint. Records stay in PostgreSQL where transactions belong; the semantic view is a projection, not a second write path.',
      'Established the test tier from zero — Testcontainers for real database behaviour, GreenMail for the email pipeline, RestAssured for the API surface and Playwright for end-to-end. Audit and email correctness cannot be demonstrated against mocks; both are about what actually reached a real system.',
      'Refactored duplicated Thymeleaf markup into shared fragments and used the consolidation to introduce responsive layout, dark/light theming and accessibility in one place instead of six.',
    ],
    architecture: {
      summary:
        'Spring Boot services with AOP aspects intercepting persistence for audit; PostgreSQL holds transactional truth while an RDF/JSON-LD projection with a custom ontology exposes the same records through a SPARQL endpoint. Notifications and transactional email run as independent subsystems.',
      nodes: [
        { id: 'web', label: 'Thymeleaf UI', detail: 'shared fragments · theming · a11y', tier: 'client' },
        { id: 'sec', label: 'JWT / RBAC', detail: 'enforced at the service edge', tier: 'edge' },
        { id: 'svc', label: 'Spring Boot Services', detail: 'domain logic', tier: 'service' },
        { id: 'aop', label: 'AOP Audit Aspect', detail: 'intercepts persistence', tier: 'service' },
        { id: 'notify', label: 'Notification System', detail: 'independent subsystem', tier: 'service' },
        { id: 'mail', label: 'Email Pipeline', detail: 'transactional, retryable', tier: 'service' },
        { id: 'pg', label: 'PostgreSQL', detail: 'transactional records', tier: 'data' },
        { id: 'audit', label: 'Audit Store', detail: 'CSV / JSON export', tier: 'data' },
        { id: 'rdf', label: 'RDF / JSON-LD', detail: 'custom ontology', tier: 'data' },
        { id: 'sparql', label: 'SPARQL Endpoint', detail: 'graph queries', tier: 'external' },
      ],
      edges: [
        { from: 'web', to: 'sec' },
        { from: 'sec', to: 'svc' },
        { from: 'aop', to: 'svc', label: 'intercepts' },
        { from: 'aop', to: 'audit', label: 'writes trail' },
        { from: 'svc', to: 'notify' },
        { from: 'notify', to: 'mail' },
        { from: 'svc', to: 'pg' },
        { from: 'pg', to: 'rdf', label: 'projects' },
        { from: 'rdf', to: 'sparql' },
      ],
      decisions: [
        {
          decision: 'Audit as an aspect, never as a call at the call site.',
          rationale:
            'Hand-written audit lines stay correct exactly as long as every contributor remembers them. Interception makes coverage a property of the architecture instead of the reviewer’s attention.',
          tradeoff:
            'Control flow becomes less locally obvious — you cannot see the logging by reading the method. Mitigated by keeping pointcuts narrow and documented at the package boundary.',
        },
        {
          decision: 'RDF/JSON-LD as a read projection with its own ontology, not the system of record.',
          rationale:
            'Triple stores are excellent for relationship queries and poor at the transactional guarantees a records system needs. Splitting the roles lets each do what it is good at.',
          tradeoff:
            'The projection can lag, and the ontology is an artefact that must be maintained alongside schema changes.',
        },
        {
          decision: 'Real dependencies in tests — Testcontainers and GreenMail rather than mocks.',
          rationale:
            'Audit and email are claims about what reached a database and an SMTP server. A mock can only confirm the code believed it did.',
          tradeoff:
            'Slower suite and heavier CI. It is what surfaced the JWT/RBAC principal mismatch, so the cost is settled.',
        },
      ],
    },
    outcome: [
      'Audit coverage is structural: any persistence operation is recorded whether or not the developer writing it thought about auditing, with CSV/JSON export for the people who actually need to read it.',
      'Diagnosed a JWT/RBAC principal mismatch that was silently failing every permission check — a failure mode that produces no error and no log line, and that only a real end-to-end tier exposes.',
      'The same records answer transactional and graph-shaped questions through a SPARQL endpoint, with no second write path to keep in sync.',
      'Consolidating duplicated Thymeleaf markup into shared fragments turned responsive layout, dark/light theming and accessibility into single-location changes.',
      'This project is where I formed the position that cross-cutting concerns belong in the architecture rather than in the reviewer’s attention span — a view I have applied to every team codebase since.',
    ],
    headlineMetric: { value: '4 subsystems', label: 'Audit, notifications, email and linked data — built end to end' },
    stack: [
      'Spring Boot',
      'Java',
      'Thymeleaf',
      'PostgreSQL',
      'Spring AOP',
      'JWT / RBAC',
      'RDF / JSON-LD',
      'SPARQL',
      'Testcontainers',
      'Playwright',
    ],
    links: {
      // NEEDS-INPUT: not on github.com/meritshm441 — private, or hosted elsewhere?
      live: null,
      repo: null,
      privateNote: 'Repository link available on request.',
    },
  },

  {
    slug: 'shega-platform',
    title: 'Shega Media & DFS Ethiopia',
    context: 'Nedamco Africa · outsourced to Shega Media and Technology',
    year: 'Sep 2023 — Mar 2025',
    positioning:
      'Next.js platforms serving 50,000+ monthly active users at sub-2s loads, including a real-time exchange-rate tool that lifted engagement 15%.',
    role: 'Software Engineer — SEO-critical frontend, real-time data delivery, accessible component library and authentication across four backends.',
    problem:
      'Ethiopia’s leading tech news platform and its digital finance sibling had the same two demands pulling against each other. Editorial reach depends on search, so pages had to render fast and be crawlable, for 50,000+ monthly readers on connections that punish heavy payloads. The financial tooling on the same estate depends on data that is stale the moment it is fetched — exchange rates are not a page, they are a feed. On top of that the content came from four different backends (Appwrite, Strapi, Node.js services and a .NET team’s APIs), each with its own shape, and none of them a reason for a component to change.',
    approach: [
      'Rendered the editorial surfaces for search and speed with Next.js and TypeScript, holding a sub-2s load target for the reader-facing paths — the ones where 50,000+ monthly users actually are.',
      'Delivered live financial data over GraphQL and WebSockets on the Node.js services, rather than polling. Rates change continuously; a poll interval is either too slow to be trusted or too frequent to be affordable.',
      'Authored an accessible component library compliant with WCAG 2.2, making accessibility a property of the primitives instead of a review checklist. A checklist is applied when someone remembers; a component contract is applied every time it is used.',
      'Implemented NextAuth authentication flows with OAuth and JWT across the platform, so the several surfaces shared one identity path rather than each solving it locally.',
      'Consumed four backends — Appwrite, Strapi, Node.js and the .NET team’s APIs — behind a typed client layer so no backend’s payload shape reached a component, and worked directly with the .NET team to resolve data-flow and API defects rather than working around them.',
      'Translated high-fidelity Figma designs into pixel-accurate responsive components with Tailwind, Sass and Material UI, deployed on Vercel.',
    ],
    architecture: {
      summary:
        'Next.js renders editorial routes for search and speed on Vercel’s edge, while a WebSocket and GraphQL path over Node.js carries live financial data; four backends are normalised behind one typed client layer, with NextAuth providing a single identity path.',
      nodes: [
        { id: 'next', label: 'Next.js App', detail: 'SEO-critical rendering', tier: 'client' },
        { id: 'lib', label: 'Component Library', detail: 'WCAG 2.2 compliant', tier: 'client' },
        { id: 'client', label: 'Typed Client Layer', detail: 'normalises four backends', tier: 'client' },
        { id: 'auth', label: 'NextAuth', detail: 'OAuth · JWT', tier: 'edge' },
        { id: 'vercel', label: 'Vercel Edge', detail: 'delivery + caching', tier: 'edge' },
        { id: 'gql', label: 'GraphQL / WebSockets', detail: 'live exchange rates', tier: 'service' },
        { id: 'node', label: 'Node.js Services', detail: 'financial data', tier: 'service' },
        { id: 'dotnet', label: '.NET Backend', detail: 'partner team', tier: 'service' },
        { id: 'cms', label: 'Strapi / Appwrite', detail: 'editorial content', tier: 'data' },
      ],
      edges: [
        { from: 'next', to: 'lib' },
        { from: 'next', to: 'client' },
        { from: 'next', to: 'auth' },
        { from: 'next', to: 'vercel' },
        { from: 'client', to: 'gql' },
        { from: 'gql', to: 'node', label: 'streamed' },
        { from: 'client', to: 'dotnet' },
        { from: 'client', to: 'cms' },
      ],
      decisions: [
        {
          decision: 'WebSockets for the rate feed; request/response everywhere else.',
          rationale:
            'A persistent connection is worth its cost only where the data genuinely changes continuously. Exchange rates qualify; articles do not.',
          tradeoff:
            'Two data paths to build and monitor, and a connection lifecycle to handle on a page users leave open.',
        },
        {
          decision: 'Accessibility delivered as a component contract, not a checklist.',
          rationale:
            'WCAG 2.2 compliance enforced at review depends on the reviewer. Enforced in the primitives, it holds for every consumer by default.',
          tradeoff:
            'The primitives are stricter and less immediately flexible; deviating means arguing for it rather than just writing different markup.',
        },
        {
          decision: 'Four backends normalised behind one typed client layer.',
          rationale:
            'Appwrite, Strapi, Node and .NET each have their own shape and their own release cycle. Letting those reach components makes every backend change a frontend change.',
          tradeoff:
            'A mapping layer to maintain, and a deliberate lag between a backend adding a field and the UI being able to use it.',
        },
      ],
    },
    outcome: [
      '50,000+ monthly active users served at sub-2s load times on the SEO-critical editorial surfaces.',
      'A 15% increase in user engagement on the platform’s core exchange-rate tool after moving it to real-time delivery over GraphQL and WebSockets.',
      'Accessibility became structural through a WCAG 2.2-compliant component library rather than a recurring review burden.',
      'Four backends were consumed without their shapes leaking into components, and defects in the .NET data flow were resolved with that team rather than papered over.',
      'A unit testing suite on the media platform reduced regression risk during continuous editorial updates.',
    ],
    headlineMetric: { value: '50,000+ MAU', label: 'Sub-2s loads · +15% engagement on the core rate tool' },
    stack: ['Next.js', 'React', 'TypeScript', 'GraphQL', 'WebSockets', 'NextAuth', 'Tailwind CSS', 'Sass', 'Vitest'],
    links: {
      live: 'https://shega.co/',
      repo: null,
      privateNote: 'Company platforms — source not public.',
    },
    secondaryLinks: [{ label: 'DFS Ethiopia', url: 'https://digitalfinance.shega.co/' }],
  },

  {
    slug: 'heather-taupe',
    title: 'Heather Taupe',
    context: 'Nedamco Africa · design system, built from scratch',
    year: '2025 — present',
    positioning:
      'A token-based dark-theme design system with a headless component layer — built so a visual decision is made once, in one place, and cannot be quietly overridden downstream.',
    role: 'Creator and maintainer — token architecture, headless primitives, theming model and adoption path.',
    problem:
      'Design systems usually fail in the same direction. They ship a component library, the components do not cover an edge case, someone reaches past them with a one-off style, and within two quarters the system describes only part of what is on screen. The root cause is that the components are the product — so the moment a component does not fit, the system has nothing left to offer. The V2 platform needed a coherent dark-theme interface across typography, modals, forms and navigation, and needed it to stay coherent as features arrived faster than any central team could review them.',
    approach: [
      'Made tokens the primitive and components a consumer. Every value ships as a design token; the component layer references semantic tokens only, so custom work outside the library still lands inside the system.',
      'Built the components headless — behaviour, state and accessibility separated from presentation. A headless primitive that does not fit a design can be restyled; a styled component that does not fit gets replaced by a one-off, which is how systems lose coverage.',
      'Covered the primitives that actually carry an application: typography, modals, forms and navigation. Those are where inconsistency shows first and where accessibility is most often lost.',
      'Defined the system dark-theme-first. Retrofitting dark onto a light-first palette produces contrast failures in exactly the dense, data-heavy surfaces this platform is made of.',
      'Used Tailwind CSS v4 with the token layer as the single configuration surface, so the system has one place to edit rather than a config file and a stylesheet that can disagree.',
    ],
    architecture: {
      summary:
        'A layered token graph — raw ramps feed semantic aliases, which feed the Tailwind v4 theme — consumed by a headless component layer that owns behaviour and accessibility while presentation stays entirely in tokens.',
      nodes: [
        { id: 'raw', label: 'Raw Ramps', detail: 'colour · type · space steps', tier: 'data' },
        { id: 'sem', label: 'Semantic Aliases', detail: 'surface · ink · rule · accent', tier: 'service' },
        { id: 'theme', label: 'Theme Layer', detail: 'dark-first, runtime swap', tier: 'edge' },
        { id: 'tw', label: 'Tailwind v4 Theme', detail: 'single config surface', tier: 'client' },
        { id: 'headless', label: 'Headless Primitives', detail: 'behaviour + a11y', tier: 'client' },
        { id: 'ui', label: 'Typography · Modals · Forms · Nav', detail: 'the covered surface', tier: 'client' },
        { id: 'custom', label: 'Bespoke UI', detail: 'still token-bound', tier: 'client' },
      ],
      edges: [
        { from: 'raw', to: 'sem', label: 'aliased' },
        { from: 'sem', to: 'theme' },
        { from: 'theme', to: 'tw' },
        { from: 'tw', to: 'headless' },
        { from: 'headless', to: 'ui' },
        { from: 'tw', to: 'custom' },
      ],
      decisions: [
        {
          decision: 'Tokens are the product; the component library is one consumer.',
          rationale:
            'It keeps bespoke work inside the system. The usual failure — a one-off style escaping the design language — stops being possible when the escape hatch still resolves to system tokens.',
          tradeoff:
            'Less out-of-the-box for a team that just wants components; the system asks consumers to understand a layer of indirection.',
        },
        {
          decision: 'Headless primitives rather than styled components.',
          rationale:
            'Behaviour and accessibility are the expensive, easily-broken parts and are worth centralising. Presentation is the part teams legitimately need to vary.',
          tradeoff:
            'Every consumer must apply presentation deliberately, so first use is slower than dropping in a pre-styled component.',
        },
        {
          decision: 'Dark-theme-first token definition.',
          rationale:
            'Dark retrofitted onto a light-first palette fails on contrast in dense data surfaces, which is most of this platform. Defining it first makes the hard case the default case.',
          tradeoff:
            'The light theme becomes the derived one and needs its own contrast verification rather than inheriting it.',
        },
      ],
    },
    outcome: [
      'A complete reusable library of primitives covering typography, modals, forms and navigation — the surface where inconsistency and accessibility gaps show up first.',
      'Visual decisions live in the token layer, so changing the palette or type scale propagates everywhere, including to UI the component library never anticipated.',
      'Headless primitives kept behaviour and accessibility centralised while leaving presentation free, which is what stopped teams from reaching for one-off components.',
      'The system was the substrate for the V2 migration — the design system and the platform architecture were built to fit each other rather than reconciled afterwards.',
    ],
    headlineMetric: { value: 'From scratch', label: 'Token layer plus headless primitives across the platform' },
    stack: ['Design tokens', 'Tailwind CSS v4', 'Vue 3', 'TypeScript', 'Headless components', 'WCAG 2.2'],
    links: {
      live: null,
      repo: null,
      privateNote: 'Internal to the Nedamco Africa platform — walkthrough available on request.',
    },
  },
]

export const projectBySlug = (slug: string): CaseStudy | undefined =>
  projects.find((p) => p.slug === slug)
