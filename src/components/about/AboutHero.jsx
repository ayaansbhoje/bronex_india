"use client";

import useSectionEffect, { backgroundRevealThreshold } from "@/components/shared/useSectionEffect";
import startBackgroundVideo from "@/components/shared/startBackgroundVideo";

function setupWorkshop(context) {
  startBackgroundVideo(context, backgroundRevealThreshold);
}

export default function AboutHero() {
  const mediaRef = useSectionEffect(setupWorkshop);

  return (
    <section className="about-hero relative flex flex-col min-h-svh bg-white" aria-labelledby="about-title">
      <div className="
        workshop-heading [--nav-bottom:calc(clamp(14px,2vw,31px)_+_clamp(65px,5.6vw,98px))]
        [--title-space:clamp(28px,4.6svh,60px)]
        [padding:calc(var(--nav-bottom)_+_var(--title-space))_18px_var(--title-space)] text-center
        [&_h1]:[--enter-delay:.12s] [&_h1]:text-[length:clamp(1.65rem,2.45vw,2.65rem)] [&_h1]:font-extrabold
        [&_h1]:leading-[1.15] [&_h1]:tracking-[-.035em] [&_h1]:uppercase [&_p]:[--enter-delay:.24s]
        [&_p]:mt-[clamp(8px,1.35svh,16px)] [&_p]:text-bronex-blue [&_p]:text-[length:clamp(1.1rem,1.78vw,1.95rem)]
        [&_p]:font-[670] [&_p]:leading-[1.3] [&_p]:tracking-[-.025em] [&_p]:text-balance
        max-[821px]:[--nav-bottom:70px] max-[821px]:[--title-space:31px]
        [@media(max-height:540px)]:[--title-space:18px] [@media(max-height:540px)]:[&_h1]:text-[length:1.4rem]
        [@media(max-height:540px)]:[&_p]:mt-1 [@media(max-height:540px)]:[&_p]:text-[length:1rem]
      " data-reveal="hero">
        <h1 id="about-title" tabIndex={-1}>About Bronex</h1>
        <p>From the workshop to the field</p>
      </div>
      <div className="
        workshop-media overflow-clip flex-1 relative isolate flex items-end justify-end min-h-[15rem]
        [padding:52px_var(--about-gutter)_clamp(38px,7svh,88px)] bg-ink text-[color:white] [&_video]:absolute
        [&_video]:inset-0 [&_video]:w-full [&_video]:h-full [&_video]:z-[-2] [&_video]:object-cover
        [&_video]:[object-position:30%_30%] before:absolute before:inset-0 before:w-full before:h-full
        before:content-[''] before:z-[-1]
        before:[background:linear-gradient(0deg,#04112370,transparent_48%),linear-gradient(285deg,#031529dc,transparent_55%)]
        max-[821px]:justify-start max-[821px]:pb-22.5
        max-[821px]:before:[background:linear-gradient(0deg,#031529f2,#031529ad_30%,transparent_65%)]
        [@media(max-height:540px)]:min-h-[10rem] [@media(max-height:540px)]:py-4
        [@media(max-height:540px)]:justify-end
        [@media(max-height:540px)]:before:[background:linear-gradient(270deg,#031529e6,transparent_82%)]
      " ref={mediaRef}>
        <video data-background-video="" data-hero-media="" muted loop playsInline preload="none" poster="/assets/about-workshop.webp" aria-hidden="true">
          <source src="/assets/about-workshop-mobile.mp4" media="(max-aspect-ratio: 4/5)" type="video/mp4" />
          <source src="/assets/about-workshop.mp4" type="video/mp4" />
        </video>
        <div className="
          workshop-description [--enter-delay:.46s] w-[min(38%,25rem)] pl-[clamp(16px,1.6vw,26px)]
          [border-left:2px_solid_#c2e6fa] text-[length:clamp(1rem,1.38vw,1.35rem)] font-[540] leading-[1.55]
          [text-shadow:0_2px_10px_#06142680] max-[821px]:w-[min(100%,26rem)]
          [@media(max-height:540px)]:w-[min(65%,23rem)] [@media(max-height:540px)]:text-[length:.94rem]
        " data-reveal="stagger">
          <p>Bronex manufactures submersible pumps, water-filled motors and precision investment castings in Gujarat, India.</p>
        </div>
      </div>
    </section>
  );
}
