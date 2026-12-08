import Image from "next/image";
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
    logo: { src: "/hackathons/schubki.svg", alt: "SchubKI organizer logo", width: 271, height: 104 },
    recognition: null,
    description: "Developed an agentic log investigation system using specialized tools to analyze operational data and support evidence-based incident diagnosis.",
  },
  {
    id: "medtech",
    event: "MedTech & More 2026",
    project: "CohortLens",
    href: "/projects/clinical-cohort-ai-agent",
    logo: { src: "/hackathons/stimulate.png", alt: "Research Campus STIMULATE organizer logo", width: 180, height: 137 },
    recognition: "2ND PLACE",
    description: "Built a privacy-aware clinical AI agent that accelerates patient cohort discovery across clinical records and medical imaging, earning second place.",
  },
];

export function Hackathons() {
  return <section id="hackathons" className={styles.section} aria-labelledby="hackathons-title">
    <Container>
      <Reveal><div className={`${styles.sectionHeading} ${styles.workHeading}`}>
        <div><p className={styles.eyebrow}>03 / Hackathons</p><h2 id="hackathons-title">HACKATHONS</h2></div>
        <p>Real challenges.<br />Collaborative engineering.</p>
      </div></Reveal>
      <div className={styles.hackathonList}>{hackathons.map((event) => <Reveal key={event.id}>
        <Link href={event.href} className={styles.hackathonCard} aria-labelledby={`${event.id}-event ${event.id}-project`} aria-describedby={`${event.id}-description`}>
          <Image src={event.logo.src} alt={event.logo.alt} width={event.logo.width} height={event.logo.height} className={styles.eventLogo} sizes="(max-width: 767px) 64px, 80px" unoptimized />
          <div className={styles.hackathonIdentity}>
            <h3 id={`${event.id}-event`}>{event.event}</h3>
            <div className={styles.hackathonProject}><span id={`${event.id}-project`}>{event.project}</span>{event.recognition && <span className={styles.hackathonRecognition}>{event.recognition}</span>}</div>
          </div>
          <p id={`${event.id}-description`} className={styles.hackathonDescription}>{event.description}</p>
          <span className={styles.hackathonAction}>Explore project <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </Link>
      </Reveal>)}</div>
    </Container>
  </section>;
}
