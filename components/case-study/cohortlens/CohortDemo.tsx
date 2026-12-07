"use client";

import { useRef, useState } from "react";
import { cohortLens } from "@/data/cohortlens";
import styles from "./CohortLens.module.css";

export function CohortDemo() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState(false);
  async function play() {
    setStarted(true);
    try { await video.current?.play(); } catch { setError(true); }
  }
  return <figure>
    <div className={styles.videoFrame}>
      <video ref={video} controls={started} playsInline preload="none" poster="/projects/cohortlens/demo-poster.jpg" aria-label="CohortLens product demonstration" aria-describedby="cohort-demo-description" onPlay={() => setStarted(true)} onError={() => setError(true)}>
        <source src="/projects/cohortlens/demo.mp4" type="video/mp4" />
        Your browser does not support this video. <a href={cohortLens.videoUrl}>Watch the demo on Google Drive</a>.
      </video>
      {!started && <button type="button" className={styles.playButton} onClick={play} aria-label="Play CohortLens product demo">
        <span className={styles.playCircle}><svg width="22" height="24" viewBox="0 0 22 24" fill="none" aria-hidden="true"><path d="M5 3 19 12 5 21V3Z" fill="currentColor" /></svg></span>
        <span className={styles.playLabel}><span>See CohortLens in action</span><small>01:00 / Product walkthrough</small></span>
      </button>}
    </div>
    <figcaption className={styles.videoCaption}><p id="cohort-demo-description">A walkthrough of the clinical research workbench.</p><a className={styles.textLink} href={cohortLens.videoUrl} target="_blank" rel="noopener noreferrer">Open original video<span className="sr-only"> on Google Drive (opens in a new tab)</span></a></figcaption>
    {error && <p className={styles.note} role="status">Playback could not start automatically. Use the video controls or open the original video above.</p>}
  </figure>;
}
