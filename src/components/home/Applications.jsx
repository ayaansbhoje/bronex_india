"use client";

import Image from "next/image";
import useSectionEffect from "./useSectionEffect";

const rotationDelay = 5500;

const applications = [
  {
    id: "application-irrigation",
    title: "Agriculture & Irrigation",
    description: "Lift groundwater to supply fields and feed drip or sprinkler systems sized for the site.",
    image: {
      src: "/assets/applications/Agriculture_Irrigation.jpg",
      alt: "Sprinklers spraying water over a green crop field.",
      width: 4000,
      height: 2663,
    },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 18c4-3 8-4 12-2m-12 6c5-4 12-5 18-4M14 4c1 2 3 4 3 6a3 3 0 0 1-6 0c0-2 2-4 3-6Zm5 3c1 1 2 3 2 4" /></svg>
    ),
  },
  {
    id: "application-groundwater",
    title: "Groundwater Supply",
    description: "Draw water from borewells and transfer it to storage tanks or distribution points.",
    image: {
      src: "/assets/applications/Groundwater_Supply.jpg",
      alt: "A hand pump surrounded by tall grass.",
      width: 6000,
      height: 4000,
    },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 14h18M6 18h12M8 22h8M8 14V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3m-3 0h6m-4 0v5" /></svg>
    ),
  },
  {
    id: "application-treatment",
    title: "Water Treatment",
    description: "Move intake water to treatment facilities and between stages where the water conditions suit the pump.",
    image: {
      src: "/assets/applications/Water_Treatment.jpg",
      alt: "Circular settling tanks at a water treatment plant.",
      width: 5109,
      height: 3456,
    },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4h16l-5 7v4l-6 3v-7L4 4Zm0 17h16" /><path d="M8 7h8" /></svg>
    ),
  },
  {
    id: "application-industrial",
    title: "Industrial Water Supply",
    description: "Transfer water for industrial utilities and process supply, based on the flow and head the site requires.",
    image: {
      src: "/assets/applications/Industrial_Water_Supply.jpg",
      alt: "Water flowing from a row of industrial pipes.",
      width: 6000,
      height: 4000,
    },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 21V11l6 3v-4l6 3V7h5l1 14H3Zm4-3h2m3 0h2m3 0h1" /></svg>
    ),
  },
  {
    id: "application-solar",
    title: "Solar Irrigation",
    description: "Move water for solar-powered irrigation projects, with pump selection based on available power, required flow and lift.",
    image: {
      src: "/assets/applications/Solar_Irrigation.jpg",
      alt: "Solar panels beside irrigated farmland.",
      width: 6000,
      height: 4000,
    },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14l2 7H3l2-7Zm7 0v7M4.5 15.5h15M9 22h6m-3-3v3" /><circle cx="12" cy="5" r="2.5" /><path d="M12 1v.5m0 7.5v.5m-4.5-4H7m10 0h-.5" /></svg>
    ),
  },
  {
    id: "application-raw-water",
    title: "Raw Water Supply",
    description: "Transfer water from reservoirs or other intake points for downstream storage or treatment.",
    image: {
      src: "/assets/applications/raw_water_supply.jpg",
      alt: "Water pouring from a supply pipe into a channel beside palm trees.",
      width: 5184,
      height: 3456,
    },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12c2 0 2 1 4 1s2-1 5-1 2 1 5 1 2-1 4-1m-18 5c2 0 2 1 4 1s2-1 5-1 2 1 5 1 2-1 4-1M6 9V4h10v5m-5 0V4" /></svg>
    ),
  },
];

