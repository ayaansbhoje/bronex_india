"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { motors, specifications } from "./motors";

const choice = "inline-flex min-h-10 min-w-12 items-center justify-center rounded-full [border:1px_solid_#bdc9d7] px-3 text-[14px] font-medium no-underline transition-colors hover:border-bronex-blue aria-[current=page]:border-bronex-blue aria-[current=page]:bg-bronex-blue aria-[current=page]:text-white sm:min-w-14";

function Specifications({ motor, hz }) {
  return (
    <dl className="m-0 py-3 text-[clamp(14px,1.03vw,17px)]">
      {Object.entries(specifications(motor, hz)).map(([name, value]) => (
        <div key={name} className="grid grid-cols-2 gap-4 [border-bottom:1px_solid_#e9edf2] py-2.5">
          <dt className="text-body-blue">{name}</dt>
          <dd className="m-0 text-right font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Documents({ size, hz }) {
  const file = `/assets/motors/bronex-${size}in-${hz}hz.pdf`;
  return (
    <div className="py-7">
      <h2 className="text-[19px] font-semibold">{size}″ motor · {hz} Hz technical sheet</h2>
      <p className="mt-2 leading-relaxed text-body-blue">Dimensions, drawings and electrical performance by model.</p>
      <div className="mt-5 flex gap-6 text-[15px] font-semibold text-bronex-blue">
        <a href={file} target="_blank" rel="noopener">View PDF ↗</a>
        <a href={file} download>Download PDF ↓</a>
      </div>
    </div>
  );
}

export default function MotorDetails({ motor }) {
  const params = useSearchParams();
  const hz = params.get("hz") === "60" ? 60 : 50;
  const [documents, setDocuments] = useState(false);
  return (
    <>
      <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
        <nav aria-label="Motor size" className="flex gap-1.5">
          {motors.map(({ size }) => (
            <Link key={size} className={choice} href={`/products/${size}-inch?hz=${hz}`} aria-current={size === motor.size ? "page" : undefined}>{size}″</Link>
          ))}
        </nav>
        <nav aria-label="Frequency" className="flex gap-1.5">
          {[50, 60].map(value => (
            <Link key={value} href={`/products/${motor.size}-inch?hz=${value}`} scroll={false} replace className={choice}
              aria-current={value === hz ? "page" : undefined}>{value} Hz</Link>
          ))}
        </nav>
      </div>
      <div className="mt-5 flex gap-[clamp(16px,2vw,36px)] [border-bottom:1px_solid_#dce3ec]">
        {["Technical specs", "Product documents"].map((label, index) => (
          <button key={label} type="button" aria-pressed={documents === Boolean(index)} onClick={() => setDocuments(Boolean(index))}
            className="cursor-pointer [border:0] [border-bottom:2px_solid_transparent] bg-transparent px-0 py-3 text-[clamp(13px,1.15vw,18px)] font-semibold text-[#53657d] hover:text-bronex-blue aria-pressed:border-bronex-blue aria-pressed:text-bronex-blue">{label}</button>
        ))}
      </div>
      <div aria-live="polite">
        {documents ? <Documents size={motor.size} hz={hz} /> : <Specifications motor={motor} hz={hz} />}
      </div>
      <Link href={`/contact?range=motors&hz=${hz}&size=${motor.size}#enquiry-title`}
        className="mt-5 inline-flex items-center justify-center gap-6 rounded-full bg-bronex-blue px-7 py-3.5 text-[15px] font-semibold text-white no-underline transition-colors hover:bg-ink">
        Enquire about this motor <span aria-hidden="true">→</span>
      </Link>
    </>
  );
}
