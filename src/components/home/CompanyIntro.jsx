"use client";

import Image from "next/image";
import useSectionEffect, { backgroundRevealThreshold } from "@/components/shared/useSectionEffect";
import startBackgroundVideo from "@/components/shared/startBackgroundVideo";
import CompanyVideo from "./CompanyVideo";

function openCompanyDialog({ root, on }) {
  const trigger = root.querySelector("[data-panel]");
  const dialog = root.querySelector("dialog");

  on(trigger, "click", () => dialog.showModal());
  on(dialog, "close", () => trigger.focus({ preventScroll: true }));
  on(dialog, "click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}

function setupSection(context) {
  startBackgroundVideo(context, backgroundRevealThreshold);
  openCompanyDialog(context);
}

export default function CompanyIntro({ sectionId = "who-we-are", videoConcept = false }) {
  const sectionRef = useSectionEffect(setupSection);
  const titleId = sectionId === "who-we-are" ? "about-title" : sectionId + "-title";
  const dialogTitleId = sectionId === "who-we-are" ? "dialog-title" : sectionId + "-dialog-title";

  return (
    <section ref={sectionRef} className={`
      about relative isolate [margin:clamp(55px,4.2vw,80px)_0_clamp(38px,4vw,65px)] bg-[#e9f2ff] text-ink
      [&_p]:text-[length:clamp(1.0625rem,1.32vw,1.25rem)] [&_p]:leading-[1.55] max-[691px]:mt-[43px]
      before:absolute before:z-[-1] before:inset-0 before:content-[''] before:pointer-events-none
      before:[background-image:var(--home-blue-gradient)] before:[background-position:50%_50%]
      before:[background-size:150%_136%] before:[background-repeat:no-repeat] before:opacity-19
      motion-safe:before:animate-[about-gradient-drift_11s_ease-in-out_infinite_alternate]
      [&_:where(h2)]:mb-[clamp(11px,1.15vw,17px)] [&_:where(h2)]:text-[length:clamp(2.125rem,3.2vw,3.25rem)]
      [&_:where(h2)]:leading-[1.04] [&_:where(h2)]:tracking-[-.04em] [&_:where(h2)]:font-[760]
      [&_:where(h3)]:mb-[clamp(11px,1vw,15px)] [&_:where(h3)]:text-[length:clamp(1.125rem,1.55vw,1.5rem)]
      [&_:where(h3)]:italic [&_:where(h3)]:font-[680] [&_:where(h3)]:leading-[1.23] [&_:where(h3)]:text-balance
      [&.company-video-concept]:[--band-edge:clamp(24px,4cqw,50px)]
      [&.company-video-concept]:[container-type:inline-size] [&.company-video-concept]:bg-transparent
      [&.company-video-concept::before]:[inset-block:var(--band-edge)] [&.company-video-concept::before]:z-[-3]
      [&.company-video-concept::before]:opacity-100
      [&.company-video-concept::before]:[background:linear-gradient(110deg,#f5f9ff_8%,#ebf2fd_54%,#dae7fa)] ${videoConcept ? "company-video-concept" : ""}
    `} id={sectionId} aria-labelledby={titleId}>
      <div className="
        about-media [--about-video-cover:326cqh] [--about-video-y:-59.26%] absolute z-[-2] inset-0 overflow-hidden
        [container-type:size] pointer-events-none after:absolute after:inset-0 after:content-['']
        after:[background:linear-gradient(90deg,#f7fafff5_0%,#ecf4ffe8_34%,#eaf0fbb8_52%,#d6e2f140_75%,#d6e2f113_100%)]
        max-[691px]:after:[background:linear-gradient(180deg,#f0f5fbd0,#eff3f9bc_40%,#eef2fad9)]
        [.company-video-concept_&]:[inset-block:var(--band-edge)] [.company-video-concept_&]:opacity-36
        [.company-video-concept_&::after]:[background:linear-gradient(90deg,#f4f8fce8,#eff5fde0_30%,#e8f1fd35_67%,#dce8fa22)]
      " data-reveal-background="" aria-hidden="true">
        <Image className="
          about-background-frame about-poster absolute top-[50%] left-[50%] w-[max(100%,var(--about-video-cover))]
          h-auto max-w-none aspect-video [translate:-50%_var(--about-video-y)]
          [.company-video-concept_&]:[filter:blur(18px)]
        " src="/assets/company-poster.webp" alt="" loading="eager" width={1440} height={810} unoptimized />
        {!videoConcept && (
          <video className="
            about-background-frame about-video absolute top-[50%] left-[50%] w-[max(100%,var(--about-video-cover))]
            h-auto max-w-none aspect-video [translate:-50%_var(--about-video-y)] opacity-0
            [.company-video-concept_&]:[filter:blur(18px)] [&.has-frame]:opacity-100 motion-reduce:hidden
            motion-safe:[transition:opacity_.55s_ease]
          " data-background-video="" muted loop playsInline preload="none">
            <source src="/assets/company-video.mp4" type="video/mp4" />
          </video>
        )}
      </div>
      <div className="
        about-layout flex items-center min-h-[clamp(360px,31vw,490px)] mx-auto
        [padding-inline:calc(var(--edge)_+_var(--product-border-width)_+_var(--product-pad))]
        max-[901px]:gap-x-[clamp(25px,5vw,50px)] max-[691px]:min-h-[350px] [.company-video-concept_&]:grid
        [.company-video-concept_&]:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]
        [.company-video-concept_&]:gap-[clamp(20px,4.4cqw,76px)] [.company-video-concept_&]:min-h-0
        [.company-video-concept_&]:max-w-[1370px] [.company-video-concept_&]:px-[clamp(20px,4.2cqw,64px)]
        @max-[576px]:[.company-video-concept_&]:grid-cols-[minmax(0,1fr)]
        @max-[576px]:[.company-video-concept_&]:gap-0
      ">
        <div className="
          about-copy py-[clamp(35px,4.6vw,58px)] max-w-[clamp(49rem,61vw,58rem)] [&_p]:text-balance
          max-[691px]:[padding-block:20px_38px] max-[691px]:[&_:is(h2,h3)]:mb-2 max-[691px]:[&_p]:leading-[1.38]
          max-[691px]:[&_p]:text-pretty [.company-video-concept_&]:py-11.5
          @max-[576px]:[.company-video-concept_&]:[padding-block:40px_23px] [&_:is(h2,h3)]:text-bronex-blue
        " data-reveal="stagger">
          <h2 id={titleId}>WHO WE ARE</h2>
          <h3>A PUMP MANUFACTURER WITH A FOUNDRY</h3>
          <p>Bronex manufactures submersible pumps and motors for agricultural irrigation, groundwater extraction, and water supply. Our investment casting foundry produces valve components, fittings, and other engineering parts. The two operations serve different needs, from moving water out of a borewell to supplying a component that has to fit into a larger assembly.</p>
          <button className="
            button button-outline inline-flex items-center justify-center gap-[.7em] [border:1px_solid_#f5fbffdc]
            rounded-[7px] py-[.48em] px-[1.1em] cursor-pointer text-center no-underline font-semibold
            whitespace-nowrap [transition:background-color_.2s_ease,border-color_.2s_ease,color_.2s_ease]
            text-[color:var(--white)] bg-[#edf7ff0c] min-w-[clamp(145px,12.1vw,210px)] min-h-[42px]
            text-[length:clamp(.89rem,1.35vw,1.44rem)] leading-[1.05] [&:hover]:bg-[#ecf7ff28] [&:hover]:border-white
            [.about_&]:mt-[clamp(17px,1.38vw,23px)] [.about_&]:text-ink [.about_&]:border-[#315585]
            [.about_&]:bg-[#ffffff52]
            motion-safe:[.about-copy_&]:[transition:background-color_.3s_ease,border-color_.3s_ease,color_.3s_ease,transform_.4s_var(--home-ease),box-shadow_.4s_ease]
            [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:[.about-copy_&:hover]:[transform:translateY(-3px)]
            [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:[.about-copy_&:hover]:shadow-[0_8px_18px_#0a294723]
            max-[691px]:[.about-copy_&]:mt-[13px] [.about_&:hover]:bg-[#ffffffc9] [.about_&:hover]:border-ink
            [.about_&:focus-visible]:outline-[#315585]
          " type="button" data-panel="about-panel" aria-haspopup="dialog">Know More</button>
        </div>
        {videoConcept && <CompanyVideo />}
      </div>
      <dialog className="
        preview-dialog max-w-[min(90vw,625px)] max-h-[min(82svh,760px)] overflow-auto p-0
        [border:1px_solid_#d9e7ef] rounded-[16px] bg-paper text-ink shadow-[0_30px_100px_#01081375]
        [&::backdrop]:bg-[#04111fbb] [&::backdrop]:[-webkit-backdrop-filter:blur(5px)]
        [&::backdrop]:[backdrop-filter:blur(5px)]
      " aria-labelledby={dialogTitleId}>
        <div className="dialog-inner p-[clamp(23px,4vw,41px)]">
          <div className="
            dialog-top flex justify-between items-start gap-4.5 mb-4 [&_h2]:text-[length:clamp(1.45rem,3vw,2.05rem)]
            [&_h2]:leading-[1.12] [&_h2]:tracking-[-.025em] [&_h2]:text-bronex-blue
          ">
            <h2 id={dialogTitleId}>Manufacturing &amp; Quality</h2>
            <form method="dialog"><button className="
              close-dialog [flex:none] grid place-items-center min-w-[44px] min-h-[44px] [border:1px_solid_#c4d7e4]
              rounded-[7px] bg-transparent text-ink text-[length:1.5rem] cursor-pointer
            " type="submit" aria-label="Close preview">×</button></form>
          </div>
          <div className="
            dialog-content text-[length:1rem] leading-[1.55] [&_p+p]:mt-[.75em] [&_ul]:m-0 [&_ul]:pl-[1.2em]
            [&_li+li]:mt-[.55em]
          ">
            <p><strong>Pump &amp; Motor Manufacturing</strong> covers assembly and performance testing for submersible equipment.</p>
            <p><strong>Investment Casting</strong> takes components such as valve parts and fittings from the casting process to final inspection.</p>
          </div>
        </div>
      </dialog>
    </section>
  );
}
