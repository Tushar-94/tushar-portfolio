import styles from "./CohortLens.module.css";

export function CohortArchitecture() {
  return <figure aria-label="CohortLens architecture and data boundaries">
    <div className={styles.architecture}>
      <div className={styles.parseRow}>
        <p className={styles.eyebrow}>01 / Research intent → approved criteria</p>
        <p>Research question → privacy check → structured criteria → researcher approval.</p>
        <p>Text parsing defaults to external n8n / OpenAI after a local identifier check. Local Ollama is configurable. Patient screening is separate.</p>
      </div>
      <div className={styles.localBoundary}>
        <div className={styles.localHeading}><p className={styles.eyebrow}>Inside the hospital / on-premise deployment</p><span>Python · FastAPI · local storage</span></div>
        <div className={styles.sources}>
          <div className={styles.diagramNode}><strong>RIS / clinical records</strong><p>OpenEMR reports + laboratories<br />Playwright · pypdf</p></div>
          <div className={styles.diagramNode}><strong>PACS / imaging metadata</strong><p>dcm4chee studies + series<br />QIDO-RS · WADO-RS</p></div>
        </div>
        <span className={styles.flowArrow} aria-hidden="true">↓</span>
        <ol className={styles.pipeline} aria-label="Local verification sequence">
          <li className={styles.diagramNode}><span className={styles.eyebrow}>02</span><strong>Deterministic screening</strong><p>Clinical rules, lab units, date windows, and imaging requirements.</p></li>
          <li className={styles.diagramNode}><span className={styles.eyebrow}>03</span><strong>Pseudonymize & scrub</strong><p>Keyed IDs, shifted dates, minimized payloads, and known-identifier leak checks.</p></li>
          <li className={styles.diagramNode}><span className={styles.eyebrow}>04</span><strong>MedGemma / Ollama</strong><p>Localhost by default; remote endpoints are supported. On-premise verification requires a hospital-controlled endpoint.</p></li>
        </ol>
        <span className={styles.flowArrow} aria-hidden="true">↓</span>
        <div className={styles.outputs}><strong>Research workbench / React + TanStack</strong><p>Evidence & OHIF scans · What-If Simulator · attrition funnel · exports & local re-identification</p></div>
      </div>
      <p className={styles.external}><strong>Separate integration paths.</strong> Optional OpenAI transcription receives question audio before transcript privacy checks. Optional Adaption Labs calls receive criteria-based synthetic specifications. Frontend error-reporting hooks can report errors when present.</p>
    </div>
    <figcaption className={styles.note}>On-premise configuration, redrawn from the application source. Configurable hospital systems, model endpoints, and frontend hosting determine where data travels.</figcaption>
  </figure>;
}
