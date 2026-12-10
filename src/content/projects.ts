import type { CaseStudy } from '@/types'

/* ---------------------------------------------------------------------------
 * Selected work. Every claim traces to the CV (or, for Frameline, to that
 * repository's README and docs/BRIEF.md); nothing is embellished past it.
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
      'Built the platform’s multi-agent AI assistant as a surface on the same architecture. The useful answers came from different specialist agents, so the conversation is the durable object and the agent is a property of a turn within it — switching specialist changes who answers next rather than starting a new session, which is the only reason to offer switching at all. History is persisted and the view derived from it, so a reload resumes instead of restarts.',
      'Made that assistant’s streaming render incrementally with partial-token safety. Responses arrive token by token as Markdown and mathematical notation, where a half-arrived code fence or maths expression is not merely incomplete but syntactically wrong; unterminated constructs render as pending rather than being parsed as broken, so the transcript never flickers through a malformed state on its way to being correct.',
      'Introduced the engineering guardrails as part of the migration, not after it: Vitest, Tailwind class sorting, pre-commit hooks, and environment-variable-driven configuration.',
    ],
    architecture: {
      summary:
        'Modular Vue 3 client with single-responsibility Pinia stores over shared composables; Azure MSAL v3 acquires tokens for a default-deny, location-scoped permission layer in Django/DRF, which serves COG raster tiles and GeoJSON overlays from PostgreSQL/PostGIS to Mapbox GL. The AI assistant rides the same client architecture: a runtime agent registry picks the specialist, streamed tokens render incrementally through a partial-safe Markdown and maths pipeline, and the persisted conversation store is the source of truth the view derives from.',
      nodes: [
        { id: 'ui', label: 'Vue 3 Client', detail: 'TypeScript · modular V2', tier: 'client' },
        { id: 'stores', label: 'Pinia Stores', detail: 'single-responsibility modules', tier: 'client' },
        { id: 'comp', label: 'Shared Composables', detail: 'REST · fetching · map init', tier: 'client' },
        { id: 'map', label: 'Mapbox GL', detail: 'raster tiles + vector overlays', tier: 'client' },
        { id: 'ds', label: 'Design System', detail: 'Tailwind v4 tokens · headless', tier: 'client' },
        { id: 'chat', label: 'AI Chat Interface', detail: 'persisted conversation store', tier: 'client' },
        { id: 'render', label: 'Incremental Renderer', detail: 'Markdown + maths, partial-safe', tier: 'client' },
        { id: 'registry', label: 'Agent Registry', detail: 'runtime specialist switching', tier: 'client' },
        { id: 'msal', label: 'Azure MSAL v3', detail: 'token acquisition', tier: 'edge' },
        { id: 'authz', label: 'Default-Deny Authz', detail: 'security group → tenant', tier: 'edge' },
        { id: 'stream', label: 'Streaming Transport', detail: 'real-time token delivery', tier: 'edge' },
        { id: 'drf', label: 'Django / DRF', detail: 'platform API', tier: 'service' },
        { id: 'geo', label: 'Geospatial API', detail: 'COG tiles · GeoJSON', tier: 'service' },
        { id: 'agents', label: 'GPT Multi-Agent Backend', detail: 'specialist agents', tier: 'service' },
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
        { from: 'registry', to: 'agents', label: 'selects specialist' },
        { from: 'agents', to: 'stream' },
        { from: 'stream', to: 'render', label: 'tokens' },
        { from: 'render', to: 'chat', label: 'commits turn' },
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
        {
          decision: 'One conversation, many agents — not one conversation per agent.',
          rationale:
            'Users arrive with a question, not with a choice of specialist. Preserving the thread across a switch is what makes switching worth offering at all; separate chats per agent is just a restart with extra steps.',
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
      ],
    },
    outcome: [
      'The V2 architecture landed as a migration rather than a rewrite — the legacy monolith moved into a modular Vue 3 + TypeScript structure without stopping delivery.',
      'Authorization is a designed layer, not an accumulation: security-group-to-tenant mapping, default-deny, automated provisioning and a group-overage fallback, covered by a 45-test suite.',
      'The geospatial layer serves COG raster tiles and GeoJSON overlays to Mapbox from PostGIS — built to fit how a map actually consumes data rather than what was easiest to expose.',
      'Guardrails took environment-related deployment errors to zero and measurably cut onboarding time for new team members.',
      'The multi-agent assistant shipped to production: users move between specialist agents inside a single conversation with the thread intact, streamed Markdown and mathematical notation render without passing through a broken intermediate state, and conversations survive reload — which is what moved it from something people tried to something they returned to. Adding a specialist is a registration against an existing contract, not a new interface path.',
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
      'GPT APIs',
      'Real-time streaming',
    ],
    links: {
      live: null,
      repo: null,
      privateNote: 'Proprietary — private network (Nedamco Africa). Architecture discussed here, source not public.',
    },
  },

  /* Sourced only from frameline/README.md and frameline/docs/BRIEF.md
     (github.com/meritshm441/frameline). No usage metrics exist, so none are
     claimed. */
  {
    slug: 'frameline',
    title: 'Frameline',
    context: 'Personal project · Nuxt 4 · live and open source',
    year: 'Oct 2026',
    positioning:
      'A cinematic atlas for discovering films by mood, place, time, colour and connection — five interactive “wings” over the TMDB API instead of another wall of posters, with no paid services and no database.',
    // NEEDS-INPUT: confirm how you want your role framed. The brief in
    // docs/BRIEF.md is written as instructions to an AI pair-programmer; say
    // whether to mention AI-assisted development here (it ties in with AES).
    role: 'Concept, product brief, architecture decisions and delivery — the brief and its decision log in the repository are mine, and all seven phases shipped.',
    problem:
      'Movie discovery tools mostly look the same: horizontal rows of posters, an autoplay hero banner and a catalogue to scroll. Frameline set out to be the opposite — a place to wander film history by mood, place, time, colour and connection, closer to a film archive, a museum exhibit and a travel journal than to a streaming service. That brief came with hard constraints: every TMDB call had to stay on the server so the token is never exposed, no paid services, no accounts and no backend database, and every drag-driven interaction had to be usable from a keyboard and server-renderable without hydration mismatches.',
    approach: [
      'Replaced the catalogue with five wings, each answering a different question: Compass (“What kind of night is it?” on a 2D Light↔Heavy / Calm↔Intense mood dial, returning exactly three films), Atlas (an Equal Earth world map of national cinema with passport stamps), Time Machine (a 1920-to-today timeline that restyles the whole page by decade), Spectrum (films by the dominant colour of their poster on an OKLCH wheel) and Journal (an account-free watch log of ticket stubs). Every film also gets a Dossier page with official trailers, cast, a Double Feature pairing and a force-directed Constellation of connected films.',
      'Routed every TMDB request through Nuxt server routes (server/api/*) cached with defineCachedEventHandler — one hour for discovery-style queries, a day for film details — so the token never reaches the client and repeat requests are served from cache.',
      'Made the URL the state for each wing — Compass (?x&y&runtime&company&seed), Atlas (?country&from&to), Time Machine (?year) and Spectrum (?hue&vivid) — so a programme or view is shareable and renders on the server.',
      'Used D3 for the maths only — map projection, zoom and the force simulation — and let Vue render the SVG, so Constellation nodes are real, keyboard-focusable links with a text index alongside.',
      'Gave every drag interaction a keyboard route: hidden native range inputs on the mood dial, the Time Machine ruler (arrows ±1 year, Page Up/Down ±10, Home/End) and the Spectrum wheel, plus a country finder and preset buttons. prefers-reduced-motion is respected and the film grain and vignette can be switched off.',
      'Kept it free of paid services and databases: the map is D3 with world-atlas TopoJSON instead of Mapbox, and the journal, passport and colour cache live in localStorage with every storage call wrapped in try/catch and every import validated.',
    ],
    architecture: {
      summary:
        'A Nuxt 4 app on Vercel. Pages for the five wings and the Dossier call typed Nuxt server routes, which are the only code that talks to TMDB and cache its responses. D3 computes projections, zoom and force layouts while Vue renders the SVG; poster colours are extracted client-side on a canvas; personal data (journal, passport, colour cache, watch region) stays in the browser’s localStorage.',
      nodes: [
        { id: 'pages', label: 'Nuxt 4 Pages', detail: 'Compass · Atlas · Time Machine · Spectrum · Journal · Dossier', tier: 'client' },
        { id: 'd3', label: 'D3', detail: 'projection · zoom · force simulation', tier: 'client' },
        { id: 'svg', label: 'Vue-rendered SVG', detail: 'focusable nodes · text index', tier: 'client' },
        { id: 'swatch', label: 'Canvas Colour Reader', detail: 'OKLab hue bins, chroma-weighted', tier: 'client' },
        { id: 'ui', label: 'Nuxt UI + Tailwind v4', detail: 'dark editorial theme · era tokens', tier: 'client' },
        { id: 'url', label: 'URL State', detail: 'shareable · server-rendered', tier: 'edge' },
        { id: 'routes', label: 'Nuxt Server Routes', detail: 'server/api/* · token stays here', tier: 'edge' },
        { id: 'cache', label: 'defineCachedEventHandler', detail: '1 h discovery · 24 h details', tier: 'service' },
        { id: 'local', label: 'localStorage', detail: 'journal · passport · swatches · region', tier: 'data' },
        { id: 'topo', label: 'world-atlas TopoJSON', detail: 'Natural Earth 1:110m', tier: 'data' },
        { id: 'tmdb', label: 'TMDB API', detail: 'films · people · discover', tier: 'external' },
        { id: 'jw', label: 'JustWatch via TMDB', detail: 'official watch providers', tier: 'external' },
        { id: 'yt', label: 'YouTube (nocookie)', detail: 'official trailers only', tier: 'external' },
      ],
      edges: [
        { from: 'pages', to: 'url', label: 'reads / writes state' },
        { from: 'pages', to: 'd3' },
        { from: 'd3', to: 'svg', label: 'coordinates' },
        { from: 'pages', to: 'swatch' },
        { from: 'swatch', to: 'local', label: 'caches swatches' },
        { from: 'pages', to: 'local', label: 'journal · passport' },
        { from: 'd3', to: 'topo' },
        { from: 'pages', to: 'routes', label: 'typed fetch' },
        { from: 'routes', to: 'cache' },
        { from: 'cache', to: 'tmdb', label: 'bearer token' },
        { from: 'tmdb', to: 'jw', label: 'watch providers' },
        { from: 'pages', to: 'yt', label: 'trailer modal' },
      ],
      decisions: [
        {
          decision: 'D3 and world-atlas TopoJSON for the Atlas instead of Mapbox GL.',
          rationale:
            'The original brief specified Mapbox. Dropping it removed the only paid service and the only public token, which kept the project free of paid services.',
          tradeoff:
            'Projection, zoom and map gestures had to be built rather than configured — including cooperative gestures (Ctrl/⌘ + wheel or pinch to zoom, two fingers to pan) so the page still scrolls.',
        },
        {
          decision: 'D3 computes, Vue renders.',
          rationale:
            'Letting D3 own the DOM would have produced SVG shapes with no link semantics. With Vue rendering, every node in the Constellation is a real link that a keyboard and a screen reader can reach.',
          tradeoff:
            'Server and client must produce identical markup. Node’s and the browser’s Math.sin can differ in the last digit, so SVG coordinates are rounded to two decimals to avoid hydration mismatches.',
        },
        {
          decision: 'A fixed country-name table instead of Intl.DisplayNames.',
          rationale:
            'Intl.DisplayNames output varies by ICU version, so server and browser could disagree on a country’s name and break hydration.',
          tradeoff:
            'A numeric-to-alpha-2 code table and fixed names to maintain in shared/utils/atlas.ts — which also made room for historical countries (USSR, Czechoslovakia, Yugoslavia) linked to their successor states.',
        },
        {
          decision: 'Dominant colour from chroma-weighted OKLab hue bins, not an average.',
          rationale:
            'A plain average turns every poster brown, and the most common pixel is usually black. Binning colourful pixels by hue and taking the heaviest bin finds the colour a person would actually name.',
          tradeoff:
            'Extraction runs in the browser on every poster in a pool of about 190 films, so results are cached in localStorage and posters that cannot be read are left off the wheel rather than guessed.',
        },
        {
          decision: 'Era-scaled vote floors in the Time Machine.',
          rationale:
            'Raw popularity surfaces near-empty records, and a 1920s classic has a hundredth of the votes of a 2010s one. Scaling the floor by era, and stepping it down a 1000→50 ladder until ten films qualify, keeps every year’s honour roll meaningful.',
          tradeoff:
            'The ranking is a judgement encoded in thresholds rather than a neutral sort, and it has to be revisited if TMDB’s vote distribution shifts.',
        },
      ],
    },
    outcome: [
      'All seven phases of the build brief shipped and are live at frameline-eta.vercel.app: the five wings, the film Dossier and person pages.',
      'The TMDB token never reaches the browser — every request goes through a cached Nuxt server route.',
      'Every drag interaction has a keyboard equivalent, motion respects prefers-reduced-motion, and the grain and vignette can be turned off.',
      'No paid services, no database and no account: the journal and passport live in the browser, with validated JSON export and import that merges rather than overwrites.',
      'Views are shareable by URL and server-rendered, with hydration-safe SVG and country names.',
      'Along the way, diagnosed an @nuxt/image 2.1 behaviour where a bare sizes="100vw" resolves to a 1px screen and serves 92px images; breakpoint-less sizes are written as xs:100vw instead.',
    ],
    headlineMetric: {
      value: '5 wings',
      label: 'Mood, place, time, colour and connection — no paid services, no database',
    },
    stack: [
      'Nuxt 4',
      'Vue 3',
      'TypeScript',
      'D3',
      'Nuxt UI',
      'Tailwind CSS v4',
      '@nuxt/image',
      'TMDB API',
    ],
    links: {
      live: 'https://frameline-eta.vercel.app',
      repo: 'https://github.com/meritshm441/frameline',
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
    year: 'Nov 2023 — Mar 2025',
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
