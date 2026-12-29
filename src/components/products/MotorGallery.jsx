"use client";

import Image from "next/image";
import { useState } from "react";

const views = ["Full motor", "Drive shaft", "Base"];

function MotorImage({ size, view, thumbnail = false }) {
  const scale = [
    "inset-0 m-auto h-[88%] w-full object-contain",
    "top-[5%] left-1/2 h-auto w-[115%] -translate-x-1/2",
    "bottom-[10%] left-1/2 h-auto w-[115%] -translate-x-1/2",
  ][view];
  return (
    <Image width={750} height={2400} src={`/assets/motors/${size}in.webp`}
      alt={thumbnail ? "" : `${size}″ Bronex motor illustration — ${views[view]}`}
      unoptimized className={`absolute max-w-none ${scale}`} />
  );
}

export default function MotorGallery({ size }) {
  const [view, setView] = useState(0);
  return (
    <figure className="relative lg:sticky lg:top-[calc(var(--nav-offset)+12px)]">
      <div className="relative flex h-[clamp(310px,44svh,480px)] items-center justify-center overflow-hidden rounded-[16px] bg-[#f3f5f7] [container-type:size] lg:h-[clamp(420px,64svh,800px)]">
        <div key={view} className="relative h-full w-[min(100cqw,100cqh)] motion-safe:animate-[home-fade_.5s_ease]">
          {view === 0 && <span className="absolute bottom-[5%] left-[38%] h-[2%] w-[24%] rounded-[50%] bg-[#142842]/25 blur-[6px]" />}
          <MotorImage size={size} view={view} />
        </div>
      </div>
      <figcaption className="mt-3 flex items-center justify-between gap-3">
        <div role="group" aria-label="Motor views" className="flex gap-2">
          {views.map((label, index) => (
            <button key={label} type="button" title={label} aria-label={label} aria-pressed={index === view} onClick={() => setView(index)}
              className="relative size-14 cursor-pointer overflow-hidden rounded-lg [border:1px_solid_transparent] bg-[#f3f5f7] p-0 hover:border-[#92afce] aria-pressed:border-bronex-blue sm:size-17">
              <MotorImage size={size} view={index} thumbnail />
            </button>
          ))}
        </div>
        <span className="text-right text-[12px] text-[#53657d]">Illustrative view</span>
      </figcaption>
    </figure>
  );
}
