"use client";

import useSectionEffect from "./useSectionEffect";

function setupReveals({ root, createObserver, reducedMotion, onCleanup }) {
  if (!("IntersectionObserver" in window) || reducedMotion.matches) return;

  document.documentElement.classList.add("motion-ready");
  const elements = [...root.querySelectorAll("[data-reveal]")];
  const observer = createObserver((entries) => {
    for (const entry of entries) {
      entry.target.classList.toggle("awaiting-reveal", !entry.isIntersecting);
    }
  }, { rootMargin: "0px 0px -7% 0px", threshold: .07 });

  for (const element of elements) {
    element.classList.add("awaiting-reveal");
    observer.observe(element);
  }

  onCleanup(() => {
    document.documentElement.classList.remove("motion-ready");
    elements.forEach((element) => element.classList.remove("awaiting-reveal"));
  });
}

export default function HomeContent({ children }) {
  const sectionRef = useSectionEffect(setupReveals);
  return <main id="main-content" className="block" ref={sectionRef}>{children}</main>;
}
