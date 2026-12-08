import type { ReactNode } from "react";

// Regenerate the standalone SVG with: node scripts/export-cohort-architecture.mjs
// Verified against api.py, cohort_filter.py, pipeline.py, and cohort_insights.py.
// Connectors build the local index independently of research-question planning.
export const stages = [
  { id: "01", title: ["Research", "question"], body: ["Clinical study intent", "Follow-up constraints"], mobile: ["Study intent", "Follow-up intent"] },
  { id: "02", title: ["Criteria", "generation"], body: ["Identifier screening", "Edit + approve rules", "Local Ollama option"], mobile: ["Identifier guard", "Edit + approve", "Ollama option"] },
  { id: "03", title: ["Clinical", "retrieval"], body: ["RIS reports + labs", "PACS / DICOM index", "Local input cache"], mobile: ["RIS + lab reports", "PACS / DICOM", "Local index"] },
  { id: "04", title: ["Deterministic", "screening"], body: ["Clinical + time rules", "Lab / imaging checks", "Eligibility + reasons"], mobile: ["Clinical + time", "Lab / scan rules", "Match / review"] },
  { id: "05", title: ["Evidence", "verification"], body: ["HMAC + text scrubbing", "MedGemma / Ollama", "Quote / image checks"], mobile: ["HMAC + scrub", "MedGemma /", "Ollama + quotes"] },
  { id: "06", title: ["Research", "workbench"], body: ["Evidence-backed cohort", "OHIF · review · audit", "XLSX / HTML / SVG"], mobile: ["Cohort evidence", "OHIF / audit trail", "Review + exports"] },
];

const ink = "#202725";
const muted = "#53615d";
const teal = "#246b61";
const line = "#9ba9a4";

function Label({ x, y, children, anchor = "middle", color = muted, size = 14 }: { x: number; y: number; children: ReactNode; anchor?: "start" | "middle" | "end"; color?: string; size?: number }) {
  return <text x={x} y={y} fontSize={size} textAnchor={anchor} fill={color}>{children}</text>;
}

function Module({ index, x, y, mobile = false }: { index: number; x: number; y: number; mobile?: boolean }) {
  const stage = stages[index];
  const width = mobile ? 120 : 176;
  const height = mobile ? 146 : 156;
  const inset = mobile ? 8 : 13;
  const body = mobile ? stage.mobile : stage.body;
  return <g data-stage={stage.id}>
    <rect x={x} y={y} width={width} height={height} rx="1" fill={index === 4 ? "#edf6f3" : "#ffffff"} stroke={index === 4 ? teal : line} strokeWidth="1" />
    <text x={x + inset} y={y + 22} fill={teal} fontFamily="monospace" fontSize={mobile ? 13 : 14}>{stage.id}</text>
    <text x={x + inset} y={y + 49} fill={ink} fontSize={mobile ? 15.5 : 18} fontWeight="600">
      {stage.title.map((text, i) => <tspan key={text} x={x + inset} dy={i ? 22 : 0}>{text}</tspan>)}
    </text>
    <text x={x + inset} y={y + 99} fill={muted} fontSize={14.5}>
      {body.map((text, i) => <tspan key={text} x={x + inset} dy={i ? 19 : 0}>{text}</tspan>)}
    </text>
  </g>;
}

function Network({ x, y, title, lines, mobile = false }: { x: number; y: number; title: string; lines: string[]; mobile?: boolean }) {
  return <g data-network={title}>
    <rect x={x} y={y} width={mobile ? 120 : 176} height={mobile ? 78 : 86} rx="1" fill="#fff" stroke={teal} strokeWidth="1" strokeDasharray="5 4" />
    <text x={x + (mobile ? 8 : 13)} y={y + 26} fill={ink} fontSize={mobile ? 14 : 16} fontWeight="600">{title}</text>
    <text x={x + (mobile ? 8 : 13)} y={y + 49} fill={muted} fontSize={14.5}>
      {lines.map((text, i) => <tspan key={text} x={x + (mobile ? 8 : 13)} dy={i ? 19 : 0}>{text}</tspan>)}
    </text>
  </g>;
}

