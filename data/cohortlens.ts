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
