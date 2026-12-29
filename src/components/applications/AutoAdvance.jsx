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
    <button className="
      rotation-control w-11 h-11 inline-grid place-items-center p-0 rounded-[50%] [border:1px_solid_#bccde0]
      text-bronex-blue bg-transparent cursor-pointer [&:hover]:bg-[#e7f2ff]
      [.engineering-intro_&]:[grid-area:1_/_2] [.gallery-controls_&]:absolute
      [.gallery-controls_&]:left-[calc(100%_+_14px)] [.gallery-controls_&]:text-ice
      [.gallery-controls_&]:border-[#ffffff52] [.gallery-controls_&:hover]:bg-[#ffffff21]
      max-[761px]:[.gallery-controls_&]:static
    " type="button" aria-label={action} title={action}
      onClick={() => setPaused(value => !value)}>
      <svg viewBox="0 0 20 20" width="19" height="19" fill="currentColor" aria-hidden="true">
        <path d={paused ? "M5 3L17 10L5 17Z" : "M5 3H8V17H5ZM12 3H15V17H12Z"} />
      </svg>
    </button>
  );
}
