"use client";

import { useEffect, useRef, useState } from "react";
import { revealThreshold } from "@/components/shared/useSectionEffect";

export function usePlayback() {
  const viewport = useRef(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const sync = () => setVisible(inView && !document.hidden);
    const preference = () => setPaused(motion.matches);
    preference();

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= revealThreshold;
      sync();
    }, { threshold: revealThreshold });
    observer.observe(viewport.current);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", preference);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", preference);
    };
  }, []);

  return { viewport, playing: visible && !paused, paused, setPaused };
}

export function RotationControl({ label, paused, setPaused }) {
  const action = (paused ? "Play " : "Pause ") + label;
  return (
    <button className="rotation-control" type="button" aria-label={action} title={action}
      onClick={() => setPaused(value => !value)}>
      <svg viewBox="0 0 20 20" width="19" height="19" fill="currentColor" aria-hidden="true">
        <path d={paused ? "M5 3L17 10L5 17Z" : "M5 3H8V17H5ZM12 3H15V17H12Z"} />
      </svg>
    </button>
  );
}