function setupSection({ root, on, createObserver, delay, cancelDelay, frame, reducedMotion }) {
  const applicationsSection = root;
  const applicationTrack = applicationsSection.querySelector('.application-track');
  const applicationStories = [...applicationTrack.querySelectorAll('.application-story')];
  const applicationChoices = [...applicationsSection.querySelectorAll('[data-application-index]')];
  const navigation = applicationsSection.querySelector('.application-navigation');
  let activeApplicationIndex = -1;

  function selectApplication(index) {
    if (index === activeApplicationIndex) return;
    activeApplicationIndex = index;
    applicationTrack.style.setProperty('--application-index', index);
    for (const [order, story] of applicationStories.entries()) {
      story.inert = order !== index;
    }
    for (const [order, choice] of applicationChoices.entries()) {
      if (order === index) choice.setAttribute("aria-current", "true");
      else choice.removeAttribute("aria-current");
    }
    const activeChoice = applicationChoices[index].getBoundingClientRect();
    const row = navigation.getBoundingClientRect();
    const offset = activeChoice.left < row.left ? activeChoice.left - row.left - 4
      : Math.max(0, activeChoice.right - row.right + 4);
    if (offset) navigation.scrollBy({ left: offset, behavior: reducedMotion.matches ? "instant" : "smooth" });
  }

  const applicationGrid = applicationsSection.querySelector('.applications-grid');
  const applicationStoriesFrame = applicationsSection.querySelector('.application-stories');
  let applicationOnScreen = !('IntersectionObserver' in window);
  let applicationTimer;

  function scheduleApplicationRotation() {
    cancelDelay(applicationTimer);
    if (!applicationOnScreen || reducedMotion.matches || document.hidden ||
        applicationGrid.querySelector(':focus-visible')) return;

    const next = (activeApplicationIndex + 1) % applicationStories.length;
    applicationStories[next].querySelector('img').loading = 'eager';
    applicationTimer = delay(() => {
      if (next === 0) applicationTrack.classList.add('is-wrapping');
      selectApplication(next);
      if (next === 0) {
        // Keep the last and first slides adjacent while the track resets.
        const last = applicationStories.length - 1;
        const options = { duration: 480, easing: 'cubic-bezier(.25,.65,.35,1)' };
        applicationTrack.getBoundingClientRect();
        applicationTrack.classList.remove('is-wrapping');
        applicationStories[last].animate([
          { transform: 'translateX(' + last * -100 + '%)' },
          { transform: 'translateX(' + (last + 1) * -100 + '%)' },
        ], options);
        applicationStories[0].animate([
          { transform: 'translateX(100%)' },
          { transform: 'translateX(0)' },
        ], options);
      }
      scheduleApplicationRotation();
    }, rotationDelay);
  }

  function chooseApplication(index) {
    selectApplication(index);
    scheduleApplicationRotation();
  }

  for (const choice of applicationChoices) {
    on(choice, 'click', () => chooseApplication(Number(choice.dataset.applicationIndex)));
  }
  for (const [index, choice] of applicationChoices.entries()) {
    on(choice, 'keydown', event => {
      const last = applicationChoices.length - 1;
      const next = {
        ArrowLeft: index === 0 ? last : index - 1,
        ArrowRight: index === last ? 0 : index + 1,
        Home: 0,
        End: last
      }[event.key];
      if (typeof next !== 'number') return;
      event.preventDefault();
      chooseApplication(next);
      applicationChoices[next].focus({ preventScroll: true });
    });
  }
  selectApplication(0);
  applicationsSection.classList.add('application-enhanced');

  if ('IntersectionObserver' in window) {
    createObserver(([entry]) => {
      applicationOnScreen = entry.intersectionRatio >= .35;
      scheduleApplicationRotation();
    }, { threshold: .35 }).observe(applicationStoriesFrame);
  }
  on(applicationGrid, 'focusin', scheduleApplicationRotation);
  on(applicationGrid, 'focusout', () => frame(scheduleApplicationRotation));
  on(document, 'visibilitychange', scheduleApplicationRotation);
  on(reducedMotion, 'change', scheduleApplicationRotation);
  scheduleApplicationRotation();
}

export default function Applications() {
  const sectionRef = useSectionEffect(setupSection);

  return (
    <section ref={sectionRef} className="applications" id="applications" aria-labelledby="applications-title">
      <div className="applications-inner">
        <header className="applications-intro">
          <p className="applications-kicker">Applications</p>
          <h2 id="applications-title">Where our pumps <span>go to work</span></h2>
          <p>Explore how submersible pumps and motors support farms, water infrastructure and industrial facilities.</p>
        </header>
        <div className="applications-grid">
          <div className="application-navigation" role="group" aria-label="Choose an application">
            {applications.map(({ id, title, icon }, index) => (
              <button key={id} className="application-tab" type="button" data-application-index={index}
                aria-controls={id} aria-current={index === 0 ? "true" : undefined}>
                {icon}
                <span>{title}</span>
              </button>
            ))}
          </div>
          <div className="application-stories">
            <div className="application-track">
              {applications.map(({ id, title, description, image }) => (
                <article className="application-story" id={id} aria-labelledby={id + "-title"} key={id}>
                  <Image src={image.src} alt={image.alt} width={image.width} height={image.height}
                    decoding="async" sizes="(max-width: 760px) 94vw, (max-width: 1500px) 48vw, 710px" />
                  <div className="application-story-copy">
                    <h3 id={id + "-title"}>{title}</h3>
                    <p>{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
