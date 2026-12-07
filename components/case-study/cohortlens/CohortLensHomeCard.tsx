import Image from "next/image";
import Link from "next/link";
import { cohortLens } from "@/data/cohortlens";
import styles from "./CohortLens.module.css";

export function CohortLensHomeCard() {
  return <article className={styles.homeCard} aria-labelledby="home-cohortlens-title">
    <figure className={styles.screen}>
      <div className={styles.screenBar}><span>Clinical research / What-If</span><span>04</span></div>
      <Link href={`/projects/${cohortLens.slug}`} aria-label="Explore CohortLens case study">
        <Image src="/cohortlens/simulator.webp" alt="CohortLens application with adjustable eligibility criteria, a patient funnel, and a bottleneck advisor." width={1152} height={720} sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1279px) 50vw, 636px" className={styles.screenImage} />
      </Link>
      <figcaption className={styles.screenCaption}>Explore feasibility. Keep the evidence in view.</figcaption>
    </figure>
    <div>
      <p className={styles.eyebrow}>04 <span aria-hidden="true">/</span> Applied AI · Healthcare</p>
      <h3 id="home-cohortlens-title"><Link href={`/projects/${cohortLens.slug}`}>CohortLens</Link></h3>
      <p className={styles.recognition}>2nd place / MedTech &amp; More 2026</p>
      <p className={styles.intro}>Clinical questions become auditable cohorts. A local-first workbench brings reports, labs, and DICOM imaging together—with evidence review and a What-If Simulator that needs no LLM calls.</p>
      <ul className={styles.homeTags} aria-label="CohortLens technologies">{cohortLens.technologies.slice(0,4).map(tag => <li key={tag}>{tag}</li>)}</ul>
      <Link href={`/projects/${cohortLens.slug}`} className={styles.textLink}>Explore case study <span aria-hidden="true">→</span><span className="sr-only">: CohortLens</span></Link>
    </div>
  </article>;
}
