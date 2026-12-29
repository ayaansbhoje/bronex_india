"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motors, motorName } from "./motors";

function MotorCard({ motor }) {
  return (
    <Link href={`/products/${motor.size}-inch`} className="group block min-w-0 text-ink no-underline">
      <div className="relative flex h-[clamp(225px,32vw,528px)] items-center justify-center overflow-hidden rounded-[14px] bg-[#f3f5f7] transition-colors duration-500 group-hover:bg-[#eaf0f6] sm:h-[clamp(284px,min(28vw,41svh),500px)]">
        <span className="absolute top-[6%] right-[7%] flex items-center gap-2 text-bronex-blue transition-transform duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" aria-hidden="true">
          <span className="hidden h-px w-5 bg-current sm:block" />
          <svg viewBox="0 0 20 20" className="size-4 sm:size-5" stroke="currentColor" strokeWidth="1.6" fill="none"><path d="M4 16 16 4M4 4h12v12" /></svg>
        </span>
        <span className="absolute bottom-[8%] h-[2.2%] w-[27%] rounded-[50%] bg-[#142842]/25 blur-[5px]" />
        <Image src={`/assets/motors/${motor.size}in.webp`} width={750} height={2400} alt="" sizes="(max-width: 768px) 110px, 160px"
          className="relative h-[82%] w-auto object-contain transition-transform duration-700 ease-out motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-[1.035]" />
      </div>
      <h2 className="mt-4 text-[clamp(15px,1.34vw,24px)] text-balance leading-[1.35] font-semibold tracking-[-.025em] transition-colors group-hover:text-bronex-blue">{motorName(motor.size)}</h2>
      <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[clamp(12px,1.02vw,17px)] text-[#53657d]">
        <span>{motor.power}</span><span className="max-[380px]:hidden" aria-hidden="true">·</span><span>50 / 60 Hz</span>
      </p>
    </Link>
  );
}

export default function MotorCollection() {
  const [size, setSize] = useState(null);
  const [order, setOrder] = useState("asc");
  const visible = motors.filter(motor => !size || motor.size === size);
  if (order === "desc") visible.reverse();

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 [border-block:1px_solid_#dce3ec] py-[clamp(16px,1.45vw,28px)]">
        <div role="group" aria-label="Filter by motor size" className="flex flex-wrap gap-1.5 sm:gap-2.5">
          {[null, ...motors.map(motor => motor.size)].map(value => (
            <button key={value ?? "all"} type="button" onClick={() => setSize(value)} aria-pressed={value === size}
              className="min-h-10 min-w-11 cursor-pointer rounded-full [border:1px_solid_#bdc9d7] bg-white px-3 text-[14px] font-medium text-ink transition-colors hover:border-bronex-blue aria-pressed:border-bronex-blue aria-pressed:bg-bronex-blue aria-pressed:text-white sm:min-h-11 sm:min-w-17 sm:px-6 sm:text-[15px]">
              {value ? `${value}″` : "All sizes"}
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between gap-6 text-[14px] max-sm:w-full">
          <span aria-live="polite" className="text-[#53657d]">{visible.length} {size ? "motor" : "motors"}</span>
          <label className="relative flex items-center gap-2 has-disabled:opacity-50">
            <svg className="pointer-events-none absolute left-0 size-5" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.4" fill="none" aria-hidden="true"><path d="M1 5h18M1 10h12M1 15h6" /></svg>
            <select aria-label="Sort by motor size" value={order} onChange={event => setOrder(event.target.value)} disabled={Boolean(size)}
              className="min-h-9 cursor-pointer appearance-none [border:0] bg-transparent pr-5 pl-7 [font:inherit] text-ink disabled:cursor-default">
              <option value="asc">Smallest first</option>
              <option value="desc">Largest first</option>
            </select>
            <svg className="pointer-events-none absolute right-0 size-4" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.4" fill="none" aria-hidden="true"><path d="m3 6 5 5 5-5" /></svg>
          </label>
        </div>
      </div>
      <div className="mt-[clamp(24px,2.5vw,52px)] grid grid-cols-2 gap-x-[clamp(12px,1.5vw,28px)] gap-y-9 md:grid-cols-4" data-reveal="stagger">
        {visible.map(motor => <MotorCard key={motor.size} motor={motor} />)}
      </div>
    </>
  );
}
