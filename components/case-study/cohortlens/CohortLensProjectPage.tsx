import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { cohortCapabilities, cohortLens, cohortTechnologyGroups } from "@/data/cohortlens";
import { CohortArchitecture } from "./CohortArchitecture";
import { CohortDemo } from "./CohortDemo";
import styles from "./CohortLens.module.css";

function Section({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
  return <section id={id} className={styles.section} aria-labelledby={`${id}-title`}><div className={styles.sectionHeading}><p className={styles.eyebrow}>{label}</p><h2 id={`${id}-title`}>{title}</h2></div><div className={styles.sectionBody}>{children}</div></section>;
}

export function CohortLensProjectPage() {
  return <>
    <a href="#cohort-content" className="fixed left-6 top-3 z-[100] -translate-y-[160%] bg-foreground px-5 py-3 text-background! focus:translate-y-0">Skip to content</a>
    <Navbar activePath="/projects" />
    <main id="cohort-content" className={styles.page} tabIndex={-1}>
      <article>
        <header className={styles.hero}><Container>
          <Link className={styles.back} href="/projects">All projects</Link>
          <div className={styles.heroTop}><p className={styles.eyebrow}>Healthcare AI / {cohortLens.context}</p><a className={styles.recognition} href={`${cohortLens.githubUrl}#recognition`} target="_blank" rel="noopener noreferrer">{cohortLens.recognition} · Hackathon<span className="sr-only"> recognition in the project repository (opens in a new tab)</span></a></div>
          <h1>{cohortLens.name}</h1>
          <p className={styles.heroStatement}>Days of chart review.<span>Minutes to a research cohort.</span></p>
          <p className={styles.intro}>A clinical research agent that connects hospital reports, laboratory results, and medical imaging. Ask a question, approve the criteria, and follow every patient decision back to its evidence.</p>
          <div className={styles.actions}><a className={styles.primary} href="#demo">Watch the demo</a><a className={styles.secondary} href={cohortLens.githubUrl} target="_blank" rel="noopener noreferrer">View source on GitHub<span className="sr-only"> (opens in a new tab)</span></a></div>
          <dl className={styles.heroFacts}><div><dt>Hospital-system integration</dt><dd>RIS + PACS</dd></div><div><dt>Clinical verification</dt><dd>On-premise</dd></div><div><dt>Research output</dt><dd>Source-linked</dd></div></dl>
          <nav className={styles.jumpLinks} aria-label="CohortLens case study sections"><a href="#challenge">The challenge</a><a href="#demo">Demo</a><a href="#architecture">Architecture</a><a href="#validation">Validation</a><a href="#implementation">Implementation</a></nav>
        </Container></header>
        <Container>
          <Section id="challenge" label="The problem" title="Two systems. One research question.">
            <p className={styles.bodyCopy}>A researcher needs adults with an active malignancy, a baseline examination in a specific period, laboratory results near that examination, and a CT series with sufficiently thin slices. The answer is spread across report PDFs, laboratory sheets, and a separate imaging archive.</p>
            <p className={styles.bodyCopy}>Manually assembling that cohort can take days or weeks: switching between systems, reading each report, matching patient records, checking dates and units, and copying the evidence into a spreadsheet. The challenge was to automate this work while keeping sensitive clinical information inside the hospital environment.</p>
            <div className={styles.comparison}><div><h3>The manual workflow</h3><ul><li>Search reports and imaging separately.</li><li>Reconcile patient IDs and examination dates.</li><li>Check each threshold and copy the evidence.</li><li>Repeat the process when a criterion changes.</li></ul></div><div><h3>The CohortLens workflow</h3><ul><li>Turn the question into reviewable criteria.</li><li>Join local RIS and PACS evidence.</li><li>Apply rules and verify clinical meaning.</li><li>Export the cohort with reasons and sources.</li></ul></div></div>
            <div className={styles.timeComparison}><strong>Days / weeks</strong><span>of manual assembly</span><span aria-hidden="true">/</span><strong>Minutes</strong><span>for the prototype workflow</span></div>
            <p className={styles.note}>The manual timescale describes the workflow problem. CohortLens demonstrates the automated research workflow without claiming a measured hospital-wide speedup.</p>
          </Section>
          <Section id="demo" label="Product walkthrough" title="See the workflow in action."><CohortDemo /><details className={styles.details}><summary>What the workbench brings together</summary><p>Natural-language research questions, editable criteria, patient eligibility results, source evidence, imaging links, cohort attrition, what-if exploration, and research exports. The optional synthetic-data workflow creates clearly labeled fictional training examples separately from the retrieved cohort.</p></details></Section>
          <section id="architecture" className={styles.architectureSection} aria-labelledby="architecture-title"><div className={styles.architectureSectionHeading}><div><p className={styles.eyebrow}>System design</p><h2 id="architecture-title">Clinical retrieval, end to end.</h2></div><p className={styles.bodyCopy}>A detailed view of the interfaces, execution boundaries, data contracts, and feedback loops behind CohortLens. Explore how the research question becomes an evidence-linked cohort.</p></div><CohortArchitecture /></section>
          <Section id="eligibility" label="Decision logic" title="Every requirement needs its own evidence.">
            <p className={styles.bodyCopy}>Finding the word “tumor” does not establish active malignancy. A report can describe a benign lesion, negate a finding, or refer to a past diagnosis. Likewise, a thin-slice CT requirement belongs to DICOM metadata, not a keyword search over PDF text.</p>
            <p className={styles.bodyCopy}>The system separates clinical interpretation from numerical checks. Values, units, timing, and source references travel together so a reviewer can understand why a record qualifies or needs attention.</p>
            <p className={styles.note}><strong>Illustrative eligibility check.</strong> The values below are fictional and explain the rule logic.</p>
            <div className={styles.tableWrap} role="region" aria-label="Fictional eligibility example, scroll horizontally on smaller screens" tabIndex={0}><table className={styles.table}><thead><tr><th scope="col">Requirement</th><th scope="col">Observed example</th><th scope="col">Check</th></tr></thead><tbody>
              <tr><th scope="row">Age &gt;18 at baseline</th><td>45 years</td><td className={styles.pass}>45 &gt; 18</td></tr>
              <tr><th scope="row">Baseline in 2016–2020</th><td>June 30, 2018</td><td className={styles.pass}>In range</td></tr>
              <tr><th scope="row">CT series ≤3 mm</th><td>CT · 2.5 mm</td><td className={styles.pass}>2.5 ≤ 3</td></tr>
              <tr><th scope="row">Hemoglobin ≥10 g/dL</th><td>11.2 g/dL</td><td className={styles.pass}>11.2 ≥ 10</td></tr>
              <tr><th scope="row">Platelets ≥100 × 10⁹/L</th><td>150 × 10⁹/L</td><td className={styles.pass}>150 ≥ 100</td></tr>
              <tr><th scope="row">Labs within 30 days before baseline</th><td>Collected 20 days before</td><td className={styles.pass}>0 ≤ 20 ≤ 30</td></tr>
            </tbody></table></div>
            <p className={styles.note}>Active malignancy still requires interpretation of the clinical findings. Missing information and unresolved findings should remain visible for review.</p>
          </Section>
          <Section id="privacy" label="Data boundaries" title="Keep the records close to their source.">
            <p className={styles.bodyCopy}>The published architecture uses question-only cloud planning or a local planner, followed by local retrieval and clinical verification. The boundary is designed into the data flow.</p>
            <div className={styles.privacyRows}><div className={styles.privacyRow}><h3>Before planning</h3><p>An identifier guard checks the research question. The cloud planning path receives the question, not a batch of patient records.</p></div><div className={styles.privacyRow}><h3>Before AI review</h3><p>HMAC research identifiers, shifted dates, free-text scrubbing, and a known-identifier leak check prepare the payload for local MedGemma.</p></div><div className={styles.privacyRow}><h3>Before collaboration</h3><p>Hospital-internal and pseudonymized exports serve different audiences. The re-identification key remains separate and local.</p></div></div>
            <p className={styles.note}>Pseudonymization is not complete anonymization. This hackathon prototype demonstrates privacy controls; it does not claim clinical validation or regulatory certification.</p>
          </Section>
          <Section id="workbench" label="Beyond retrieval" title="A cohort is the start of the investigation."><div className={styles.capabilities}>{cohortCapabilities.map(item => <div key={item.label} className={styles.capability}><p className={styles.eyebrow}>{item.label}</p><h3>{item.title}</h3><p>{item.description}</p></div>)}</div></Section>
          <Section id="validation" label="Validation &amp; traceability" title="Make every decision inspectable."><p className={styles.bodyCopy}>A research cohort needs a defensible selection process. CohortLens keeps the approved criteria, per-record rule checks, source references, clinical assessments, and unresolved findings together.</p><div className={styles.capabilities}><div className={styles.capability}><p className={styles.eyebrow}>Criteria fidelity</p><h3>Preserve the researcher’s intent</h3><p>Validate supported criteria, ground restrictions in the question, and present assumptions for review before execution.</p></div><div className={styles.capability}><p className={styles.eyebrow}>Source grounding</p><h3>Locate the evidence</h3><p>Connect report quotations to their source documents and retain imaging references, technical checks, and consistency flags.</p></div><div className={styles.capability}><p className={styles.eyebrow}>Reviewable outcomes</p><h3>Keep uncertainty visible</h3><p>Inclusion, exclusion, and needs-review remain distinct. A missing or unavailable model assessment is not treated as successful verification.</p></div><div className={styles.capability}><p className={styles.eyebrow}>Implementation checks</p><h3>Exercise the workflow with fixtures</h3><p>The repository includes offline backend and frontend tests using synthetic examples, alongside source-level validation and privacy checks.</p></div></div><p className={styles.note}>This is a research prototype. Its privacy controls and evidence checks do not constitute clinical validation or regulatory certification.</p><a className={styles.textLink} href={`${cohortLens.githubUrl}/tree/main/tests`} target="_blank" rel="noopener noreferrer">Explore validation tests<span className="sr-only"> (opens in a new tab)</span></a></Section>
          <Section id="implementation" label="Engineering stack" title="From connectors to the research workbench."><div className={styles.technologyGroups}>{cohortTechnologyGroups.map(group => <div key={group.title} className={styles.technologyGroup}><h3>{group.title}</h3><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}</div><p className={styles.note}>Built during the MedTech &amp; More Hackathon, December 3–5, 2026, at Research Campus STIMULATE in Magdeburg. The project repository records a second-place finish.</p></Section>
          <footer className={styles.closing}><div className={styles.closingInner}><div><h2>Explore the implementation.</h2><p>Connectors, eligibility rules, verification, and the complete workbench.</p></div><a className={styles.primary} href={cohortLens.githubUrl} target="_blank" rel="noopener noreferrer">View GitHub repository<span className="sr-only"> (opens in a new tab)</span></a></div><nav className={styles.closingNav} aria-label="Continue exploring projects"><Link className={styles.textLink} href="/projects">All projects</Link><Link className={styles.textLink} href="/#contact">Discuss the project</Link></nav></footer>
        </Container>
      </article>
    </main>
    <Footer />
  </>;
}
