"use client";

import { useEffect, useRef, useState } from "react";
import PumpHousingDrawing from "./PumpHousingDrawing";

const stages = [
  {
    id: "rd-tooling",
    title: "Tool design and die making",
    description: "We account for wax and metal shrinkage in CAD, then machine the aluminium die that shapes the wax pattern.",
  },
  {
    id: "rd-simulation",
    title: "Casting simulation",
    description: "Before the first pour, we simulate how metal fills the mould and cools. This reveals where the housing may shrink unevenly.",
  },
  {
    id: "rd-fixtures",
    title: "Fixtures and fit checks",
    description: "Fixtures hold the casting steady during machining. We check the flange diameter and bolt positions against the drawing before assembly.",
  },
];

function stagePosition(section) {
  const { top, height } = section.getBoundingClientRect();
  const travel = height - section.firstElementChild.offsetHeight;
  return { top, travel };
}

export default function ResearchAndDevelopment() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function updateStage() {
      frame = 0;
      if (!section.hasAttribute("data-pinned")) return;
      const { top, travel } = stagePosition(section);
      if (travel <= 0) return;
      const progress = Math.min(1, Math.max(0, -top / travel));
      setActive(Math.min(stages.length - 1, Math.floor(progress * stages.length)));
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateStage);
    }

    const descriptions = Array.from(content.querySelectorAll("[role=region] p"));
    function measure() {
      // Reserve the tallest description so the drawing stays still as the active row changes.
      const tallest = Math.max(...descriptions.map(el => el.offsetHeight));
      content.style.setProperty("--copy-height", tallest + "px");
      const fits = content.offsetHeight <= window.innerHeight;
      section.toggleAttribute("data-pinned", fits && !motion.matches);
      scheduleUpdate();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(content);
    descriptions.forEach(el => observer.observe(el));
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", measure);
    motion.addEventListener("change", measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", measure);
      motion.removeEventListener("change", measure);
      cancelAnimationFrame(frame);
    };
  }, []);

  function selectStage(index) {
    const section = sectionRef.current;
    if (!section.hasAttribute("data-pinned")) {
      setActive(index);
      return;
    }
    const { top, travel } = stagePosition(section);
    window.scrollTo({
      top: window.scrollY + top + travel * ((index + 0.5) / stages.length),
      behavior: "smooth",
    });
  }

  return (
    <section ref={sectionRef} id="in-house-capabilities" aria-labelledby="rd-title"
      className="about-chapter about-rd group/story relative bg-[#062d59] text-white scroll-mt-[calc(-1*var(--nav-offset))]">
      <div data-reveal-section="" className="sticky top-0 flex items-center overflow-clip group-data-[pinned]/story:min-h-svh">
        <div ref={contentRef} data-reveal="fade" className="
          mx-auto grid w-[min(calc(100%_-_2_*_var(--about-gutter)),1370px)] items-center
          grid-cols-[minmax(0,44fr)_minmax(0,56fr)] gap-x-[4%] gap-y-[clamp(26px,5svh,64px)]
          pt-[clamp(98px,13svh,155px)] pb-[clamp(44px,7svh,100px)]
          max-[801px]:grid-cols-1 max-[801px]:gap-y-4 max-[801px]:pt-22 max-[801px]:pb-6 [@media(max-height:780px)_and_(max-width:800px)]:gap-y-2.5 [@media(max-height:780px)_and_(max-width:800px)]:pb-3
        ">
          <header className="col-span-full">
            <h2 id="rd-title" className="text-[clamp(2.4rem,min(5.15vw,8svh),5.15rem)] font-[760] leading-[1.05] tracking-[-.055em] max-[801px]:text-[clamp(2rem,7.6vw,3rem)]">
              In-house R&amp;D <span className="text-[#a9d9ff] max-[540px]:block">and tool room</span>
            </h2>
            <p className="mt-4 max-w-[64ch] text-[clamp(1rem,1.3vw,1.22rem)] leading-[1.55] text-[#d3e5f8] max-[801px]:mt-2 max-[801px]:text-[.94rem]">
              Our engineers and toolmakers take each pump housing from drawing to final fit.
            </p>
          </header>

          <div className="max-[801px]:row-start-3">
            <ol className="rd-topics m-0 list-none p-0">
              {stages.map(({ id, title, description }, index) => {
                const current = active === index;
                return (
                  <li key={id} id={id} data-active={current} className="
                    group/step relative [--step-size:clamp(1.36rem,2.28vw,2.22rem)] [border-left:1px_solid_#c1dfff42] pl-[clamp(18px,2vw,32px)] py-[clamp(13px,2svh,26px)]
                    before:absolute before:-left-px before:inset-y-0 before:w-[3px] before:bg-[#86d7ff] before:content-['']
                    before:origin-top before:scale-y-0 data-[active=true]:before:scale-y-100
                    motion-safe:before:transition-transform motion-safe:before:duration-500 max-[801px]:py-2.5
                  ">
                    <h3 className="m-0">
                      <button type="button" onClick={() => selectStage(index)}
                        id={id + "-title"} aria-expanded={current} aria-controls={id + "-copy"}
                        className="flex w-full cursor-pointer items-baseline gap-[.65em] bg-transparent p-0 text-left
                          [border:0] text-[length:var(--step-size)] font-[650] leading-[1.18] tracking-[-.036em]
                          text-[#92abc9] hover:text-white aria-expanded:text-white motion-safe:transition-colors
                          motion-safe:duration-500 max-[801px]:text-[clamp(1.14rem,4.6vw,1.48rem)]">
                        <span className="shrink-0 font-mono text-[.52em] font-normal tracking-[.04em] group-data-[active=true]/step:text-[#8bdbff]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {title}
                      </button>
                    </h3>
                    <div id={id + "-copy"} role="region" aria-labelledby={id + "-title"} aria-hidden={!current}
                      className="grid grid-rows-[0fr] opacity-0 group-data-[active=true]/step:grid-rows-[1fr] group-data-[active=true]/step:opacity-100
                        motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-500 motion-safe:ease-in-out">
                      <div className="min-h-0 overflow-hidden">
                        <div className="h-[var(--copy-height)]">
                          <p className="pt-3 min-[801px]:pl-[calc(1.32*var(--step-size))] max-w-[51ch] text-[clamp(1rem,1.25vw,1.16rem)] leading-[1.6] text-[#dceafb] max-[801px]:pt-2 max-[801px]:text-[.93rem]">
                            {description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
            <a className="group/link mt-[clamp(16px,3.5svh,40px)] inline-flex min-h-11 items-center gap-3 font-[680] text-[#c0e6ff]
              no-underline hover:text-white max-[801px]:mt-3 max-[801px]:text-[.93rem]"
              href="/previews/investment-castings.html#casting-process">
              Explore the casting process
              <svg className="w-6 motion-safe:transition-transform motion-safe:group-hover/link:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M2 12h19m-7-7 7 7-7 7" />
              </svg>
            </a>
          </div>
          <PumpHousingDrawing stage={active} />
        </div>
      </div>
      <div aria-hidden="true" className="hidden h-[165svh] group-data-[pinned]/story:block" />
    </section>
  );
}
