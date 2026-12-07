"use client";

import { useState } from "react";
import { architectureStages, cohortLens } from "@/data/cohortlens";
import styles from "./CohortLens.module.css";

export function CohortArchitecture() {
  const [selected, setSelected] = useState("rules");
  const stage = architectureStages.find(item => item.id === selected)!;
  function node(id: string, title: string, detail: string, label?: string, extraClass = "") {
    return <button type="button" className={`${styles.node} ${extraClass}`} aria-pressed={selected === id} aria-controls="cohort-architecture-inspector" onClick={() => setSelected(id)}>
      {label && <span className={styles.nodeLabel}>{label}</span>}
      <span className={styles.nodeTitle}>{title}</span><span className={styles.nodeDetail}>{detail}</span>
    </button>;
  }
  return <div className={styles.architecture}>
    <div role="group" aria-label="Explore CohortLens architecture components">
      <div className={styles.planningNode}>
        <p className={styles.questionPrompt}>Researcher’s question<strong>“Adults with active malignancy and CT slices ≤3 mm.”</strong></p>
        {node("plan", "Guard, interpret, approve", "n8n / OpenAI or local Ollama", "Question-only planning", styles.cloudNode)}
      </div>
      <div className={styles.connector} aria-hidden="true" />
      <div className={styles.boundary}>
        <div className={styles.boundaryLabel}><span>Hospital environment</span><span>Clinical records remain local</span></div>
        <div className={styles.sources}>
          {node("ris", "RIS / OpenEMR", "Clinical PDFs · laboratory reports", "Playwright + PDF extraction")}
          {node("pacs", "PACS / dcm4chee", "Studies · series · DICOM instances", "DICOMweb + OHIF")}
        </div>
        <div className={styles.merge} aria-hidden="true" />
        <div className={styles.connector} aria-hidden="true" />
        <div className={styles.processing}>
          {node("rules", "Eligibility rules", "Age · dates · labs · imaging")}
          <span className={styles.processConnector} aria-hidden="true" />
          {node("privacy", "Pseudonymization", "HMAC identifiers · text scrubbing")}
          <span className={styles.processConnector} aria-hidden="true" />
          {node("verify", "Local MedGemma", "Clinical meaning · source evidence")}
        </div>
        <div className={styles.connector} aria-hidden="true" />
        {node("output", "A cohort with an evidence trail", "Decisions · report passages · scan links · Excel / HTML", undefined, styles.outputNode)}
      </div>
      <div className={styles.extension}>
        <p>Optional research extension.<br />Criteria and fictional case specifications, separate from the observed cohort.</p>
        {node("synthetic", "Synthetic cohort examples", "Adaption Labs enrichment + training JSONL", undefined, styles.cloudNode)}
      </div>
    </div>
    <div id="cohort-architecture-inspector" className={styles.inspector} aria-live="polite" aria-atomic="true">
      <p className={styles.eyebrow}>Selected component</p><h3>{stage.title}</h3>
      <p>{stage.summary}</p><p>{stage.detail}</p>
      <dl><div><dt>Input</dt><dd>{stage.input}</dd></div><div><dt>Output</dt><dd>{stage.output}</dd></div></dl>
      <a className={styles.sourceLink} href={`${cohortLens.githubUrl}/blob/main/${stage.source}`} target="_blank" rel="noopener noreferrer">Inspect {stage.source}<span className="sr-only"> (opens in a new tab)</span></a>
    </div>
  </div>;
}
