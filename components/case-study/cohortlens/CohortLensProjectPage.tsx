import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Tag } from "@/components/ui/Tag";
import { CaseStudySection } from "@/components/case-study/CaseStudySection";
import { cohortHighlights, cohortLens, cohortStack, cohortWorkflow } from "@/data/cohortlens";
import { CohortArchitecture } from "./CohortArchitecture";
import { CohortDemo } from "./CohortDemo";
import styles from "./CohortLens.module.css";
import architectureStyles from "./ResearchArchitecture.module.css";

export function CohortLensProjectPage() {
  return <div className={styles.page}>
    <a href="#cohort-content" className="fixed left-6 top-3 z-[100] -translate-y-[160%] bg-foreground px-5 py-3 text-background! focus:translate-y-0">Skip to content</a>
    <Navbar activePath="/projects" />
    <main id="cohort-content" tabIndex={-1} className="focus:outline-none">
      <article>
        <header className={styles.hero}>
          <Container>
            <div className={styles.heroTop}>
              <Link href="/projects" className={styles.back}>← All projects</Link>
              <p className={styles.recognition}>2nd place <span aria-hidden="true">/</span> <span>MedTech &amp; More 2026</span></p>
            </div>
            <div className={styles.heroGrid}>
              <div>
                <p className={styles.eyebrow}>Applied AI / Healthcare / Research prototype</p>
                <p className={styles.projectName}>CohortLens</p>
                <h1 className={styles.tagline}>Clinical cohort discovery.<span>From weeks to minutes.</span></h1>
                <p className={styles.intro}>CohortLens is a privacy-aware clinical research agent that transforms natural-language study criteria into evidence-backed patient cohorts. By connecting clinical reports, laboratory records, and DICOM imaging locally, it helps researchers complete cohort discovery workflows that can otherwise take days or weeks—in minutes.</p>
                <p className={styles.note}>“Weeks to minutes” describes the workflow goal; a comparative timing benchmark is not established.</p>
                <div className={styles.actions}>
                  <a href="#workbench" className={styles.button}>Explore the workbench <span aria-hidden="true">↓</span></a>
                  <a href="#architecture" className={styles.textLink}>System architecture <span aria-hidden="true">↗</span></a>
                  <a href={cohortLens.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.textLink}>View source on GitHub <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
                </div>
              </div>
              <figure className={styles.screen}>
                <div className={styles.screenBar}><span>Workbench / What-If Simulator</span><span className={styles.screenDots} aria-hidden="true"><i /><i /><i /></span></div>
                <Image src="/cohortlens/simulator.webp" alt="CohortLens What-If Simulator with eligibility sliders, cohort counts, an attrition funnel, and bottleneck recovery estimates." width={1152} height={720} sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1279px) 50vw, 636px" className={styles.screenImage} preload />
                <figcaption className={styles.screenCaption}><span>Actual application · recorded demo</span><a href="/cohortlens/simulator.webp" target="_blank" rel="noopener noreferrer">View full size ↗<span className="sr-only"> (opens in a new tab)</span></a></figcaption>
              </figure>
            </div>
            <dl className={styles.facts}>
              <div><dt>Connected evidence</dt><dd>Reports + labs + imaging</dd></div>
              <div><dt>Clinical verification</dt><dd>On-premise MedGemma</dd></div>
              <div><dt>What-If exploration</dt><dd>Deterministic. No LLM calls.</dd></div>
            </dl>
            <nav className={styles.sectionNav} aria-label="CohortLens case study sections">
              <a href="#workflow">01 / Workflow</a><a href="#workbench">02 / Workbench</a><a href="#what-if">03 / What-If</a><a href="#architecture">04 / Architecture</a><a href="#engineering">05 / Engineering</a>
            </nav>
          </Container>
        </header>

        <Container>
          <div id="workflow" className="scroll-mt-24">
            <CaseStudySection number="01" title="From question to cohort">
              <p className={styles.lead}>Finding a research cohort should not mean piecing together disconnected hospital systems by hand.</p>
              <p className={styles.copy}>A single study question can span unstructured reports, lab thresholds, and imaging requirements. CohortLens brings them into one reviewable workflow, with explicit criteria and supporting evidence at each step.</p>
              <ol className={styles.workflow}>
                {cohortWorkflow.map((stage, index) => <li key={stage.title}>
                  <span className={styles.eyebrow}>0{index + 1} / Workflow</span>
                  <h3>{stage.title}</h3><p>{stage.detail}</p><p className={styles.eyebrow}>{stage.label}</p>
                </li>)}
              </ol>
            </CaseStudySection>
          </div>

          <div id="workbench" className="scroll-mt-24">
            <CaseStudySection number="02" title="Inside the workbench">
              <CohortDemo />
            </CaseStudySection>
          </div>

          <div id="what-if" className="scroll-mt-24">
            <CaseStudySection number="03" title="What-If Simulator">
              <div className={styles.simulatorHeader}>
                <div><p className={styles.eyebrow}>Feasibility / without another model run</p><h3 className="mt-3">Small changes to criteria.<br />A clearer picture of feasibility.</h3></div>
                <div className={styles.noCalls}><strong>0</strong><span>LLM calls per simulation</span></div>
              </div>
              <p className={styles.copy}>Modify age, lab thresholds, scan requirements, or date windows and immediately explore how cohort eligibility changes. The simulator re-screens the full local index using the same Python eligibility engine, showing eligible and review counts as criteria tighten or relax.</p>
              <ul className={styles.controls} aria-label="Available simulator controls">{["Age", "Baseline years", "Lab thresholds", "Lab window", "Scan modality", "Slice thickness"].map(control => <li key={control}>{control}</li>)}</ul>
              <div className={styles.engineeringPair}>
                <div><h4>Reuse the rules engine</h4><p>Criteria overrides feed directly into <code>cohort_filter.evaluate()</code>. Numerical feasibility does not require another clinical language-model verification pass.</p></div>
                <div><h4>Find the restrictive rule</h4><p>The Bottleneck Advisor estimates how many additional patients fail only one check. It helps researchers see which constraint is worth investigating.</p></div>
              </div>
              <p className={styles.note}>The simulator estimates deterministic eligibility without a new LLM call. Revised criteria still need clinical review and model verification before inclusion decisions.</p>
            </CaseStudySection>
          </div>

          <div id="architecture" className="scroll-mt-24">
            <section className={architectureStyles.section} aria-labelledby="cohort-architecture-title">
              <div className={architectureStyles.heading}><div><span className={architectureStyles.number}>04</span><h2 id="cohort-architecture-title">Patient data stays local.</h2></div><div>
              <p className={styles.lead}>Keep clinical retrieval and verification within hospital infrastructure.</p>
              <p className={styles.copy}>In the on-premise configuration, reports, laboratory data, and imaging metadata are indexed and screened locally. The FastAPI backend binds to the local machine by default; the What-If Simulator, evidence assembly, and exports run there too. Hospital connectors, model endpoints, and frontend hosting determine the actual deployment boundary.</p>
              </div></div>
              <CohortArchitecture />
              <div className={architectureStyles.notes}>
              <dl className={styles.privacyList}>
                <div><dt>Clinical records & inference</dt><dd>HMAC-SHA256 pseudonyms, date shifts, payload minimization, and text scrubbing precede model input. Ollama defaults to localhost, but the code also supports remote MedGemma endpoints. Local inference requires a local or hospital-controlled endpoint. RIS and PACS addresses are configurable; demo defaults point to hosted hackathon systems.</dd></div>
                <div><dt>Question parsing</dt><dd>The default criteria parser sends research-question text and follow-up criteria to n8n / OpenAI after a local identifier-pattern check. Setting <code>CRITERIA_SOURCE=local</code> uses Ollama instead. This text check reduces disclosure risk; it does not guarantee that all identifiers are detected.</dd></div>
                <div><dt>Optional voice & synthetic AI</dt><dd>Voice input sends dictated question audio to OpenAI for transcription before the resulting text reaches the question privacy check. Optional Adaption Labs generation sends synthetic specifications and criteria-derived prompts; synthetic JSONL can also be uploaded. These integrations are separate from local patient screening.</dd></div>
                <div><dt>Auditability & identities</dt><dd>Source quotes are checked against report text, with report references, page locations, and character offsets. Pipeline status records whether verification ran; uncertain cases support human review. The pseudonym map and re-identification lookup remain in local storage, separate from research exports.</dd></div>
                <div><dt>Telemetry & hosting</dt><dd>FastAPI disables access logging and tracing, metrics, and log telemetry. The frontend contains error-reporting hooks that can forward errors, stacks, and route context to Lovable when those hooks are present, including editor previews. Frontend hosting and error reporting must be considered when defining an on-premise deployment.</dd></div>
              </dl>
              <p className={styles.note}>This architecture supports privacy-aware deployment, not a blanket zero-cloud claim. Pseudonymized records remain personal data; clinical validation and regulatory compliance are not established by this prototype.</p>
              </div>
            </section>
          </div>

          <div id="engineering" className="scroll-mt-24">
            <CaseStudySection number="05" title="Engineering highlights">
              <ul className={styles.highlights}>{cohortHighlights.map((item, index) => <li key={item.title}>
                <p className={`${styles.eyebrow} mb-3! mt-0! pt-0!`}>0{index + 1} / Engineering</p>
                <h3>{item.title}</h3><p>{item.body}</p><p className={styles.eyebrow}>{item.detail}</p>
              </li>)}</ul>
            </CaseStudySection>
          </div>

          <CaseStudySection number="06" title="Built with">
            <div className={styles.stack}>{cohortStack.map(group => <div key={group.title}><h3>{group.title}</h3><ul>{group.items.map(item => <li key={item}><Tag>{item}</Tag></li>)}</ul></div>)}</div>
            <p className={`${styles.note} mt-8!`}>Awarded 2nd place at the MedTech &amp; More Hackathon 2026, Research Campus STIMULATE, Otto von Guericke University Magdeburg, as documented in the project README.</p>
          </CaseStudySection>

          <nav className={styles.closing} aria-label="Project navigation">
            <Link href="/projects" className={styles.textLink}>← Explore all projects</Link>
            <Link href="/#contact" className={styles.textLink}>Let’s talk about the engineering <span aria-hidden="true">↗</span></Link>
          </nav>
        </Container>
      </article>
    </main>
    <Footer />
  </div>;
}
