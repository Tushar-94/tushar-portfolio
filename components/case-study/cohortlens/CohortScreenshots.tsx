"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./CohortLens.module.css";

const screens = [
  { name: "Criteria", file: "criteria", title: "A question becomes reviewable rules.", description: "The workbench shows the interpreted clinical question alongside diagnosis codes, lab thresholds, scan requirements, and explicit assumptions.", alt: "CohortLens showing plain-language eligibility assumptions alongside structured diagnosis, MRI, age, date, and laboratory criteria." },
  { name: "Evidence", file: "evidence", title: "Follow the decision back to its evidence.", description: "Clinical checks sit alongside report references and imaging previews. Linked studies open in OHIF for closer inspection.", alt: "CohortLens evidence view with laboratory checks, linked brain imaging, MRI previews, and a report reference." },
  { name: "Patient funnel", file: "funnel", title: "See where the cohort narrows.", description: "A CONSORT / PRISMA-style flow exposes the effect of successive eligibility rules and supports a vector SVG export.", alt: "CohortLens patient funnel showing the screened population, remaining patients, and exclusion counts at successive criteria." },
];

export function CohortScreenshots() {
  const [selected, setSelected] = useState(0);
  const screen = screens[selected];
  return <div>
    <div className={styles.galleryChoices} role="group" aria-label="Application screenshots">
      {screens.map((item, index) => <button key={item.file} type="button" aria-pressed={selected === index} aria-controls="cohort-screenshot" onClick={() => setSelected(index)}><span aria-hidden="true">0{index + 1}</span> {item.name}</button>)}
    </div>
    <figure id="cohort-screenshot" className={styles.galleryFigure}>
      <a href={`/cohortlens/${screen.file}.webp`} target="_blank" rel="noopener noreferrer" aria-label={`Open ${screen.name.toLowerCase()} screenshot at full size (opens in a new tab)`}>
        <Image src={`/cohortlens/${screen.file}.webp`} alt={screen.alt} width={1152} height={720} sizes="(max-width: 1023px) calc(100vw - 48px), 880px" className={styles.screenImage} />
      </a>
      <figcaption aria-live="polite" aria-atomic="true"><h3>{screen.title}</h3><p>{screen.description}</p></figcaption>
    </figure>
    <p className={styles.note}>Application screenshots from the supplied CohortLens demo recording. Select an image to open it at full size; displayed counts belong to the recorded example.</p>
  </div>;
}
