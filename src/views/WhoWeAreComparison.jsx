"use client";

import Link from "next/link";
import { useState } from "react";
import CompanyIntro from "@/components/home/CompanyIntro";

const comparePanelClasses = `
  flex min-w-0 flex-col [container-type:inline-size] [border:1px_solid_#d4e0ef] rounded-[13px] bg-white
  [&>h2]:py-[13px] [&>h2]:px-4 [&>h2]:[border-bottom:1px_solid_#d4e0ef] [&>h2]:text-[#355982]
  [&>h2]:text-[length:.94rem] [&>h2]:font-[745] [&>.about]:grid [&>.about]:flex-1 [&>.about]:m-0
  [&>.about]:rounded-[0_0_12px_12px] @max-[761px]:[&>.about_h2]:text-[length:clamp(1.47rem,4.45cqw,1.9rem)]
  @max-[761px]:[&>.about>.about-layout]:w-full @max-[761px]:[&>.about>.about-layout_h3]:text-[length:1rem]
  @max-[761px]:[&>.about>.about-layout_p]:text-[length:.98rem]
`;

const modes = [
  { id: "both", label: "Side by side" },
  { id: "current", label: "Current only" },
  { id: "video", label: "Video concept only" },
];

export default function WhoWeAreComparison() {
  const [mode, setMode] = useState("both");

  return (
    <main id="main-content" className="
      compare-comparison mx-auto w-[min(100%,1800px)]
      [padding:clamp(110px,10vw,154px)_clamp(16px,3vw,52px)_clamp(40px,6vw,90px)] text-ink
    ">
      <header className="
        compare-intro grid [justify-items:start] gap-[15px] mb-[clamp(23px,3vw,42px)]
        [&_h1]:text-[length:clamp(2.05rem,4.25vw,4.3rem)] [&_h1]:leading-none [&_h1]:tracking-[-.05em]
        [&_h1]:font-[785]
      ">
        <Link href="/#who-we-are" className="compare-back text-[#345c93] text-[length:.93rem] underline-offset-[3px]">← Back to the homepage</Link>
        <h1>Compare Who We Are</h1>
        <div className="
          compare-modes flex flex-wrap gap-[7px] [&_button]:min-h-[44px] [&_button]:py-[7px] [&_button]:px-3.5
          [&_button]:[border:1px_solid_#b7cbe8] [&_button]:rounded-[7px] [&_button]:bg-white
          [&_button]:text-[#254875] [&_button]:cursor-pointer [&_button]:font-[685]
          [&_button[aria-pressed=true]]:border-[#315585] [&_button[aria-pressed=true]]:bg-[#315585]
          [&_button[aria-pressed=true]]:text-white
        " role="group" aria-label="Comparison layout">
          {modes.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)}>
              {label}
            </button>
          ))}
        </div>
      </header>
      <div className="
        compare-panels grid gap-[clamp(15px,2vw,30px)] [&[data-mode=both]]:grid-cols-2
        max-[801px]:[&[data-mode=both]]:grid-cols-[minmax(0,1fr)]
      " data-mode={mode}>
        {mode !== "video" && (
          <article className={`compare-panel ${comparePanelClasses}`} aria-labelledby="current-label">
            <h2 id="current-label">A · Current</h2>
            <CompanyIntro sectionId="compare-current" />
          </article>
        )}
        {mode !== "current" && (
          <article className={`compare-panel ${comparePanelClasses}`} aria-labelledby="video-label">
            <h2 id="video-label">B · Blurred background and video</h2>
            <CompanyIntro sectionId="compare-video" videoConcept />
          </article>
        )}
      </div>
    </main>
  );
}
