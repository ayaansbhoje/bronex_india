"use client";

import Image from "next/image";
import useSectionEffect from "@/components/shared/useSectionEffect";
import startBackgroundVideo from "@/components/shared/startBackgroundVideo";

export default function HomeHero() {
  const sectionRef = useSectionEffect(startBackgroundVideo);

  return (
    <section ref={sectionRef} className="hero isolate flex items-end" id="home" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        <Image className="hero-image hero-poster" src="/assets/hero-irrigation.webp" alt="" fetchPriority="high" loading="eager" width={1440} height={810} unoptimized />
        <video className="hero-image hero-video" data-background-video="" muted loop playsInline preload="none">
          <source src="/assets/hero-irrigation-mobile.mp4" media="(max-width: 690px) and (max-aspect-ratio: 8/9)" type="video/mp4" />
          <source src="/assets/hero-irrigation.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="hero-copy" data-reveal="hero">
        <p className="hero-tagline">Engineering for Life</p>
        <h1 id="hero-title"><span>Engineered pumping equipment</span> <span>and precision cast components</span></h1>
        <a className="button button-primary" href="#products">Explore Our Range <span className="button-arrow" aria-hidden="true">↓</span></a>
      </div>
      <button className="background-video-control" data-video-control="" type="button" aria-label="Play background video" hidden></button>
    </section>
  );
}
