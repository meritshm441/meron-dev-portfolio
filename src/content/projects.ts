import type { CaseStudy } from '@/types'

/* ---------------------------------------------------------------------------
 * Selected work. Format is fixed: Problem → Approach → Architecture → Outcome.
 *
 * `links.live` / `links.repo` are null where the work is client-owned; the UI
 * renders `privateNote` instead of a dead link. Fill in the ones you can share.
 * ------------------------------------------------------------------------- */

export const projects: CaseStudy[] = [
  {
    slug: 'ccw-digital-twin',
    title: 'CCW Digital Twin Platform',
    context: 'Product engineering · Netherlands-HQ organisation',
    year: '2024 — present',
    positioning:
      'A geospatial digital twin where map state, identity and an AI co-pilot share one coherent client architecture instead of three competing ones.',
    role: 'Frontend lead — owned the client architecture, map rendering layer and auth integration end to end.',
    problem:
      'The platform had to put a live digital twin of physical infrastructure in front of operational users: thousands of geospatial features on a map, filtered and cross-referenced in real time, behind enterprise identity, with an AI co-pilot answering questions about whatever the user is currently looking at. Each of those three demands pulls the client in a different direction. Map interaction wants imperative, frame-rate-sensitive control. Enterprise identity wants token lifecycles and silent renewal. A co-pilot wants a serialisable description of application state it can reason over. Built naively they produce three parallel state models that disagree — and the disagreement surfaces as a map showing one thing while the assistant claims another.',
    approach: [
      'Made view state the single serialisable source of truth. Viewport, active filters, selection and layer visibility live in one typed store; the map is a subscriber that reconciles against it, never an owner of it. That one decision is what makes the co-pilot possible — the assistant is handed the same state object the UI renders from, so it cannot describe a view that does not exist.',
      'Kept Mapbox GL JS outside Vue’s reactivity entirely. The GL instance and its sources are held in non-reactive refs behind a composable facade; Vue drives it through explicit diffs. Proxying a GL map costs frames on every pan, and the bug it produces is a stutter nobody can attribute.',
      'Pushed geospatial filtering to whichever side owns the cost. Attribute filtering that the client already has data for resolves locally against the loaded source; anything requiring an unloaded extent or a spatial join goes to the geospatial API. Users get instant response on the common path without the client pretending to be a spatial database.',
      'Owned the Azure AD integration as a boundary, not a bolt-on. One acquisition layer handles interactive login, silent renewal and per-audience tokens; the map API client and the Microsoft Graph client each request their own scope through it. No component ever touches a token.',
      'Treated the co-pilot as a constrained tool-caller over the state contract, not a free-form chat pane. It reads the same typed view state and invokes a small set of intent handlers the client exposes — so its answers stay consistent with the rendered map by construction.',
    ],
    architecture: {
      summary:
        'A Vue 3 client with one authoritative view-state store; Mapbox GL sits behind a reconciling facade, the AI co-pilot reads the same state contract, and every outbound call passes through a single Azure AD token layer to a Django/DRF geospatial backend.',
      nodes: [
        { id: 'ui', label: 'Vue 3 Client', detail: 'Composition API · TS', tier: 'client' },
        { id: 'state', label: 'View-State Store', detail: 'viewport · filters · selection', tier: 'client' },
        { id: 'map', label: 'Map Facade', detail: 'Mapbox GL JS, non-reactive', tier: 'client' },
        { id: 'copilot', label: 'AI Co-pilot', detail: 'tool-calling over state contract', tier: 'client' },
        { id: 'auth', label: 'Token Layer', detail: 'Azure AD · per-audience scopes', tier: 'edge' },
        { id: 'api', label: 'Django / DRF', detail: 'geospatial API', tier: 'service' },
        { id: 'geo', label: 'Spatial Store', detail: 'features · tiles', tier: 'data' },
        { id: 'graph', label: 'Microsoft Graph', detail: 'org & user context', tier: 'external' },
      ],
      edges: [
        { from: 'ui', to: 'state', label: 'reads / dispatches' },
        { from: 'state', to: 'map', label: 'diffs' },
        { from: 'state', to: 'copilot', label: 'serialised context' },
        { from: 'copilot', to: 'ui', label: 'intent handlers' },
        { from: 'ui', to: 'auth' },
        { from: 'auth', to: 'api', label: 'bearer' },
        { from: 'auth', to: 'graph', label: 'bearer' },
        { from: 'api', to: 'geo' },
      ],
      decisions: [
        {
          decision: 'Mapbox GL held outside Vue reactivity, driven by explicit diffs.',
          rationale:
            'A GL map mutates internal structures on every frame. Wrapping it in a reactive proxy means the framework observes work it can do nothing useful about, and pan/zoom cost climbs with feature count.',
          tradeoff:
            'Synchronising store state to the map becomes manual and must be written and tested deliberately. Bought with a facade whose reconcile path is the only place that translation exists.',
        },
        {
          decision: 'One serialisable view-state contract shared by the UI and the co-pilot.',
          rationale:
            'An assistant that infers context from a separate channel will eventually describe a state the user is not looking at. Sharing the contract makes that class of bug unrepresentable.',
          tradeoff:
            'View state has to stay strictly serialisable — no live object handles in the store — which constrains what may be cached there and pushes derived data into computed selectors.',
        },
        {
          decision: 'Hybrid filtering: local where data is resident, server-side where it is not.',
          rationale:
            'Round-tripping a filter the client can already answer wastes the latency budget on the most frequent interaction in the product.',
          tradeoff:
            'Two filter implementations must agree. Kept honest by expressing filters as one declarative predicate type compiled to either a GL filter expression or an API query.',
        },
      ],
    },
    outcome: [
      'Map interaction stays responsive at production feature volumes, because the expensive path — GL rendering — was never put behind the reactivity system in the first place.',
      'The co-pilot cannot contradict the map. Every answer is derived from the exact state object the view rendered from, which removed a whole category of trust-eroding bug before it could ship.',
      'Auth stopped being a recurring cost. New API surfaces get a scope and a client; token lifecycle, renewal and failure handling were solved once at the boundary.',
      'The state contract became the team’s shared vocabulary — feature work is now scoped in terms of what it adds to view state, which made parallel work across the split team tractable.',
    ],
    headlineMetric: { value: 'End to end', label: 'Client architecture, map layer & auth boundary owned' },
    stack: ['Vue 3', 'TypeScript', 'Mapbox GL JS', 'Azure AD', 'Microsoft Graph', 'Django', 'DRF'],
    links: {
      live: null,
      repo: null,
      privateNote: 'Client-owned product — architecture discussed here, source not public.',
    },
  },

  {
    slug: 'multi-agent-chat',
    title: 'Multi-Agent Chat Interface',
    context: 'Production LLM product surface',
    year: '2024',
    positioning:
      'A production GPT-powered interface where several agents work a single conversation and the user never loses track of who is doing what.',
    role: 'Frontend owner — streaming architecture, agent-state model and failure behaviour.',
    problem:
      'Single-agent chat UI is a solved shape. Multi-agent is not: several agents act on one conversation, concurrently, at different speeds, some producing tool calls whose results only make sense once another agent has finished. The naive port of a single-stream chat UI collapses under this — tokens from different agents interleave into one column, a slow agent appears frozen, and a mid-stream failure leaves a half-written message with no indication whether it is still coming. The hard problem was never rendering text; it was making concurrent, partially-failed, out-of-order work legible in real time.',
    approach: [
      'Modelled a message as a state machine, not a string. Every turn is explicitly queued, streaming, awaiting-tool, complete or failed. The renderer is a pure function of that state, so a stalled agent shows as stalled instead of as an empty bubble the user reads as broken.',
      'Gave each agent its own independent stream lane with its own lifecycle. Lanes compose into the transcript at render time rather than being merged at ingest, so one agent’s slow or failed stream cannot corrupt another’s output ordering.',
      'Decoupled token arrival from paint. Incoming chunks land in a buffer drained on an animation frame — streaming at token rate would otherwise trigger layout on every chunk and make a fast response feel worse than a slow one.',
      'Made partial failure a first-class rendered state. A turn that dies mid-stream keeps its received content, is visibly marked incomplete, and offers retry of just that turn. Discarding partial output punishes the user for the system’s fault.',
      'Kept tool calls visible but subordinate — collapsed by default, expandable to full arguments and results. Operators debugging agent behaviour need them; everyone else needs them out of the way.',
    ],
    architecture: {
      summary:
        'Per-agent stream lanes feed a state-machine message store; a frame-batched buffer decouples token arrival from rendering, and the transcript view composes lanes into one ordered thread at paint time.',
      nodes: [
        { id: 'view', label: 'Transcript View', detail: 'composes lanes', tier: 'client' },
        { id: 'store', label: 'Turn State Machine', detail: 'queued → streaming → done/failed', tier: 'client' },
        { id: 'buffer', label: 'Frame Buffer', detail: 'rAF-batched drain', tier: 'client' },
        { id: 'lanes', label: 'Agent Lanes', detail: 'independent lifecycles', tier: 'client' },
        { id: 'tools', label: 'Tool-Call Panel', detail: 'collapsed by default', tier: 'client' },
        { id: 'gw', label: 'Streaming Gateway', detail: 'SSE fan-in', tier: 'edge' },
        { id: 'orch', label: 'Agent Orchestrator', detail: 'GPT model calls', tier: 'service' },
      ],
      edges: [
        { from: 'orch', to: 'gw' },
        { from: 'gw', to: 'lanes', label: 'per-agent events' },
        { from: 'lanes', to: 'buffer' },
        { from: 'buffer', to: 'store', label: 'batched commit' },
        { from: 'store', to: 'view' },
        { from: 'store', to: 'tools' },
      ],
      decisions: [
        {
          decision: 'Turns are state machines; the view is a pure function of turn state.',
          rationale:
            'Concurrency plus partial failure produces states a boolean `isLoading` cannot express. Enumerating them means every state has a deliberate visual, including the ugly ones.',
          tradeoff:
            'More upfront modelling and more render branches than a naive chat list. Pays for itself the first time a stream dies in production.',
        },
        {
          decision: 'Frame-batched token buffer instead of per-chunk reactive writes.',
          rationale:
            'Token-rate reactive updates schedule layout far more often than the display can show, so a faster stream produces a jankier read.',
          tradeoff:
            'Adds a frame of latency and a buffer to reason about during teardown — worth it for stable frame pacing at speed.',
        },
        {
          decision: 'Lanes merged at render, not at ingest.',
          rationale:
            'Merging on arrival bakes in an ordering that later events can invalidate, and one failed stream can then corrupt a neighbour’s transcript position.',
          tradeoff:
            'Composition work happens on every render pass; kept cheap by memoising per-lane segments and only recomposing changed lanes.',
        },
      ],
    },
    outcome: [
      'Concurrent agent activity is legible at a glance — who is working, who is waiting on a tool, who failed — which was the difference between a demo and something people trusted in production.',
      'Streaming stays smooth at high token rates because paint is decoupled from arrival, not because the stream was throttled.',
      'Mid-stream failures degrade instead of erasing: partial content survives, the incomplete state is explicit, and retry is scoped to the failed turn.',
      'The turn state machine became the contract between frontend and orchestrator — new agent types plug into existing states rather than requiring new UI.',
    ],
    headlineMetric: { value: 'In production', label: 'Concurrent multi-agent streaming UI' },
    stack: ['TypeScript', 'React', 'SSE / streaming', 'GPT APIs', 'State machines'],
    links: {
      live: null,
      repo: null,
      privateNote: 'Production system — implementation details generalised.',
    },
  },

  {
    slug: 'nib-crms',
    title: 'NIB-CRMS',
    context: 'Personal project · full-stack ownership',
    year: '2023 — 2024',
    positioning:
      'A customer records system I built end to end to prove out cross-cutting concerns properly: AOP audit trail, RDF/linked-data layer and a SPARQL endpoint over ordinary relational data.',
    role: 'Sole engineer — schema, security model, audit architecture, semantic layer and UI.',
    problem:
      'Records systems accumulate the same three failures. Audit logging gets written by hand at each call site, so it is inconsistent within a quarter and absent within a year. Authorisation gets scattered across controllers until nobody can state who can see what. And the data, though richly related, stays locked in a shape only the application that wrote it can interpret. I wanted to build the version where each of those is solved structurally rather than by discipline — and to do it on a stack where the mechanisms are explicit enough to be worth studying.',
    approach: [
      'Implemented the audit trail as an AOP cross-cutting concern. Aspects intercept persistence operations and record actor, entity, before/after state and timestamp centrally. No business method contains logging code, so audit coverage cannot drift as features are added — the mechanism is structural, not a convention someone has to remember.',
      'Owned the authorisation layer end to end: JWT authentication with role-based access enforced at the service boundary rather than in view templates. Roles resolve to permissions in one place; templates only ever ask whether a permission is held.',
      'Added an RDF/linked-data layer over the relational model, mapping entities and relationships to a published vocabulary. Records stay in PostgreSQL where transactions belong; the semantic view is a projection, not a second write path.',
      'Exposed a SPARQL endpoint so the graph could be queried on its own terms — federated, relationship-first questions that a REST surface would have needed a bespoke endpoint per question to answer.',
      'Kept the UI server-rendered with Thymeleaf deliberately. For a records system, server rendering means the authorisation boundary and the render boundary are the same boundary — an unauthorised field is never serialised to the client at all.',
    ],
    architecture: {
      summary:
        'Spring Boot service with AOP aspects wrapping the persistence layer for audit and security; PostgreSQL holds transactional truth while an RDF projection exposes the same records through a SPARQL endpoint.',
      nodes: [
        { id: 'web', label: 'Thymeleaf UI', detail: 'server-rendered', tier: 'client' },
        { id: 'sec', label: 'JWT / RBAC', detail: 'enforced at service edge', tier: 'edge' },
        { id: 'svc', label: 'Spring Boot Services', detail: 'domain logic', tier: 'service' },
        { id: 'aop', label: 'AOP Aspects', detail: 'audit · authorisation', tier: 'service' },
        { id: 'pg', label: 'PostgreSQL', detail: 'transactional records', tier: 'data' },
        { id: 'audit', label: 'Audit Store', detail: 'immutable trail', tier: 'data' },
        { id: 'rdf', label: 'RDF Projection', detail: 'linked-data mapping', tier: 'data' },
        { id: 'sparql', label: 'SPARQL Endpoint', detail: 'graph queries', tier: 'external' },
      ],
      edges: [
        { from: 'web', to: 'sec' },
        { from: 'sec', to: 'svc' },
        { from: 'aop', to: 'svc', label: 'intercepts' },
        { from: 'aop', to: 'audit', label: 'writes trail' },
        { from: 'svc', to: 'pg' },
        { from: 'pg', to: 'rdf', label: 'projects' },
        { from: 'rdf', to: 'sparql' },
      ],
      decisions: [
        {
          decision: 'Audit as an aspect, never as a call at the call site.',
          rationale:
            'Hand-written audit lines are correct exactly as long as every contributor remembers them. Interception makes coverage a property of the architecture.',
          tradeoff:
            'Control flow becomes less locally obvious — you cannot see the logging by reading the method. Mitigated by keeping aspects few, narrowly pointcut and documented at the package boundary.',
        },
        {
          decision: 'RDF as a read projection, not the system of record.',
          rationale:
            'Triple stores are excellent for relationship queries and poor for the transactional guarantees a records system needs. Splitting the roles keeps both honest.',
          tradeoff:
            'The projection can lag and the mapping is an artefact that must be maintained alongside schema changes.',
        },
        {
          decision: 'Server-rendered UI for an authorisation-heavy domain.',
          rationale:
            'When render and authorisation share a boundary, unauthorised data is never serialised — the strongest form of field-level access control available.',
          tradeoff:
            'Gives up rich client interactivity. Correct for this domain; would be the wrong call for the digital twin.',
        },
      ],
    },
    outcome: [
      'Audit coverage is structural: any persistence operation is recorded whether or not the developer writing it thought about auditing.',
      'Authorisation is answerable — "who can see what" resolves in one place instead of being reconstructed by reading controllers.',
      'The same records answer both transactional and graph-shaped questions, without a second write path or a sync job to keep consistent.',
      'The project is where I formed the position that cross-cutting concerns belong in the architecture rather than in the reviewer’s attention span — a view I have applied to every team codebase since.',
    ],
    headlineMetric: { value: 'Sole author', label: 'Schema, security, audit, semantic layer & UI' },
    stack: ['Spring Boot', 'Java', 'Thymeleaf', 'PostgreSQL', 'Spring AOP', 'JWT / RBAC', 'RDF', 'SPARQL'],
    links: {
      // NEEDS-INPUT: public repo URL, if you want it linked.
      live: null,
      repo: null,
      privateNote: 'Repository link available on request.',
    },
  },

  {
    slug: 'shega-media-platform',
    title: 'Shega Media Platform',
    context: 'Media & data platform · 50k+ monthly active users',
    year: '2022 — 2023',
    positioning:
      'A Next.js media platform serving 50k+ MAU, restructured as independently deployable micro-frontends so editorial and product could ship without waiting on each other.',
    role: 'Senior frontend engineer — micro-frontend architecture and delivery boundaries.',
    problem:
      'The platform carried two workloads with incompatible rhythms in one deployable. Editorial surfaces — articles, indexes, landing pages — change constantly, are read-heavy and must be fast for a first-time reader on a mid-range phone. Product surfaces — data tooling and authenticated views — change on a slower, more deliberate cycle. Sharing one build meant a small editorial change re-deployed everything, release coordination became the bottleneck, and no team could tune performance for its own surface. At 50k+ MAU the cost of a bad deploy is not theoretical.',
    approach: [
      'Split along the deployment seam rather than the code seam. The boundary was drawn where release cadence differs, not where the folder structure suggested — teams that ship on different rhythms should not share a build artefact.',
      'Used Module Federation so surfaces load each other at runtime and deploy independently. A remote can ship without a host rebuild, which is the entire point; anything less is a monorepo with extra ceremony.',
      'Made the shared contract small and versioned deliberately — design tokens, the shell, auth context and a handful of primitives. Every addition to shared surface is a future coordinated deploy, so shared code had to justify itself.',
      'Pinned shared singletons explicitly. Framework and router are shared and version-locked; loading two React instances is the failure mode that makes teams abandon micro-frontends, and it is prevented at configuration time, not discovered in production.',
      'Held per-surface performance budgets. Editorial routes carry a strict payload ceiling on mobile — that is where the 50k+ readers actually are — while authenticated product routes trade payload for capability behind a login boundary readers never cross.',
    ],
    architecture: {
      summary:
        'A thin Next.js host shell composes independently deployed remotes over Module Federation; shared framework singletons are version-pinned and the shared contract is limited to tokens, shell and auth context.',
      nodes: [
        { id: 'shell', label: 'Host Shell', detail: 'Next.js · routing & layout', tier: 'client' },
        { id: 'edit', label: 'Editorial Remote', detail: 'articles · indexes', tier: 'client' },
        { id: 'prod', label: 'Product Remote', detail: 'authenticated tooling', tier: 'client' },
        { id: 'shared', label: 'Shared Contract', detail: 'tokens · primitives · auth ctx', tier: 'client' },
        { id: 'mf', label: 'Module Federation', detail: 'runtime composition', tier: 'edge' },
        { id: 'cdn', label: 'Edge / CDN', detail: 'cached editorial routes', tier: 'edge' },
        { id: 'cms', label: 'Content API', detail: 'editorial source', tier: 'service' },
      ],
      edges: [
        { from: 'shell', to: 'mf' },
        { from: 'mf', to: 'edit', label: 'loads remote' },
        { from: 'mf', to: 'prod', label: 'loads remote' },
        { from: 'shared', to: 'shell', label: 'version-pinned' },
        { from: 'edit', to: 'cdn' },
        { from: 'cdn', to: 'cms' },
      ],
      decisions: [
        {
          decision: 'Boundaries drawn on release cadence, not on domain tidiness.',
          rationale:
            'Micro-frontends exist to decouple deploys. A split that does not remove a release dependency has added distributed-systems cost for nothing.',
          tradeoff:
            'The resulting boundaries can look arbitrary next to the domain model, and need explaining to anyone new to the codebase.',
        },
        {
          decision: 'Shared surface kept deliberately small and version-pinned.',
          rationale:
            'Every shared module is a coordination point. A large shared layer recreates the monolith’s release coupling while keeping the added complexity.',
          tradeoff:
            'Some genuine duplication across remotes is accepted rather than promoted to shared — a cost paid knowingly to keep deploys independent.',
        },
        {
          decision: 'Separate performance budgets per surface.',
          rationale:
            'A single global budget is either too loose for the reader-facing path or too tight for authenticated tooling. Splitting them lets each be right.',
          tradeoff:
            'Two budgets to enforce and monitor; handled in CI so the ceiling is a build failure rather than a review comment.',
        },
      ],
    },
    outcome: [
      'Editorial and product teams ship on their own cadence — a content-side change no longer waits on an unrelated product release.',
      'Reader-facing routes keep a tight mobile payload ceiling independent of what authenticated surfaces add, protecting the experience for the 50k+ monthly readers who are the actual audience.',
      'The shared contract stayed small enough to stay useful, because adding to it required arguing for a future coordinated deploy.',
      'Runtime version pinning kept duplicate-framework failures out of production entirely — the standard reason micro-frontend efforts get reverted.',
    ],
    headlineMetric: { value: '50k+ MAU', label: 'Independently deployable micro-frontends' },
    stack: ['Next.js', 'React', 'TypeScript', 'Module Federation', 'Micro-frontends', 'Edge caching'],
    links: {
      // NEEDS-INPUT: public URL if you want to link the live platform.
      live: null,
      repo: null,
      privateNote: 'Company platform — link on request.',
    },
  },

  {
    slug: 'heather-taupe',
    title: 'Heather Taupe',
    context: 'Design system · creator & maintainer',
    year: '2023 — present',
    positioning:
      'A token-based design system built so that a visual decision is made once, in one file, and cannot be quietly overridden downstream.',
    role: 'Creator and maintainer — token architecture, theming model and adoption path.',
    problem:
      'Design systems usually fail in the same direction. They ship a component library, the components do not cover an edge case, someone reaches past them with a one-off style, and within two quarters the system describes only part of what is on screen. The root cause is that the components are the product — so the moment a component does not fit, the system has nothing left to offer. I wanted the tokens to be the product, with components as one consumer among several, so that reaching past a component still lands inside the system.',
    approach: [
      'Made tokens the primitive and components the consumer. Every value ships as a CSS custom property; components reference semantic tokens only. Custom work outside the component set still consumes the same variables, so leaving the component library does not mean leaving the system.',
      'Split raw ramps from semantic aliases. Markup never names a ramp step — it asks for `paper`, `ink`, `rule`, `accent`. Re-theming is then a remap of the semantic layer instead of a search-and-replace through every template.',
      'Kept a warm neutral base with a single restrained accent, and treated whitespace and typographic hierarchy as the primary tools. Systems that lean on colour to signal hierarchy run out of colours; systems that lean on space and type scale do not.',
      'Made theming a runtime concern, not a build concern. Light, dark and any future variant swap by reassigning custom properties on the root — no duplicate compiled stylesheets, no class explosion.',
      'Wrote the adoption path first. A system nobody can migrate to incrementally does not get adopted, so tokens were designed to coexist with existing styles rather than demanding a rewrite as the price of entry.',
    ],
    architecture: {
      summary:
        'A layered token graph — raw ramps feed semantic aliases, which feed component and utility layers — with theming applied by reassigning custom properties at the root rather than shipping parallel stylesheets.',
      nodes: [
        { id: 'raw', label: 'Raw Ramps', detail: 'taupe · clay · scale steps', tier: 'data' },
        { id: 'sem', label: 'Semantic Aliases', detail: 'paper · ink · rule · accent', tier: 'service' },
        { id: 'theme', label: 'Theme Layer', detail: 'root custom properties', tier: 'edge' },
        { id: 'util', label: 'Utility Layer', detail: 'Tailwind theme extension', tier: 'client' },
        { id: 'comp', label: 'Components', detail: 'one consumer of tokens', tier: 'client' },
        { id: 'custom', label: 'Bespoke UI', detail: 'still token-bound', tier: 'client' },
      ],
      edges: [
        { from: 'raw', to: 'sem', label: 'aliased' },
        { from: 'sem', to: 'theme' },
        { from: 'theme', to: 'util' },
        { from: 'util', to: 'comp' },
        { from: 'util', to: 'custom' },
      ],
      decisions: [
        {
          decision: 'Tokens are the product; the component library is a consumer.',
          rationale:
            'It keeps bespoke work inside the system. The usual failure — a one-off style that escapes the design language — stops being possible when the escape hatch still resolves to system tokens.',
          tradeoff:
            'Less out-of-the-box for a team that just wants components. The system asks consumers to understand a layer of indirection.',
        },
        {
          decision: 'Semantic aliases mandatory; raw ramp steps never referenced in markup.',
          rationale:
            'Direct ramp references encode a theme assumption at every call site, and every one becomes an edit during a re-theme.',
          tradeoff:
            'An extra naming layer to learn and to keep principled — semantic names have to be argued about rather than auto-generated.',
        },
        {
          decision: 'Runtime theming via custom properties instead of build-time variants.',
          rationale:
            'One stylesheet serves every theme, theme switching costs nothing at runtime, and users get no flash of the wrong palette.',
          tradeoff:
            'Requires browser support for custom properties throughout — acceptable, and it rules out static extraction of theme-specific CSS.',
        },
      ],
    },
    outcome: [
      'Visual decisions live in one file. Changing the accent, the neutral ramp or the type scale is a single edit that propagates everywhere, including to UI the component library never anticipated.',
      'Bespoke interfaces stay inside the design language, because the path outside the components still runs through the tokens.',
      'Light and dark are the same stylesheet — theming became a property of the token layer instead of a maintenance burden that doubles with every variant.',
      'This site runs on it. The palette, type scale and motion constants you are reading are the system’s tokens, consumed exactly the way it asks consumers to.',
    ],
    headlineMetric: { value: 'One file', label: 'Token graph the whole system resolves through' },
    stack: ['Design tokens', 'CSS custom properties', 'Tailwind CSS', 'TypeScript', 'Theming architecture'],
    links: {
      // NEEDS-INPUT: repo or documentation URL, if public.
      live: null,
      repo: null,
      privateNote: 'Documentation link on request.',
    },
  },
]

export const projectBySlug = (slug: string): CaseStudy | undefined =>
  projects.find((p) => p.slug === slug)
