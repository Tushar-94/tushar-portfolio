export const cohortLens = {
  slug: "clinical-cohort-ai-agent",
  title: "CohortLens — Clinical Cohort AI Agent",
  name: "CohortLens",
  category: "Agentic AI",
  description: "A clinical research agent that connects hospital reports and medical imaging, turning days of manual cohort assembly into an evidence-linked workflow measured in minutes.",
  summary: "Natural-language cohort discovery across RIS reports, laboratory results, and PACS imaging, with local clinical verification and traceable research datasets.",
  technologies: ["Python", "FastAPI", "MedGemma", "DICOMweb", "React", "TypeScript"],
  githubUrl: "https://github.com/Tushar-94/clinical-cohort-ai-agent",
  videoUrl: "https://drive.google.com/file/d/1w7VLPdNLZ_k3WomDcCHFcddae_cXfC6k/view",
  context: "MedTech & More Hackathon 2026 · Magdeburg",
  recognition: "2nd place",
};

export const architectureStages = [
  { id: "plan", title: "Question to approved criteria", summary: "A researcher describes a population in ordinary language. An identifier guard checks the question before n8n / OpenAI planning, with a local Ollama alternative.", detail: "The researcher can inspect the interpreted rules, edit thresholds, and approve assumptions before a run. Clinical records are not needed for this planning request.", input: "Research question", output: "Validated age, diagnosis, date, laboratory, and imaging rules", source: "src/api.py" },
  { id: "ris", title: "RIS: reports and laboratories", summary: "A Playwright connector authenticates to OpenEMR and extracts text from clinical PDF documents into a local index.", detail: "Document references, dates, and report passages remain attached to the record. A laboratory value is useful only when its unit and collection date are also available.", input: "OpenEMR PDF reports and laboratory documents", output: "Local report text with source references", source: "connectors/ris_scraper.py" },
  { id: "pacs", title: "PACS: studies, series, and instances", summary: "DICOMweb connects the patient’s clinical record to the imaging archive and its study and series metadata.", detail: "CT or MR modality, body region, and slice thickness are imaging requirements. They are checked against PACS / DICOM evidence, rather than inferred from a word appearing in a report. OHIF links open the corresponding studies.", input: "dcm4chee PACS through QIDO-RS / WADO-RS", output: "Imaging evidence and viewer links", source: "connectors/pacs_index.py" },
  { id: "rules", title: "Deterministic eligibility screening", summary: "Python applies the approved criteria to the local reports, laboratory values, and imaging metadata.", detail: "Age boundaries, baseline windows, unit conversions, laboratory timing, and imaging conditions receive explicit checks. A match, an exclusion, and an unresolved item remain distinct outcomes.", input: "Approved criteria and indexed hospital records", output: "Candidate records, failed checks, and items requiring review", source: "src/cohort_filter.py" },
  { id: "privacy", title: "Pseudonymization before verification", summary: "A keyed HMAC maps patient identifiers to research pseudonyms. Dates are shifted and identifying text is scrubbed before model review.", detail: "The re-identification key remains local and separate from collaboration exports. A leak check can stop processing when known identifiers remain. These are engineering controls, not a claim of regulatory certification.", input: "Candidate records inside the hospital environment", output: "Scrubbed, pseudonymized verification payload", source: "src/pseudonymize.py" },
  { id: "verify", title: "Local MedGemma verification", summary: "MedGemma, served through Ollama, reviews clinical meaning: active disease, negated findings, benign lesions, and historical or treated disease.", detail: "The verifier returns structured judgments and supporting quotations. Source-location checks link quotations back to report text. Unresolved findings remain available for human review; the model does not replace the numerical rules.", input: "Pseudonymized report excerpts and open clinical criteria", output: "Clinical verdicts, evidence, and review flags", source: "src/medgemma_screen.py" },
  { id: "output", title: "An auditable research workbench", summary: "The React workbench brings together patient decisions, criterion-level explanations, source documents, follow-ups, and OHIF scan links.", detail: "A cohort funnel explains attrition. What-if analysis re-evaluates thresholds locally. Internal and pseudonymized Excel / HTML exports support review and collaboration.", input: "Rule results, clinical verification, and source evidence", output: "A traceable cohort and research exports", source: "src/build_dataset.py" },
  { id: "synthetic", title: "Optional synthetic research examples", summary: "When a cohort is sparse, its criteria and an aggregate blueprint guide fictional positive examples and hard-negative cases.", detail: "The Adaption Labs integration can enrich synthetic report text and upload training JSONL. Generated records stay separate from the observed cohort: they are examples for software testing and adaptation, not additional study participants.", input: "Criteria, aggregate blueprint, and fictional case specifications", output: "Clearly labeled synthetic examples and JSONL exports", source: "src/cohort_insights.py" },
];

