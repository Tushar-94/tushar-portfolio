import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Reveal } from "./Reveal";
import styles from "./Home.module.css";

const hackathons = [
  {
    id: "schubki",
    event: "SchubKI National AI Hackathon",
    project: "LogIQ",
    href: "/projects/logiq-ai-agent",
    recognition: null,
    description: "Developed an agentic log investigation system using specialized tools to analyze operational data and support evidence-based incident diagnosis.",
  },
  {
    id: "medtech",
    event: "MedTech & More 2026",
    project: "CohortLens",
    href: "/projects/clinical-cohort-ai-agent",
    recognition: "2ND PLACE",
    description: "Built a privacy-aware clinical AI agent that accelerates patient cohort discovery across clinical records and medical imaging, earning second place.",
  },
];

// Original event symbols, not official event logos.
function EventSymbol({ kind }: { kind: string }) {
  return <svg className={styles.eventSymbol} aria-hidden="true" viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 7H7v10M39 7h10v10M7 39v10h10m32-10v10H39" />
    {kind === "schubki" ? <>
      <path d="m17 18 11 10 11-10M17 38l11-10 11 10" />
      <circle cx="17" cy="18" r="3" fill="var(--background)" /><circle cx="39" cy="18" r="3" fill="var(--background)" />
      <circle cx="17" cy="38" r="3" fill="var(--background)" /><circle cx="39" cy="38" r="3" fill="var(--background)" /><circle cx="28" cy="28" r="4" fill="currentColor" />
    </> : <>
      <path d="M24 15h8v9h9v8h-9v9h-8v-9h-9v-8h9Z" />
      <path d="M24 28h8m-4-4v8" />
    </>}
  </svg>;
}

export function Hackathons() {
  return <section id="hackathons" className={styles.section} aria-labelledby="hackathons-title">
    <Container>
      <Reveal><div className={`${styles.sectionHeading} ${styles.workHeading}`}>
        <div><p className={styles.eyebrow}>03 / Hackathons</p><h2 id="hackathons-title">HACKATHONS</h2></div>
        <p>Real challenges.<br />Collaborative engineering.</p>
      </div></Reveal>
      <div className={styles.hackathonList}>{hackathons.map((event) => <Reveal key={event.id}>
        <Link href={event.href} className={styles.hackathonCard} aria-labelledby={`${event.id}-event ${event.id}-project`} aria-describedby={`${event.id}-description`}>
          <EventSymbol kind={event.id} />
          <div className={styles.hackathonIdentity}>
            <h3 id={`${event.id}-event`}>{event.event}</h3>
            <div className={styles.hackathonProject}><span id={`${event.id}-project`}>{event.project}</span>{event.recognition && <span className={styles.hackathonRecognition}>{event.recognition}</span>}</div>
          </div>
          <p id={`${event.id}-description`} className={styles.hackathonDescription}>{event.description}</p>
          <span className={styles.hackathonAction}>Explore project <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </Link>
      </Reveal>)}</div>
      <p className={styles.eventSymbolNote}>Custom event symbols · Not official logos</p>
    </Container>
  </section>;
}
