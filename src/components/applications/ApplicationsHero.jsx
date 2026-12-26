"use client";

import Image from "next/image";
import useSectionEffect from "@/components/shared/useSectionEffect";
import startBackgroundVideo from "@/components/shared/startBackgroundVideo";

export default function ApplicationsHero() {
  const sectionRef = useSectionEffect(startBackgroundVideo);

  return (
    <section ref={sectionRef} className="hero sector-hero isolate flex items-end" aria-labelledby="sector-title">
      <div className="hero-media" aria-hidden="true">
        <Image className="hero-image hero-poster" src="/assets/hero-poster.webp" alt="" fetchPriority="high" loading="eager" width={1440} height={810} unoptimized />
        <video className="hero-image hero-video" data-background-video="" muted loop playsInline preload="none" src="/assets/hero-video.mp4" />
      </div>
      <div className="hero-copy" data-reveal="hero">
        <p className="hero-tagline">Pump applications</p>
        <h1 id="sector-title">From source <br />to supply</h1>
        <p className="sector-lead">Submersible pumps and motors for the farms, plants and communities that depend on water.</p>
        <a className="button button-primary" href="#industries">Explore applications <span className="button-arrow" aria-hidden="true">↓</span></a>
      </div>
      <button className="background-video-control" data-video-control="" type="button" aria-label="Play background video" hidden />
    </section>
  );
}
