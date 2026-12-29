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
    <section className="
      sector-wrap sector-space sector-engineering w-[min(calc(100%_-_2_*_var(--sector-gutter)),1370px)] mx-auto
      py-[var(--sector-gap)] pt-0
    " aria-labelledby="why-title">
      <div className="
        engineering-intro grid grid-cols-[1fr_auto] gap-x-4.5 items-center [&_p]:[grid-row:2] [&_p]:max-w-[54ch]
        [&_p]:mt-[1em]
      " data-reveal="stagger">
        <h2 id="why-title" className="
          sector-heading text-[length:clamp(2.4rem,4.65vw,4.6rem)] font-[780] tracking-[-.057em] leading-[1.065]
          text-bronex-blue text-balance [.sectors_&]:px-4.5 [.sectors_&]:text-[color:white]
          [.sectors_&]:tracking-[-.045em] [.sectors_&]:text-[length:clamp(2.15rem,3.55vw,4.55rem)]
          [.sectors_&]:font-[610]
        ">Why Bronex?</h2>
        <p className="
          sector-text text-[#3e536a] text-[length:clamp(1rem,1.25vw,1.2rem)] leading-[1.65]
          [.challenge-intro_&]:mt-[clamp(24px,2.6vw,42px)] [.challenge-intro_&]:max-w-[54ch]
          [.challenge-intro_&]:text-pretty [.challenge-copy_&]:max-w-[44ch] [.challenge-copy_&]:text-pretty
        ">From casting the first component to testing the assembled pump, we keep the work in-house.</p>
        <RotationControl label="feature rotation" paused={paused} setPaused={setPaused} />
      </div>
      <div ref={viewport} className="
        sector-panels [--rail:clamp(68px,7vw,104px)] [--panel-pad:clamp(26px,3vw,48px)] flex gap-2.5
        mt-[clamp(26px,3vw,46px)] relative text-[color:white] max-[761px]:[--panel-pad:20px] max-[761px]:flex-col
        max-[761px]:gap-[7px]
      " data-reveal="fade"
        data-playing={playing} style={{ "--feature-duration": duration + "ms" }}>
        {features.map(({ title, text, image, alt }, index) => {
          const open = active === index;
          return (
            <article className="
              sector-panel [.sector-panels[data-playing=true]_&[data-open=true]::after]:content-['']
              [.sector-panels[data-playing=true]_&[data-open=true]::after]:absolute
              [.sector-panels[data-playing=true]_&[data-open=true]::after]:[inset:auto_0_0]
              [.sector-panels[data-playing=true]_&[data-open=true]::after]:h-1
              [.sector-panels[data-playing=true]_&[data-open=true]::after]:bg-[#8dd8ff]
              [.sector-panels[data-playing=true]_&[data-open=true]::after]:origin-left
              [.sector-panels[data-playing=true]_&[data-open=true]::after]:animate-[feature-progress_var(--feature-duration)_linear_both]
              first:[background:linear-gradient(#a7e0ff12_1px,transparent_1px)_center_/_40px_40px,linear-gradient(90deg,#a7e0ff12_1px,transparent_1px)_center_/_40px_40px,radial-gradient(ellipse_at_50%_35%,#1469ae,#072b55_85%)]
              relative isolate flex flex-col justify-end [flex:0_0_var(--rail)] min-w-0 min-h-[clamp(522px,42vw,650px)]
              rounded-[var(--radius)] overflow-hidden bg-[#073966] [&[data-open=true]]:grow
              [&:first-child[data-open=true]::before]:[background:linear-gradient(0deg,#03172bf7,#062039b5_30%,transparent_62%)]
              before:content-[''] before:absolute before:z-[-1] before:inset-0
              before:[background:linear-gradient(0deg,#03172bf7,#062039b5_40%,#021f3a05_85%)]
              [&[data-open=false]::before]:[background:#031e39a6] [&:has(:focus-visible)]:[outline:3px_solid_#50b6ef]
              [&:has(:focus-visible)]:outline-offset-[3px] [&_h3]:text-[length:clamp(1.95rem,3.3vw,3.3rem)]
              [&_h3]:leading-[1.08] [&_h3]:tracking-[-.04em] [&_button]:block [&_button]:w-full
              [&_button]:[padding:0_var(--panel-pad)] [&_button]:text-left [&_button]:[background:none]
              [&_button]:[border:none] [&_button]:tracking-[inherit] [&_button]:font-[730]
              [&[data-open=false]_button]:absolute [&[data-open=false]_button]:inset-0 [&[data-open=false]_button]:flex
              [&[data-open=false]_button]:flex-col [&[data-open=false]_button]:justify-end
              [&[data-open=false]_button]:items-center [&[data-open=false]_button]:py-6 [&[data-open=false]_button]:px-0
              [&[data-open=false]_button]:cursor-pointer [&[data-open=false]_button]:gap-7
              [&[data-open=false]_button]:text-[length:clamp(1.05rem,1.4vw,1.36rem)]
              [&[data-open=false]_button]:tracking-[-.02em]
              motion-safe:[&[data-open=true]_:is(.sector-name,.sector-caption)]:animate-[sector-in_.55s_.28s_var(--sector-ease)_backwards]
              [@media(min-width:761px)_and_(prefers-reduced-motion:no-preference)]:[transition:flex-grow_.95s_var(--sector-ease)]
              [@media(min-width:761px)_and_(prefers-reduced-motion:no-preference)]:[&[data-open=true]_:is(h3,.sector-caption)]:w-[calc(min(100vw_-_2_*_var(--sector-gutter),1370px)_-_3_*_var(--rail)_-_30px)]
              max-[761px]:[flex:none] max-[761px]:min-h-[66px] max-[761px]:[&[data-open=true]]:min-h-[max(415px,25rem)]
              max-[761px]:[&[data-open=true]]:pt-25 max-[761px]:[&[data-open=false]_button]:relative
              max-[761px]:[&[data-open=false]_button]:flex-row max-[761px]:[&[data-open=false]_button]:justify-start
              max-[761px]:[&[data-open=false]_button]:py-3.5 max-[761px]:[&[data-open=false]_button]:px-4
              max-[761px]:[&[data-open=false]_button]:gap-3 max-[761px]:[&[data-open=false]_button]:min-h-[66px]
              max-[761px]:[&[data-open=false]_button]:text-[length:1rem]
              max-[761px]:[&[data-open=false]_button]:leading-[1.25]
              max-[761px]:[&[data-open=true]::before]:[background:linear-gradient(0deg,#03172bf7,#062039bf_58%,#021f3a26)]
              max-[761px]:motion-safe:[transition:min-height_.85s_var(--sector-ease)]
            " data-open={open} key={image}>
              <Image className="
                sector-photo [.sector-panel:first-child_&]:object-contain
                [.sector-panel:first-child_&]:[transform:translateY(-14%)_rotate(-5deg)]
                [.sector-panel:first-child_&]:[filter:drop-shadow(0_16px_12px_#02152b77)]
                [.sector-panel:first-child[data-open=false]_&]:object-cover object-cover z-[-2]
                [&[src*=about-tool-room]]:[object-position:86%_center]
                max-[761px]:[.sector-panel:first-child_&]:[transform:translateY(-23%)_rotate(-5deg)]
              " src={"/assets/" + image + ".webp"} alt={alt}
                fill sizes="(max-width: 760px) 92vw, (max-width: 1500px) 70vw, 1040px" />
              <h3>
                <button type="button" aria-expanded={open} aria-disabled={open} aria-controls={"feature-" + index}
                  onClick={() => { if (!open) setActive(index); }}>
                  <span className="
                    sector-index absolute left-[var(--panel-pad)] top-7 text-[length:1.1rem] font-[680] tracking-[.02em]
                    [text-shadow:0_1px_6px_#001e3c] [.sector-panel[data-open=false]_&]:left-auto
                    max-[761px]:[.sector-panel[data-open=false]_&]:static
                    max-[761px]:[.sector-panel[data-open=false]_&]:text-[length:.8rem]
                    max-[761px]:[.sector-panel[data-open=false]_&]:text-[#c8e4ff]
                  " aria-hidden="true">0{index + 1}</span>
                  <span className="
                    sector-name [.sector-panel[data-open=true]_&]:block
                    [.sector-panel[data-open=false]_&]:[writing-mode:vertical-rl]
                    [.sector-panel[data-open=false]_&]:[transform:rotate(180deg)]
                    max-[761px]:[.sector-panel[data-open=false]_&]:[writing-mode:horizontal-tb]
                    max-[761px]:[.sector-panel[data-open=false]_&]:transform-none
                  ">{title}</span>
                  <span className="
                    sector-plus hidden [.sector-panel[data-open=false]_&]:grid
                    [.sector-panel[data-open=false]_&]:place-items-center [.sector-panel[data-open=false]_&]:w-10
                    [.sector-panel[data-open=false]_&]:h-10 [.sector-panel[data-open=false]_&]:rounded-[50%]
                    [.sector-panel[data-open=false]_&]:[border:1px_solid_#ffffffa1]
                    [.sector-panel[data-open=false]_&]:text-[length:1.6rem] [.sector-panel[data-open=false]_&]:font-normal
                    [.sector-panel[data-open=false]_button:hover_&]:[background:white]
                    [.sector-panel[data-open=false]_button:hover_&]:text-bronex-blue
                    motion-safe:[transition:background_.28s,color_.28s,box-shadow_.28s]
                    max-[761px]:[.sector-panel[data-open=false]_&]:ml-auto
                    max-[761px]:[.sector-panel[data-open=false]_&]:w-7.5 max-[761px]:[.sector-panel[data-open=false]_&]:h-7.5
                    max-[761px]:[.sector-panel[data-open=false]_&]:shrink-0
                    max-[761px]:[.sector-panel[data-open=false]_&]:text-[length:1.25rem]
                  " aria-hidden="true">+</span>
                </button>
              </h3>
              <div id={"feature-" + index} className="
                sector-caption [padding:.85em_var(--panel-pad)_var(--panel-pad)] text-[length:clamp(1rem,1.26vw,1.22rem)]
                leading-[1.55] [&_p]:max-w-[54ch]
                max-[761px]:motion-safe:[.sector-panel[data-open=true]_&]:[animation-delay:.16s]
              " hidden={!open}>
                <p>{text}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