export type BenchmarkMode = "openai" | "medgemma" | "hybrid";
export const cohortBenchmarks: {
  id: BenchmarkMode; label: string; planner: string; reader: string; time: string;
  seconds: number; planning: string; clinicalReviews: number; retries: number; cloudTokens: string; note: string;
}[] = [
  { id: "openai", label: "OpenAI", planner: "gpt-4o-mini", reader: "gpt-4o-mini", time: "19.9 s", seconds: 19.894, planning: "3.5 s", clinicalReviews: 20, retries: 0, cloudTokens: "65,101", note: "Fastest measured configuration. The prototype sent candidate report text to OpenAI and used up to eight concurrent clinical workers. This cloud-reading mode was evaluated on hackathon data." },
  { id: "medgemma", label: "MedGemma", planner: "MedGemma 1.5 · 4B", reader: "MedGemma 1.5 · 4B", time: "17m 07s", seconds: 1027.174, planning: "185.2 s", clinicalReviews: 20, retries: 3, cloudTokens: "0", note: "Planning and clinical classification used MedGemma with one clinical worker. Its plan incorrectly translated age >18 into age >19; that error did not change this dataset’s final cohort. Three failed requests were retried." },
  { id: "hybrid", label: "Hybrid", planner: "gpt-4o-mini", reader: "MedGemma 1.5 · 4B", time: "9m 51s", seconds: 591.431, planning: "5.0 s", clinicalReviews: 19, retries: 1, cloudTokens: "1,944", note: "OpenAI interpreted the generic research question; MedGemma handled clinical review. A different keyword list removed one additional non-eligible record before AI review. One failed request was retried." },
];

export const benchmarkQuery = "Adults older than 18 with active intracranial malignancy; baseline in 2016–2020; at least one CT series ≤3 mm; hemoglobin ≥10 g/dL and platelets ≥100 × 10⁹/L, collected within 30 days before or on baseline.";

export const cohortCapabilities = [
  { title: "See where the cohort narrows", label: "Cohort funnel", description: "A CONSORT-style attrition view explains which eligibility checks remove records, making the selection process inspectable." },
  { title: "Explore feasibility before another run", label: "What-if analysis", description: "Adjust age, dates, laboratory thresholds, or slice thickness against the local index. The bottleneck view identifies restrictive criteria without another language-model call." },
  { title: "Review the evidence behind a decision", label: "Clinical review", description: "Inspect the quoted report passage, individual checks, and corresponding scan. Flag uncertainty and record a clinician’s correction." },
  { title: "Build examples for sparse cohorts", label: "Synthetic data · optional", description: "Generate fictional positives and difficult negatives from a criteria blueprint, with Adaption Labs report enrichment and training-data export. Synthetic examples never increase the observed cohort count." },
];

export const cohortTechnologyGroups = [
  { title: "Research workbench", items: ["React", "TypeScript", "TanStack Start", "Tailwind CSS"] },
  { title: "Retrieval & orchestration", items: ["Python", "FastAPI", "Playwright", "pypdf", "n8n"] },
  { title: "Medical data & local AI", items: ["DICOMweb", "pydicom", "OHIF", "Ollama", "MedGemma"] },
  { title: "Criteria & adaptation", items: ["OpenAI", "ICD-10 / LOINC / UCUM", "HMAC-SHA256", "Adaption Labs"] },
];
