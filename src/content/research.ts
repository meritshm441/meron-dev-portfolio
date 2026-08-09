/* ---------------------------------------------------------------------------
 * MSc research. Framed as applied research with a CI/CD deliverable, not as
 * coursework — that framing is what makes it read as senior rather than
 * academic.
 * ------------------------------------------------------------------------- */

export const research = {
  title: 'Architectural Entropy Score',
  abbreviation: 'AES',
  status: 'MSc Software Engineering — thesis in progress',
  subtitle: 'A static analysis framework measuring code quality degradation in AI-generated TypeScript and JavaScript, designed to run as a CI/CD quality gate.',

  abstract:
    'AI-assisted development has changed the rate at which code enters a codebase without changing the rate at which architecture is reasoned about. The result is a degradation that existing tooling does not see: individual generated units pass lint, type-check and test, while the structure they accumulate into drifts — responsibilities blur, dependency graphs thicken, boundaries that were once explicit dissolve into incidental coupling. Conventional metrics miss it because they measure code, not the relationships between code. The Architectural Entropy Score is a static analysis framework that quantifies this structural degradation for TypeScript and JavaScript projects, producing a single trend-sensitive score from a set of architectural signals. Its purpose is operational rather than descriptive: because the score is computed statically and deterministically, it can be enforced as a quality gate in CI/CD, converting architectural erosion from something noticed in retrospect during a rewrite into something that fails a pull request on the day it is introduced.',

  /** The research questions — what the thesis is actually arguing. */
  questions: [
    'Which structural signals in a TypeScript or JavaScript dependency graph correlate with the architectural degradation engineers recognise qualitatively as decay?',
    'Can those signals be combined into a single score that is stable enough to trend across commits and sensitive enough to flag a genuinely harmful change?',
    'Does AI-generated code exhibit a measurably different entropy profile from human-authored code at comparable functional scope?',
    'What threshold behaviour makes such a score usable as a merge gate without producing the false-positive rate that gets a gate switched off?',
  ],

  /** Why the framing is applied rather than theoretical. */
  contributions: [
    {
      title: 'Structural signals over unit metrics',
      body: 'The framework measures relationships — dependency direction and depth, boundary violations, coupling concentration, responsibility diffusion — rather than per-file complexity. Decay lives in the graph, not in the files.',
    },
    {
      title: 'Trend-sensitive, not absolute',
      body: 'An absolute score invites arguing about the number. The gate is defined on the delta a change introduces, which makes it actionable at review time and avoids penalising legacy the author did not write.',
    },
    {
      title: 'Built for the pipeline',
      body: 'Deterministic static computation with no runtime instrumentation, so a score is reproducible from a commit alone. That constraint is what allows it to be a merge gate rather than a report nobody opens.',
    },
    {
      title: 'A control group that matters now',
      body: 'Comparing AI-generated against human-authored code at equivalent scope turns a widely-held intuition about generated code into something measurable — and, if it holds, into something teams can act on.',
    },
  ],

  // NEEDS-INPUT: link a write-up, preprint or repo when there is one to share.
  // Leave null and the section renders a status line instead of a dead link.
  writeUpUrl: null as string | null,
  repoUrl: null as string | null,
} as const
