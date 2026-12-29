"use client";

import useSectionEffect, { backgroundRevealThreshold, revealThreshold } from "./useSectionEffect";

const revealClasses = `
  motion-safe:[--home-ease:cubic-bezier(.22,.65,.28,1)] motion-safe:[--rise-distance:clamp(16px,2vw,30px)]
  motion-safe:[&_[data-hero-media]]:animate-[hero-settle_1.55s_var(--home-ease)_backwards]
  motion-safe:[&_[data-reveal-background]]:[transition:opacity_1.2s_cubic-bezier(.22,.61,.36,1)_.16s]
  motion-safe:[&_[data-reveal-background].awaiting-background:not(:focus-within)]:opacity-0
  motion-safe:[&_[data-reveal-background].awaiting-background:not(:focus-within)]:[transition:opacity_.25s_ease-out]
  motion-safe:[&_[data-reveal].awaiting-reveal:not(:focus-within)]:opacity-0
  motion-safe:[&_[data-reveal=fade].is-entering]:animate-[home-fade_1.15s_ease-out_backwards]
  motion-safe:[&_[data-reveal=hero]:not(.awaiting-reveal)>*]:animate-[home-rise_1.15s_var(--home-ease)_var(--enter-delay,0s)_backwards]
  motion-safe:[&_[data-reveal=stagger].is-entering>*]:animate-[home-rise_1.15s_var(--home-ease)_var(--enter-delay,0s)_backwards]
  motion-safe:[&_[data-reveal=stagger]>:nth-child(2)]:[--enter-delay:.1s]
  motion-safe:[&_[data-reveal=cards]>:nth-child(2)]:[--enter-delay:.1s]
  motion-safe:[&_[data-reveal=stagger]>:nth-child(3)]:[--enter-delay:.2s]
  motion-safe:[&_[data-reveal=cards]>:nth-child(3)]:[--enter-delay:.2s]
  motion-safe:[&_[data-reveal=stagger]>:nth-child(4)]:[--enter-delay:.3s]
  motion-safe:[&_[data-reveal].is-entering:focus-within]:animate-none
  motion-safe:[&_[data-reveal].is-entering_:focus-visible]:animate-none
  motion-safe:[&_[data-reveal=hero]:not(.awaiting-reveal)_:focus-visible]:animate-none
`;

function setupReveals({ root, createObserver, reducedMotion, on, onCleanup }) {
  if (!("IntersectionObserver" in window)) return;

  // Measure the visible panel for pinned scenes, not their extra scroll distance.
  const groups = [...root.querySelectorAll("[data-reveal]")].map(element => {
    const section = element.closest("[data-reveal-section], section");
    // A single block follows its section, including the padding around it.
    // Longer sections also wait for each group to come into view.
    const trigger = section.querySelectorAll("[data-reveal]").length === 1 ? section : element;
    return { element, section, trigger };
  });
  // Measure the panel even when its background extends beyond the viewport.
  const backgrounds = new Map();
  for (const layer of root.querySelectorAll("[data-reveal-background]")) {
    backgrounds.set(layer.closest("[data-reveal-section], section"), layer);
  }
  const ready = new Set();
  const observer = createObserver(entries => {
    for (const entry of entries) {
      const { target, intersectionRatio, isIntersecting, boundingClientRect, rootBounds } = entry;
      const background = backgrounds.get(target);
      background?.classList.toggle("awaiting-background", intersectionRatio < backgroundRevealThreshold);

      // On very short screens a tall section may never reach 30%. Its
      // individual content groups still have their own visibility threshold.
      const tooTall = rootBounds && boundingClientRect.height * revealThreshold > rootBounds.height;
      // Keep revealed content visible until it leaves the screen completely.
      if (!isIntersecting) ready.delete(target);
      else if (intersectionRatio >= revealThreshold || tooTall) ready.add(target);
    }

    for (const { element, section, trigger } of groups) {
      if (ready.has(section) && ready.has(trigger)) {
        element.classList.replace("awaiting-reveal", "is-entering");
      } else {
        element.classList.remove("is-entering");
        element.classList.add("awaiting-reveal");
      }
    }
  }, { threshold: [0, backgroundRevealThreshold, revealThreshold] });

  function reset() {
    observer.disconnect();
    ready.clear();
    for (const layer of backgrounds.values()) layer.classList.remove("awaiting-background");
    for (const { element } of groups) element.classList.remove("awaiting-reveal", "is-entering");
  }

  function syncMotion() {
    reset();
    if (reducedMotion.matches) return;
    for (const [section, layer] of backgrounds) {
      layer.classList.add("awaiting-background");
      observer.observe(section);
    }
    for (const { trigger, section } of groups) {
      observer.observe(section);
      if (trigger !== section) observer.observe(trigger);
    }
  }

  on(reducedMotion, "change", syncMotion);
  onCleanup(reset);
  syncMotion();
}

export default function PageContent({ children, className = "block" }) {
  const sectionRef = useSectionEffect(setupReveals);
  return <main id="main-content" className={`${className} ${revealClasses}`} ref={sectionRef}>{children}</main>;
}
