"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { RotationControl, usePlayback } from "./AutoAdvance";

const features = [
  {
    title: "Stainless steel construction",
    text: "The intake screen keeps larger debris out of the pump. Our stainless steel borewell range pairs the screen with a corrosion-resistant outer casing.",
    image: "pump-exploded",
    alt: "Exploded view of a multistage borewell pump",
  },
  {
    title: "In-house R&D and tool room",
    text: "Our engineers and toolmakers work from the same drawings. They develop tooling and check how the impeller and housing fit together.",
    image: "about-tool-room",
    alt: "Machining a pump housing in the tool room",
  },
  {
    title: "Assembly and testing",
    text: "Each stage adds pressure as water moves up the pump. We check the assembled pump’s flow and head against the required operating point.",
    image: "process-testing",
    alt: "A pump running on the test bench",
  },
  {
    title: "Our own foundry",
    text: "We cast pump components in-house. Our machinists finish the mating surfaces and check critical dimensions before the parts reach assembly.",
    image: "history-foundry",
    alt: "A worker at the foundry furnace",
  },
];

export default function WhyBronex() {
  const { viewport, playing, paused, setPaused } = usePlayback();
  const [active, setActive] = useState(0);
  const duration = 4000;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setActive((active + 1) % features.length), duration);
    return () => window.clearTimeout(timer);
  }, [active, playing]);

  return (
    <section className="sector-wrap sector-space sector-engineering" aria-labelledby="why-title">
      <div className="engineering-intro" data-reveal="stagger">
        <h2 id="why-title" className="sector-heading">Why Bronex?</h2>
        <p className="sector-text">From casting the first component to testing the assembled pump, we keep the work in-house.</p>
        <RotationControl label="feature rotation" paused={paused} setPaused={setPaused} />
      </div>
      <div ref={viewport} className="sector-panels" data-reveal="fade"
        data-playing={playing} style={{ "--feature-duration": duration + "ms" }}>
        {features.map(({ title, text, image, alt }, index) => {
          const open = active === index;
          return (
            <article className="sector-panel" data-open={open} key={image}>
              <Image className="sector-photo" src={"/assets/" + image + ".webp"} alt={alt}
                fill sizes="(max-width: 760px) 92vw, (max-width: 1500px) 70vw, 1040px" />
              <h3>
                <button type="button" aria-expanded={open} aria-disabled={open} aria-controls={"feature-" + index}
                  onClick={() => { if (!open) setActive(index); }}>
                  <span className="sector-index" aria-hidden="true">0{index + 1}</span>
                  <span className="sector-name">{title}</span>
                  <span className="sector-plus" aria-hidden="true">+</span>
                </button>
              </h3>
              <div id={"feature-" + index} className="sector-caption" hidden={!open}>
                <p>{text}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
