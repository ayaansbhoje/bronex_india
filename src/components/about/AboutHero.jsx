"use client";

import useSectionEffect, { backgroundRevealThreshold } from "@/components/shared/useSectionEffect";
import startBackgroundVideo from "@/components/shared/startBackgroundVideo";

function setupWorkshop(context) {
  startBackgroundVideo(context, backgroundRevealThreshold);
}

export default function AboutHero() {
  const mediaRef = useSectionEffect(setupWorkshop);

  return (
    <section className="about-hero" aria-labelledby="about-title">
      <div className="workshop-heading" data-reveal="hero">
        <h1 id="about-title" tabIndex={-1}>About Bronex</h1>
        <p>From the workshop to the field</p>
      </div>
      <div className="workshop-media" ref={mediaRef}>
        <video data-background-video="" data-hero-media="" muted loop playsInline preload="none" poster="/assets/about-workshop.webp" aria-hidden="true">
          <source src="/assets/about-workshop-mobile.mp4" media="(max-aspect-ratio: 4/5)" type="video/mp4" />
          <source src="/assets/about-workshop.mp4" type="video/mp4" />
        </video>
        <div className="workshop-description" data-reveal="stagger">
          <p>Bronex manufactures submersible pumps, water-filled motors and precision investment castings in Gujarat, India.</p>
        </div>
        <button className="workshop-control" data-video-control="" type="button" aria-label="Play background video" hidden></button>
      </div>
    </section>
  );
}
