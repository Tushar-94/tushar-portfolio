import { CohortArchitectureFigure, stages } from "./CohortArchitectureFigure";
import styles from "./ResearchArchitecture.module.css";

export function CohortArchitecture() {
  return <figure className={styles.figure} aria-labelledby="cohort-figure-title" data-build-commit={process.env.VERCEL_GIT_COMMIT_SHA}>
    <div className={styles.masthead}>
      <div><p className={styles.overline}>Figure 01 / Execution &amp; data contracts</p><h3 id="cohort-figure-title">From research intent to reviewable evidence.</h3></div>
      <a className={styles.link} href="/cohortlens/architecture.svg" target="_blank" rel="noopener noreferrer">Open vector figure <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
    </div>
    <p className={styles.hint} id="cohort-figure-pan">Scroll horizontally to inspect the full figure. Keyboard: focus the figure, then use the arrow keys.</p>
    <div className={styles.viewport} role="region" aria-label="Full CohortLens architecture figure; horizontally scrollable" aria-describedby="cohort-figure-pan" tabIndex={0}>
      <CohortArchitectureFigure className={styles.desktop} />
    </div>
    <CohortArchitectureFigure mobile className={styles.mobile} />
    <div className={styles.legend} aria-label="Architecture notation">
      <span><i className={styles.localKey} aria-hidden="true" />Local processing configuration</span>
      <span><i className={styles.networkKey} aria-hidden="true" />External or configurable network route</span>
      <span><i className={styles.loopKey} aria-hidden="true" />What-If feedback</span>
    </div>
    <div className={styles.boundaries}>
      <div><h4>Question planning</h4><p>Identifier checks precede external text planning. n8n / OpenAI receives the question and follow-up criteria. Local Ollama is an alternative.</p></div>
      <div><h4>Clinical processing</h4><p>The local cache feeds rule screening. Verification pseudonymizes and scrubs records before inference; a configured remote model can receive that payload and image evidence.</p></div>
      <div><h4>Separate integrations</h4><p>Optional voice sends audio to OpenAI before transcript checks. Adaption Labs receives synthetic specifications. Lovable hooks can receive error, stack, and route context.</p></div>
    </div>
    <details className={styles.caption}>
      <summary>Read the figure as text</summary>
      <p>Source-verified flow. Patient processing stays on-premise only when hospital endpoints, inference, and frontend hosting are configured within that boundary. The mobile figure uses three ordered panels.</p>
      <ol>{stages.map(stage => <li key={stage.id}><strong>{stage.title.join(" ")}.</strong> {stage.body.join("; ")}.</li>)}</ol>
      <p className="mt-4">The local index is built independently of question planning. Approved criteria and indexed data join at the rule engine. What-If overrides reuse this engine and return counts without another model call. Unavailable or uncertain verification remains visible for review.</p>
    </details>
  </figure>;
}
