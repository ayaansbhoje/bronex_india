"use client";

import Image from "next/image";
import useSectionEffect, { revealThreshold } from "@/components/shared/useSectionEffect";
import { applications } from "../../../public/applications.js";

const rotationDelay = 5500;

function setupSection({ root, on, createObserver, delay, cancelDelay, frame, reducedMotion }) {
  const applicationsSection = root;
  const applicationTrack = applicationsSection.querySelector('.application-track');
  const applicationStories = [...applicationTrack.querySelectorAll('.application-story')];
  const applicationChoices = [...applicationsSection.querySelectorAll('[data-application-index]')];
  const navigation = applicationsSection.querySelector('.application-navigation');
  let activeApplicationIndex = -1;
  let slideAnimations = [];

  function selectApplication(index, autoplay = false) {
    if (index === activeApplicationIndex) return;
    const previous = activeApplicationIndex;
    activeApplicationIndex = index;
    applicationTrack.style.setProperty('--application-index', index);

    // Move just the two visible slides, including on wrap and long menu jumps.
    for (const animation of slideAnimations) animation.cancel();
    slideAnimations = [];
    if (previous >= 0 && !reducedMotion.matches) {
      const direction = autoplay || index > previous ? 1 : -1;
      const offset = (index - previous) * 100;
      const timing = { duration: 800, easing: 'cubic-bezier(.65, 0, .25, 1)' };
      slideAnimations = [
        applicationStories[previous].animate([
          { transform: 'translateX(' + offset + '%)' },
          { transform: 'translateX(' + (offset - direction * 100) + '%)' },
        ], timing),
        applicationStories[index].animate([
          { transform: 'translateX(' + (direction * 100) + '%)' },
          { transform: 'translateX(0)' },
        ], timing),
      ];
    }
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
      selectApplication(next, true);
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

  function selectFromLocation() {
    const requested = new URLSearchParams(window.location.search).get("application");
    const index = applications.findIndex(({ id }) => id === "application-" + requested);
    chooseApplication(Math.max(0, index));
  }

  selectFromLocation();
  on(window, "popstate", selectFromLocation);
  on(document, "click", event => {
    const link = event.target.closest("a[data-application-link]");
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (link.href !== window.location.href) window.history.pushState(null, "", link.href);
    selectFromLocation();
    applicationGrid.scrollIntoView({ behavior: reducedMotion.matches ? "instant" : "smooth" });
    applicationChoices[activeApplicationIndex].focus({ preventScroll: true });
  });
  applicationsSection.classList.add('application-enhanced');

  if ('IntersectionObserver' in window) {
    createObserver(([entry]) => {
      applicationOnScreen = entry.intersectionRatio >= revealThreshold;
      scheduleApplicationRotation();
    }, { threshold: revealThreshold }).observe(applicationStoriesFrame);
  }
  on(applicationGrid, 'focusin', scheduleApplicationRotation);
  on(applicationGrid, 'focusout', () => frame(scheduleApplicationRotation));
  on(document, 'visibilitychange', scheduleApplicationRotation);
  on(reducedMotion, 'change', () => {
    if (reducedMotion.matches) slideAnimations.forEach(animation => animation.cancel());
    scheduleApplicationRotation();
  });
  scheduleApplicationRotation();
}

export default function Applications() {
  const sectionRef = useSectionEffect(setupSection);

  return (
    <section ref={sectionRef} className="applications" id="applications" aria-labelledby="applications-title">
      <div className="applications-inner">
        <header className="applications-intro" data-reveal="stagger">
          <p className="applications-kicker">Applications</p>
          <h2 id="applications-title">Where our pumps <span>go to work</span></h2>
          <p>Explore how pumps and motors move water from borewells to treatment plants, farms and buildings.</p>
        </header>
        <div className="applications-grid" id="application-view">
          <div className="application-navigation" data-reveal="fade" role="group" aria-label="Choose an application">
            {applications.map(({ id, title, icon }, index) => (
              <button key={id} className="application-tab" type="button" data-application-index={index}
                aria-controls={id} aria-current={index === 0 ? "true" : undefined}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={icon} />
                </svg>
                <span>{title}</span>
              </button>
            ))}
          </div>
          <div className="application-stories" data-reveal="fade">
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
