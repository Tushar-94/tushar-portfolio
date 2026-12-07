import { useEffect, useRef, type RefObject } from "react";
import { edges, type DomainId, type PlanningRoute } from "./content";
import styles from "./CohortArchitecture.module.css";

export function Connections({ mapRef, id, selected, route }: { mapRef: RefObject<HTMLDivElement | null>; id: string; selected: DomainId; route: PlanningRoute }) {
  const svgRef = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const map = mapRef.current, svg = svgRef.current;
    if (!map || !svg) return;
    let frame = 0, disposed = false;
    function draw() {
      if (!map || !svg) return;
      const bounds = map.getBoundingClientRect();
      svg.setAttribute("viewBox", `0 0 ${bounds.width} ${bounds.height}`);
      for (const edge of edges) {
        const from = map.querySelector(`[data-cohort-anchor="${edge.from}"]`), to = map.querySelector(`[data-cohort-anchor="${edge.to}"]`);
        const path = svg.querySelector(`[data-flow="${edge.id}"]`);
        if (!from || !to || !path) continue;
        const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
        const start = { x: a.left + a.width / 2 - bounds.left, y: a.top + a.height / 2 - bounds.top };
        const end = { x: b.left + b.width / 2 - bounds.left, y: b.top + b.height / 2 - bounds.top };
        let points: { x: number; y: number }[];
        const bypass = bounds.width < 650 && ["ris-request", "pacs-request", "reports", "image-work", "verdicts"].includes(edge.id);
        if (bypass) {
          const x = ["pacs-request", "image-work"].includes(edge.id) ? bounds.width - 9 : 9;
          points = [start, { x: start.x, y: start.y + 10 }, { x, y: start.y + 10 }, { x, y: end.y - 10 }, { x: end.x, y: end.y - 10 }, end];
        } else if (edge.id === "cloud-question") {
          const x = bounds.width - 9;
          points = [start, { x: start.x, y: start.y - 14 }, { x, y: start.y - 14 }, { x, y: end.y }, end];
        } else if (edge.id === "cloud-plan") {
          const x = bounds.width - 22;
          points = [start, { x, y: start.y }, { x, y: end.y - 22 }, { x: end.x, y: end.y - 22 }, end];
        } else if (edge.side) {
          const x = edge.side === "left" ? 9 : bounds.width - (edge.id === "cloud-plan" ? 22 : 9);
          points = [start, { x, y: start.y }, { x, y: end.y }, end];
        } else if (Math.abs(start.y - end.y) < 70 && Math.abs(start.x - end.x) > 40) {
          const x = (start.x + end.x) / 2;
          points = [start, { x, y: start.y }, { x, y: end.y }, end];
        } else {
          const y = ["scrubbed", "image-work"].includes(edge.id) ? end.y - 9 : (start.y + end.y) / 2;
          points = [start, { x: start.x, y }, { x: end.x, y }, end];
        }
        path.setAttribute("d", points.map((point, index) => `${index ? "L" : "M"}${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(" "));
      }
      svg.dataset.ready = "true";
    }
    const schedule = () => { if (!disposed) { cancelAnimationFrame(frame); frame = requestAnimationFrame(draw); } };
    const observer = new ResizeObserver(schedule);
    observer.observe(map);
    map.querySelectorAll("[data-cohort-anchor]").forEach(element => observer.observe(element));
    document.fonts.ready.then(schedule); schedule();
    return () => { disposed = true; observer.disconnect(); cancelAnimationFrame(frame); };
  }, [mapRef]);
  return <svg ref={svgRef} className={styles.connections} fill="none" aria-hidden="true"><defs><marker id={`${id}-arrow`} viewBox="0 0 7 7" markerWidth="7" markerHeight="7" markerUnits="userSpaceOnUse" refX="7" refY="3.5" orient="auto"><path d="M0 0 7 3.5 0 7Z" fill="context-stroke" stroke="none" /></marker></defs><g stroke="currentColor" strokeWidth="1" markerEnd={`url(#${id}-arrow)`}>{edges.map(edge => <path key={edge.id} data-flow={edge.id} data-active={edge.domains.includes(selected)} data-enabled={!edge.route || edge.route === route} data-kind={edge.kind ?? "evidence"} />)}</g></svg>;
}