export function CohortArchitectureFigure({ mobile = false, className }: { mobile?: boolean; className?: string }) {
  const id = mobile ? "cohort-research-mobile" : "cohort-research-desktop";
  const arrow = `url(#${id}-arrow)`;
  const externalArrow = `url(#${id}-external)`;
  const description = "Research questions pass an identifier guard before criteria planning and human approval. The default planner is external n8n/OpenAI; local Ollama is configurable. Independently indexed RIS reports, labs, and PACS metadata join approved criteria at the deterministic filter. Candidate records are pseudonymized and scrubbed before MedGemma/Ollama verification and source checks. Remote model endpoints can receive scrubbed records and image evidence. Results feed the research workbench, audit trail, review, and exports. The What-If loop sends rule overrides to the filter and returns eligibility counts without another model call.";
  return <svg xmlns="http://www.w3.org/2000/svg" viewBox={mobile ? "0 0 288 1118" : "0 0 1240 660"} className={className} role="img" aria-labelledby={`${id}-title ${id}-description`} fontFamily="Arial, Helvetica, sans-serif" data-cohort-research-figure={mobile ? "mobile" : "desktop"}>
    <title id={`${id}-title`}>CohortLens research architecture: execution stages and privacy boundaries</title>
    <desc id={`${id}-description`}>{description}</desc>
    <defs>
      <marker id={`${id}-arrow`} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto-start-reverse"><path d="M0 0 7 3.5 0 7" fill="none" stroke={ink} strokeWidth="1" /></marker>
      <marker id={`${id}-external`} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto-start-reverse"><path d="M0 0 7 3.5 0 7" fill="none" stroke={teal} strokeWidth="1" /></marker>
    </defs>
    <rect width={mobile ? 288 : 1240} height={mobile ? 1118 : 660} fill="#fff" />
    {mobile ? <>
      {[{ y: 40, height: 160 }, { y: 444, height: 156 }, { y: 746, height: 158 }].map(panel => <rect key={panel.y} x="0" y={panel.y} width="280" height={panel.height} rx="1" fill="#f7faf8" stroke="#91afa6" />)}
      <Label x={4} y={20} anchor="start" size={14} color={teal}>A / Research planning</Label>
      <path d="M0 30H280" stroke={line} />
      <Module index={0} x={4} y={48} mobile /><Module index={1} x={156} y={48} mobile />
      <path d="M124 121H154" stroke={ink} fill="none" markerEnd={arrow} />
      <Label x={140} y={112} size={14.5}>query</Label>
      <Network x={156} y={246} title="n8n / OpenAI" lines={["Default planner", "External service"]} mobile />
      {["M178 194V244", "M254 246V196"].map(d => <path key={d} d={d} stroke={teal} strokeDasharray="4 3" fill="none" markerEnd={externalArrow} />)}
      <Label x={168} y={222} anchor="end" size={14.5}>question</Label><Label x={244} y={222} anchor="end" size={14.5}>criteria</Label>
      <path d="M276 120H284V432H216V446" stroke={ink} fill="none" markerEnd={arrow} />
      <Label x={278} y={341} anchor="end" size={14.5}>approved criteria</Label>
      <Label x={4} y={346} anchor="start" size={14} color={teal}>B / Retrieval &amp; rules</Label>
      <Network x={4} y={362} title="RIS / labs" lines={["PACS / DICOM", "Hospital host"]} mobile />
      <path d="M124 401H140V476H126" stroke={teal} fill="none" markerEnd={externalArrow} /><Label x={146} y={425} anchor="start" size={14.5}>clinical data</Label>
      <Module index={2} x={4} y={448} mobile /><Module index={3} x={156} y={448} mobile />
      <path d="M124 521H154" stroke={ink} fill="none" markerEnd={arrow} />
      <Label x={140} y={512} size={14.5}>index</Label>
      <path d="M184 594V702H64V748" stroke={ink} fill="none" markerEnd={arrow} />
      <Label x={72} y={724} anchor="start" size={14.5}>candidate records</Label>
      <path d="M248 594V624H282V821H278" stroke={teal} fill="none" markerStart={externalArrow} markerEnd={externalArrow} />
      <Label x={248} y={653} anchor="end" size={14.5} color={teal}>What-If: rules ↔ counts</Label>
      <Label x={248} y={674} anchor="end" size={14.5}>No new model call</Label>
      <Label x={4} y={696} anchor="start" size={14} color={teal}>C / Verification &amp; research</Label>
      <Module index={4} x={4} y={750} mobile /><Module index={5} x={156} y={750} mobile />
      <path d="M124 823H154" stroke={ink} fill="none" markerEnd={arrow} />
      <Label x={140} y={814} size={14.5}>results</Label>
      <Network x={4} y={980} title="Remote Ollama" lines={["If configured", "Remote endpoint"]} mobile />
      {["M24 896V978", "M104 980V898"].map(d => <path key={d} d={d} stroke={teal} strokeDasharray="4 3" fill="none" markerEnd={externalArrow} />)}
      <Label x={118} y={925} anchor="start" size={14.5}>scrubbed records</Label>
      <Label x={118} y={945} anchor="start" size={14.5}>+ image evidence</Label>
      <Label x={118} y={967} anchor="start" size={14.5} color={teal}>↔ model verdicts</Label>
      <path d="M4 1080H280" stroke={line} />
      <Label x={4} y={1103} anchor="start" size={14.5}>Dashed routes cross a network boundary.</Label>
    </> : <>
      <Label x={16} y={30} anchor="start" color={teal} size={14}>NETWORK ENDPOINTS / LOCATION DEPENDS ON CONFIGURATION</Label>
      <path d="M16 44H1222" stroke="#d5ded9" />
      <Network x={222} y={70} title="n8n / OpenAI" lines={["Default text planner", "Question + follow-ups"]} />
      <Network x={428} y={70} title="RIS / labs + PACS" lines={["Reports · lab values", "DICOMweb metadata"]} />
      <Network x={840} y={70} title="Remote Ollama" lines={["If configured", "Records + images"]} />
      <rect x={6} y={228} width={1226} height={418} rx="1" stroke="#91afa6" fill="#f7faf8" />
      <Label x={22} y={253} anchor="start" color={teal} size={14}>LOCAL PROCESSING</Label>
      <Label x={22} y={274} anchor="start" color={teal} size={14}>ON-PREMISE CONFIG.</Label>
      {stages.map((stage, i) => <Module key={stage.id} index={i} x={16 + i * 206} y={310} />)}
      {["M192 390H220", "M604 390H632", "M810 390H838", "M1016 390H1044"].map(d => <path key={d} d={d} stroke={ink} fill="none" markerEnd={arrow} />)}
      <Label x={207} y={303}>query</Label><Label x={619} y={303}>index</Label><Label x={825} y={303}>cohort</Label><Label x={1031} y={303}>verdicts</Label>
      {["M246 310V158", "M374 156V308"].map(d => <path key={d} d={d} stroke={teal} strokeDasharray="5 4" fill="none" markerEnd={externalArrow} />)}
      <Label x={236} y={196} anchor="end">question</Label><Label x={384} y={196} anchor="start">criteria</Label>
      <path d="M516 156V308" stroke={teal} fill="none" markerEnd={externalArrow} />
      <Label x={526} y={210} anchor="start">clinical data</Label>
      {["M864 310V158", "M988 156V308"].map(d => <path key={d} d={d} stroke={teal} strokeDasharray="5 4" fill="none" markerEnd={externalArrow} />)}
      <Label x={854} y={196} anchor="end">scrubbed records</Label><Label x={998} y={196} anchor="start">verdicts</Label>
      <path d="M398 390H412V520H722V468" stroke={ink} fill="none" markerEnd={arrow} />
      <Label x={560} y={508}>approved criteria + temporal constraints</Label>
      <path d="M810 434H824V592H1162V468" stroke="#84968e" fill="none" markerEnd={arrow} />
      <Label x={996} y={619}>simulation counts + bottlenecks · no model call</Label>
      <path d="M1134 466V552H750V468" stroke="#f7faf8" strokeWidth="5" fill="none" />
      <path d="M1134 466V552H750V468" stroke={teal} strokeWidth="1.3" fill="none" markerEnd={externalArrow} />
      <Label x={942} y={540} color={teal}>What-If: criteria overrides</Label>
    </>}
  </svg>;
}
