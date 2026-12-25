"use client";

import { useEffect, useRef } from "react";

export const backgroundRevealThreshold = 0.2;
export const revealThreshold = 0.3;

export default function useSectionEffect(setup) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const root = sectionRef.current;
    const controller = new AbortController();
    const cleanups = [];
    const timers = new Set();
    const frames = new Set();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function on(target, event, handler, options) {
      const listenerOptions = typeof options === "boolean" ? { capture: options } : options;
      target.addEventListener(event, handler, { ...listenerOptions, signal: controller.signal });
    }

    function createObserver(handler, options) {
      const observer = new IntersectionObserver(handler, options);
      cleanups.push(() => observer.disconnect());
      return observer;
    }

    function delay(callback, duration) {
      const id = window.setTimeout(() => {
        timers.delete(id);
        callback();
      }, duration);
      timers.add(id);
      return id;
    }

    function cancelDelay(id) {
      timers.delete(id);
      window.clearTimeout(id);
    }

    function frame(callback) {
      const id = window.requestAnimationFrame((time) => {
        frames.delete(id);
        callback(time);
      });
      frames.add(id);
      return id;
    }

    function cancelFrame(id) {
      frames.delete(id);
      window.cancelAnimationFrame(id);
    }

    // Initialize after hydration so transitions start from the rendered layout.
    frame(() => setup({
      root, on, createObserver, delay, cancelDelay, frame, cancelFrame,
      reducedMotion, onCleanup: (cleanup) => cleanups.push(cleanup),
    }));

    return () => {
      controller.abort();
      cleanups.forEach((cleanup) => cleanup());
      timers.forEach((id) => window.clearTimeout(id));
      frames.forEach((id) => window.cancelAnimationFrame(id));
    };
  }, [setup]);

  return sectionRef;
}
