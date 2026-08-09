/* ---------------------------------------------------------------------------
 * AES is a PROPOSED MSc thesis topic, pending supervisor approval — not work
 * in progress. The copy below is written to be accurate about that: it reads
 * as a research direction with a clear thesis, which is a legitimate and
 * senior thing to show. Claiming ongoing results you do not have is the one
 * thing that would actually cost you credibility here.
 *
 * When it is approved, flip `approved` to true and the section swaps to
 * in-progress framing automatically.
 * ------------------------------------------------------------------------- */

export const research = {
  title: 'Architectural Entropy Score',
  abbreviation: 'AES',
  approved: false,
  status: 'Proposed MSc thesis topic — HiLCoE School of Computer Science and Technology · MSc Software Engineering, expected Dec 2027',

  eyebrow: 'Research direction',
  subtitle:
    'A proposal for a static analysis framework that measures architectural degradation in AI-generated TypeScript and JavaScript, and enforces it as a CI/CD quality gate.',

  /** Framed as a proposal throughout — "would", not "does". */
  abstract:
    'AI-assisted development has changed the rate at which code enters a codebase without changing the rate at which architecture is reasoned about. My hypothesis is that this produces a degradation existing tooling cannot see: individual generated units pass lint, type-check and test, while the structure they accumulate into drifts — responsibilities blur, dependency graphs thicken, and boundaries that were once explicit dissolve into incidental coupling. Conventional metrics miss it because they measure code rather than the relationships between code. The Architectural Entropy Score proposes to quantify that structural degradation for TypeScript and JavaScript projects as a single trend-sensitive score derived from graph-level signals. The intent is operational rather than descriptive: because the score would be computed statically and deterministically from a commit, it could run as a merge gate — turning architectural erosion from something noticed in retrospect during a rewrite into something that fails a pull request the day it is introduced.',

  questions: [
    'Which structural signals in a TypeScript or JavaScript dependency graph correlate with the degradation engineers recognise qualitatively as architectural decay?',
    'Can those signals combine into a single score stable enough to trend across commits, yet sensitive enough to flag a genuinely harmful change?',
    'Does AI-generated code exhibit a measurably different entropy profile from human-authored code at comparable functional scope?',
    'What threshold behaviour would make such a score usable as a merge gate without the false-positive rate that gets a gate switched off?',
  ],

  contributions: [
    {
      title: 'Structural signals over unit metrics',
      body: 'The framework would measure relationships — dependency direction and depth, boundary violations, coupling concentration, responsibility diffusion — rather than per-file complexity. The premise is that decay lives in the graph, not in the files.',
    },
    {
      title: 'Trend-sensitive, not absolute',
      body: 'An absolute score invites arguing about the number. Defining the gate on the delta a change introduces would keep it actionable at review time and avoid penalising legacy the author did not write.',
    },
    {
      title: 'Built for the pipeline',
      body: 'Deterministic static computation, no runtime instrumentation, so a score is reproducible from a commit alone. That constraint is what would let it be a merge gate rather than a report nobody opens.',
    },
    {
      title: 'A control group that matters now',
      body: 'Comparing AI-generated against human-authored code at equivalent scope would turn a widely-held intuition into something measurable — and, if it holds, into something teams can act on.',
    },
  ],

  /** Honest closing line while the topic is unapproved. */
  note: 'The topic is with my department for approval. I am developing the signal set and the evaluation design in the meantime, and I am glad to talk through either.',

  // NEEDS-INPUT: link a write-up, proposal document or prototype repo if you
  // want one public. Null renders the status note instead of a dead link.
  writeUpUrl: null as string | null,
  repoUrl: null as string | null,
} as const
