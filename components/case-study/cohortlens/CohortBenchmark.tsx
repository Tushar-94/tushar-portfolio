"use client";

import { useState } from "react";
import { benchmarkQuery, cohortBenchmarks, type BenchmarkMode } from "@/data/cohortlens";
import styles from "./CohortLens.module.css";

export function CohortBenchmark() {
  const [mode, setMode] = useState<BenchmarkMode>("hybrid");
  const selected = cohortBenchmarks.find(item => item.id === mode)!;
  return <>
    <p className={styles.bodyCopy}>During development, I compared three execution strategies on the same research question and frozen data snapshot. All three selected the same 18 records out of 255.</p>
    <p className={styles.note}><strong>Development benchmark · December 4, 2026.</strong> These measurements describe an earlier prototype, not the final repository’s current runtime or a clinically validated evaluation.</p>
    <details className={styles.details}><summary>Read the benchmark question</summary><p>{benchmarkQuery}</p></details>
    <div className={styles.benchmark}>
      <div className={styles.modeButtons} role="group" aria-label="Compare benchmark execution modes">
        {cohortBenchmarks.map(item => <button key={item.id} type="button" aria-pressed={item.id === mode} aria-controls="cohort-benchmark-result" onClick={() => setMode(item.id)}>{item.label}</button>)}
      </div>
      <div id="cohort-benchmark-result" className={styles.benchmarkBody} aria-live="polite" aria-atomic="true">
        <div className={styles.benchmarkMain}><div><p className={styles.eyebrow}>Planning + pipeline</p><strong className={styles.benchmarkTime}>{selected.time}</strong></div>
          <p className={styles.engineLabels}><span>Planner: {selected.planner}</span><span>Clinical reader: {selected.reader}</span></p>
        </div>
        <dl className={styles.benchmarkFacts}><div><dt>Records selected</dt><dd>18</dd></div><div><dt>AI reviews</dt><dd>{selected.clinicalReviews}</dd></div><div><dt>Cloud tokens</dt><dd>{selected.cloudTokens}</dd></div></dl>
        <p className={styles.benchmarkNote}>{selected.note}</p>
      </div>
    </div>
    <div className={`${styles.tableWrap} ${styles.benchmarkTable}`} role="region" aria-label="All benchmark results, scroll horizontally on smaller screens" tabIndex={0}>
      <table className={styles.table}><caption className="sr-only">One development run per mode, using cached hospital data and isolated model-response caches.</caption><thead><tr><th scope="col">Execution mode</th><th scope="col">Planning</th><th scope="col">Total measured time</th><th scope="col">Retried failures</th></tr></thead><tbody>
        {cohortBenchmarks.map(item => <tr key={item.id}><th scope="row">{item.label}</th><td>{item.planning}</td><td>{item.time}</td><td>{item.retries}</td></tr>)}
      </tbody></table>
    </div>
    <p className={styles.note}>The matching cohort is an agreement result, not an accuracy score. MedGemma’s age-boundary error shows why identical totals are insufficient. Requirements and source evidence still need review.</p>
    <details className={styles.details}><summary>Measurement scope and limitations</summary><ul>
      <li>One run per mode on 255 patients, 702 documents, and a shared snapshot of 256 PACS studies. Timings exclude common data preparation and report export.</li>
      <li>RIS / PACS data were cached. Model-response caches started empty and were isolated. Provider-side prompt caching and model loading were not reset.</li>
      <li>OpenAI used up to eight concurrent clinical workers; MedGemma and hybrid used one. These are application-workflow comparisons, not isolated measurements of model capability.</li>
      <li>The earlier DICOM implementation sampled one instance per series. Clinical review covered 20 records for OpenAI / MedGemma and 19 for hybrid, after keyword and deterministic filtering.</li>
      <li>MedGemma’s stopwatch measured 17m 07s, while its timestamps spanned 22m 53s. The approximately 5m 46s clock discrepancy has an unverified cause; it is not attributed to model inference.</li>
      <li>No independently verified reference cohort was supplied for this exact question. Clinical accuracy, precision, and recall were not established.</li>
    </ul></details>
  </>;
}
