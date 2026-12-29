"use client";

import Image from "next/image";
import useSectionEffect from "@/components/shared/useSectionEffect";
import startBackgroundVideo from "@/components/shared/startBackgroundVideo";

export default function ApplicationsHero() {
  const sectionRef = useSectionEffect(startBackgroundVideo);

  return (
    <section ref={sectionRef} className="
      hero sector-hero isolate flex items-end [--copy-inset:clamp(24px,3.35vw,64px)] relative overflow-clip
      min-h-[max(500px,100svh)] bg-white text-[color:var(--white)] [&_h1]:[margin:.2em_0_.27em]
      [&_h1]:text-[length:clamp(3.4rem,6.45vw,7rem)] [&_h1]:font-[790] [&_h1]:leading-none
      [&_h1]:tracking-[-.052em] [&_h1]:text-balance [&_h1]:uppercase [&_h1]:[text-shadow:0_3px_20px_#03102033]
      [&_h1>span]:block motion-safe:bg-ink max-[691px]:[--copy-inset:clamp(19px,5.6vw,35px)]
      max-[691px]:[--edge:10px] max-[691px]:[&_h1>span]:inline
      max-[761px]:[&_h1]:text-[length:clamp(2.28rem,11.3vw,4.6rem)]
    " aria-labelledby="sector-title">
      <div className="
        hero-media absolute z-[-1] inset-0 pointer-events-none bg-ink
        motion-safe:animate-[hero-settle_1.55s_var(--home-ease)_backwards] after:absolute after:inset-0
        after:content-['']
        [.sector-hero_&::after]:[background:linear-gradient(90deg,#03162db3,#0418291c_80%),linear-gradient(0deg,#00172e94,transparent_75%)]
        max-[761px]:[.sector-hero_&::after]:[background:linear-gradient(0deg,#031a31ef,#0323417d_62%,#06254326)]
      " aria-hidden="true">
        <Image className="
          hero-image hero-poster absolute inset-0 w-full h-full object-cover [object-position:56%_center]
          max-[771px]:[object-position:54%_center]
        " src="/assets/hero-poster.webp" alt="" fetchPriority="high" loading="eager" width={1440} height={810} unoptimized />
        <video className="
          hero-image hero-video absolute inset-0 w-full h-full object-cover [object-position:56%_center] opacity-0
          motion-safe:[transition:opacity_.55s_ease] [&.has-frame]:opacity-100 motion-reduce:hidden
          max-[771px]:[object-position:54%_center]
        " data-background-video="" muted loop playsInline preload="none" src="/assets/hero-video.mp4" />
      </div>
      <div className="
        hero-copy relative max-w-[min(92%,1240px)]
        [padding:8rem_calc(var(--copy-inset)_+_var(--edge))_clamp(42px,5vw,90px)]
        motion-safe:[&>h1]:[--enter-delay:.24s] max-[691px]:max-w-none max-[771px]:pb-21.5
        [.sector-hero_&]:px-[var(--sector-gutter)] max-[761px]:[.sector-hero_&]:pb-23.5
        max-[761px]:[.sector-hero_&]:max-w-full
      " data-reveal="hero">
        <p className="
          hero-tagline text-[#eff6fc] text-[length:clamp(1.03rem,1.67vw,1.82rem)] font-medium italic
          motion-safe:[.hero-copy>&]:[--enter-delay:.12s] max-[691px]:mb-1.5
        ">Pump applications</p>
        <h1 id="sector-title">From source <br />to supply</h1>
        <p className="
          sector-lead [--enter-delay:.35s] text-[length:clamp(1.08rem,1.55vw,1.48rem)] leading-[1.5] max-w-[45ch]
          mb-[1.5em] text-pretty
        ">Submersible pumps and motors for the farms, plants and communities that depend on water.</p>
        <a className="
          button button-primary inline-flex items-center justify-center gap-[.7em] [border:1px_solid_transparent]
          rounded-[10px] py-[.5em] px-[.74em] cursor-pointer text-center no-underline font-semibold
          whitespace-nowrap [transition:background-color_.2s_ease,border-color_.2s_ease,color_.2s_ease]
          [align-self:start] min-h-[clamp(46px,3.75vw,64px)] bg-ice text-[#102534]
          text-[length:clamp(1rem,1.52vw,1.66rem)] shadow-[0_8px_22px_#020b172e] [&:hover]:bg-[#e0f4ff]
          motion-safe:[.hero-copy>&]:[--enter-delay:.46s]
          motion-safe:[.hero-copy_&]:[transition:background-color_.3s_ease,border-color_.3s_ease,color_.3s_ease,transform_.4s_var(--home-ease),box-shadow_.4s_ease]
          [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:[.hero-copy_&:hover]:[transform:translateY(-3px)]
          [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:[.hero-copy_&:hover]:shadow-[0_8px_18px_#0a294723]
        " href="#industries">Explore applications <span className="
          button-arrow text-[length:1.13em] leading-none [transition:transform_.2s_ease]
          [.button-primary:hover_&]:[transform:translateY(2px)]
          motion-safe:[transition:transform_.45s_var(--home-ease)]
          motion-safe:[.button-primary:hover_&]:[transform:translateY(4px)]
        " aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}
