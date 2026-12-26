"use client";

import Image from "next/image";
import useSectionEffect, { backgroundRevealThreshold } from "@/components/shared/useSectionEffect";
import startBackgroundVideo from "@/components/shared/startBackgroundVideo";
import CompanyVideo from "./CompanyVideo";
import styles from "./CompanyIntro.module.css";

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
    <section ref={sectionRef} className={videoConcept ? "about " + styles.videoConcept : "about"} id={sectionId} aria-labelledby={titleId}>
      <div className="about-media" data-reveal-background="" aria-hidden="true">
        <Image className="about-background-frame about-poster" src="/assets/company-poster.webp" alt="" loading="eager" width={1440} height={810} unoptimized />
        <video className="about-background-frame about-video" data-background-video="" muted loop playsInline preload="none">
          <source src="/assets/company-video.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="about-layout">
        <div className="about-copy" data-reveal="stagger">
          <h2 id={titleId}>WHO WE ARE</h2>
          <h3>A PUMP MANUFACTURER WITH A FOUNDRY</h3>
          <p>Bronex manufactures submersible pumps and motors for agricultural irrigation, groundwater extraction, and water supply. Our investment casting foundry produces valve components, fittings, and other engineering parts. The two operations serve different needs, from moving water out of a borewell to supplying a component that has to fit into a larger assembly.</p>
          <button className="button button-outline" type="button" data-panel="about-panel" aria-haspopup="dialog">Know More</button>
        </div>
        {videoConcept && <CompanyVideo />}
      </div>
      <button className="background-video-control about-video-control" data-video-control="" type="button" aria-label="Play background video" hidden></button>
      <dialog className="preview-dialog" aria-labelledby={dialogTitleId}>
        <div className="dialog-inner">
          <div className="dialog-top">
            <h2 id={dialogTitleId}>Manufacturing &amp; Quality</h2>
            <form method="dialog"><button className="close-dialog" type="submit" aria-label="Close preview">×</button></form>
          </div>
          <div className="dialog-content">
            <p><strong>Pump &amp; Motor Manufacturing</strong> covers assembly and performance testing for submersible equipment.</p>
            <p><strong>Investment Casting</strong> takes components such as valve parts and fittings from the casting process to final inspection.</p>
          </div>
        </div>
      </dialog>
    </section>
  );
}
