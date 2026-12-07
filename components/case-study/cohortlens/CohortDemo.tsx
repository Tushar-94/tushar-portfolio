"use client";

import { useEffect, useRef } from "react";
import styles from "./CohortLens.module.css";

const demoUrl = "/projects/cohortlens/demo.mp4";

function loadDemo(video: HTMLVideoElement) {
  if (!video.hasAttribute("src")) video.src = demoUrl;
}

export function CohortDemo() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      loadDemo(element);
      return;
    }
    // Keep the MP4 out of the initial page load; attach it as the workbench approaches.
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        loadDemo(element);
        observer.disconnect();
      }
    }, { rootMargin: "200px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <figure className={styles.demo} aria-labelledby="cohort-demo-title">
    <div className={styles.demoHeading}><h3 id="cohort-demo-title">CohortLens in action</h3><span className={styles.eyebrow}>Application demo / 1 min</span></div>
    <video
      ref={video}
      poster="/cohortlens/simulator.webp"
      controls
      preload="metadata"
      playsInline
      width={1280}
      height={720}
      aria-labelledby="cohort-demo-title"
      aria-describedby="cohort-demo-caption"
      onFocus={event => loadDemo(event.currentTarget)}
      className={styles.demoVideo}
    >
      Your browser does not support embedded video. <a href={demoUrl}>Open the CohortLens demonstration.</a>
    </video>
    <figcaption id="cohort-demo-caption" className={styles.screenCaption}>
      <span>Follow a research question through criteria, evidence review, imaging, and What-If exploration.</span>
      <a href={demoUrl} target="_blank" rel="noopener noreferrer">Open video ↗<span className="sr-only"> (opens in a new tab)</span></a>
    </figcaption>
  </figure>;
}
