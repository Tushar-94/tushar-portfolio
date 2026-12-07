// Capabilities and recognition checked against cohortlens.zip README.md and src/.
export const cohortLens = {
  slug: "clinical-cohort-ai-agent",
  title: "CohortLens — Privacy-Preserving Clinical AI",
  category: "Applied AI",
  // Verified against the application Git remote and GitHub's unauthenticated public API.
  githubUrl: "https://github.com/Tushar-94/clinical-cohort-ai-agent",
  description: "A local-first research workbench connecting clinical questions to auditable patient cohorts across reports, laboratory records, and DICOM imaging.",
  summary: "Natural-language cohort discovery across reports, laboratories, and DICOM imaging, with explicit privacy boundaries and traceable evidence.",
  technologies: ["Python", "FastAPI", "React", "MedGemma", "DICOMweb", "Privacy Engineering"],
};

export const cohortWorkflow = [
  { title: "Ask & approve", detail: "Turn a research question into structured criteria. Review the interpretation, assumptions, and eligibility rules before screening.", label: "ICD-10 · LOINC · UCUM · DICOM" },
  { title: "Screen locally", detail: "Join reports, laboratory values, and imaging metadata. Apply deterministic rules for age, diagnosis, dates, units, and scan requirements.", label: "OpenEMR + dcm4chee" },
  { title: "Verify the evidence", detail: "Pseudonymize candidate records before MedGemma checks clinical meaning. Verify quoted evidence against the original report text.", label: "MedGemma 1.5 / Ollama" },
  { title: "Review & refine", detail: "Inspect source passages, open scans in OHIF, resolve uncertain cases, and explore how changing criteria affects feasibility.", label: "Researcher in the loop" },
];

export const cohortHighlights = [
  { title: "Accelerate complex cohort discovery", body: "Connect question interpretation, deterministic screening, and model-assisted verification in one research workflow. Researchers can investigate eligibility without manually piecing together every report, lab result, and imaging archive.", detail: "Reviewable criteria · automated screening" },
  { title: "Process sensitive information with explicit boundaries", body: "Local indexing, HMAC-SHA256 pseudonyms, date shifting, and text scrubbing protect the verification handoff. Configurable inference endpoints and external integrations are documented separately from local screening.", detail: "Privacy-aware processing · local-first architecture" },
  { title: "Retrieve evidence across reports, labs & DICOM", body: "Join clinical documents and lab values with series-level imaging metadata from QIDO-RS and WADO-RS. Report quotes, page locations, character offsets, and OHIF links make cohort decisions inspectable.", detail: "Evidence-backed retrieval · human review" },
  { title: "Research outputs with provenance", body: "CONSORT / PRISMA-style attrition diagrams explain the screening funnel. Spreadsheet and HTML exports support collaboration, with a separate local re-identification lookup.", detail: "SVG · XLSX · HTML · local lookup" },
  { title: "Synthetic rare-cohort experiments", body: "A criteria blueprint and aggregate priors generate synthetic positives and hard negatives. Optional Adaption Labs integration enriches reports and uploads training JSONL without sending patient rows.", detail: "Criteria-based generation · JSONL export" },
  { title: "A testable system boundary", body: "Offline pytest fixtures exercise the API, privacy checks, simulator, and exports using made-up patients. The frontend includes a Vitest suite for its research workspace.", detail: "Python / pytest · React / Vitest" },
];

export const cohortStack = [
  { title: "Application", items: ["React 19", "TypeScript", "TanStack Start", "TanStack Query", "Tailwind CSS"] },
  { title: "Pipeline & connectors", items: ["Python", "FastAPI", "Playwright", "pypdf", "pydicom"] },
  { title: "Medical AI & interoperability", items: ["MedGemma 1.5", "Ollama", "DICOMweb", "OpenEMR", "OHIF"] },
  { title: "Privacy & research outputs", items: ["HMAC-SHA256", "Pseudonymization", "CONSORT / PRISMA", "XLSX", "JSONL"] },
];
