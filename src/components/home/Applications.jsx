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
    <section ref={sectionRef} className="applications [padding:0_clamp(18px,4.1vw,74px)_clamp(48px,6vw,86px)] bg-white text-ink" id="applications" aria-labelledby="applications-title">
      <div className="applications-inner max-w-[1420px] mx-auto">
        <header className="
          applications-intro mb-[clamp(24px,3.2vw,46px)] [&_h2]:max-w-[11em]
          [&_h2]:text-[length:clamp(2.7rem,6.4vw,6.25rem)] [&_h2]:font-extrabold [&_h2]:tracking-[-.062em]
          [&_h2]:leading-none [&_h2]:text-bronex-blue [&_h2_span]:block [&_h2_span]:text-bronex-blue
          [&_h2_span]:font-[510] [&>p:last-child]:max-w-[38rem] [&>p:last-child]:mt-[clamp(13px,1.55vw,21px)]
          [&>p:last-child]:text-body-blue [&>p:last-child]:text-[length:clamp(1rem,1.23vw,1.16rem)]
          [&>p:last-child]:leading-[1.52] max-[761px]:mb-5
          max-[761px]:[&_h2]:text-[length:clamp(2.45rem,8.7vw,4.1rem)]
        " data-reveal="stagger">
          <p className="
            applications-kicker mb-[clamp(12px,1.7vw,23px)] text-clearwater text-[length:.87rem] font-[760]
            tracking-[.11em] uppercase
          ">Applications</p>
          <h2 id="applications-title">Where our pumps <span>go to work</span></h2>
          <p>Explore how pumps and motors move water from borewells to treatment plants, farms and buildings.</p>
        </header>
        <div className="applications-grid" id="application-view">
          <div className="
            application-navigation flex items-stretch gap-[clamp(12px,2vw,30px)] min-w-0 [padding:5px_4px_1px]
            [margin:0_-4px_clamp(20px,3.45vw,48px)] overflow-x-auto [border-bottom:1px_solid_#d8e4f1]
            [scrollbar-width:thin] [scrollbar-color:#8aa9d2_transparent] bg-transparent max-[761px]:gap-2.5
          " data-reveal="fade" role="group" aria-label="Choose an application">
            {applications.map(({ id, title, icon }, index) => (
              <button key={id} className="
                application-tab relative flex [flex:1_1_auto] min-w-0 items-center justify-center
                gap-[clamp(7px,1vw,13px)] min-h-[60px] [padding:9px_clamp(7px,.9vw,16px)_14px] [border:0] bg-transparent
                text-[#3f5877] text-[length:clamp(.88rem,1.1vw,1.05rem)] font-[665] text-left [white-space:normal]
                cursor-pointer [&>svg]:[flex:none] [&>svg]:w-[clamp(19px,1.7vw,25px)] [&>svg]:h-[clamp(19px,1.7vw,25px)]
                [&:hover]:text-[#264f8b] [&:hover]:underline [&:hover]:underline-offset-[.32em]
                [&:hover]:[text-decoration-thickness:1.5px] [&[aria-current=true]]:text-[#264f8b] after:absolute
                after:[inset:auto_0_0] after:content-[''] after:h-[3px] after:rounded-[3px_3px_0_0] after:bg-current
                after:[transform:scaleX(0)] after:opacity-0 [&[aria-current=true]::after]:[transform:scaleX(1)]
                [&[aria-current=true]::after]:opacity-100
                motion-safe:after:[transition:transform_.5s_var(--home-ease),opacity_.35s_ease]
                motion-safe:[&>svg]:[transition:transform_.45s_var(--home-ease)]
                motion-safe:[&:is(:hover,[aria-current=true])>svg]:[transform:translateY(-2px)]
                focus-visible:[outline:2px_solid_var(--clearwater)] focus-visible:outline-offset-[-2px]
                max-[881px]:flex-none max-[881px]:whitespace-nowrap max-[761px]:flex-none max-[761px]:min-h-[53px]
                [.application-navigation_&]:text-bronex-blue
              " type="button" data-application-index={index}
                aria-controls={id} aria-current={index === 0 ? "true" : undefined}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={icon} />
                </svg>
                <span>{title}</span>
              </button>
            ))}
          </div>
          <div className="application-stories [.application-enhanced_&]:overflow-clip" data-reveal="fade">
            <div className="
              application-track [.application-enhanced_&]:grid [.application-enhanced_&]:[grid-auto-flow:column]
              [.application-enhanced_&]:[grid-auto-columns:100%] [.application-enhanced_&]:[direction:ltr]
              [.application-enhanced_&]:[transform:translateX(calc(var(--application-index,0)_*_-100%))]
            ">
              {applications.map(({ id, title, description, image }) => (
                <article className="
                  application-story grid grid-cols-[minmax(0,1.22fr)_minmax(0,.83fr)] items-center
                  gap-[clamp(24px,6vw,96px)] min-w-0 [&_h3]:max-w-[14em] [&_h3]:text-[length:clamp(1.8rem,4vw,3.9rem)]
                  [&_h3]:font-extrabold [&_h3]:tracking-[-.045em] [&_h3]:leading-[1.04] [&_h3]:text-balance
                  [&_h3]:text-bronex-blue [&_img]:block [&_img]:w-full [&_img]:h-auto [&_img]:aspect-[16_/_10]
                  [&_img]:object-cover [&_img]:rounded-[var(--radius)] [.application-enhanced_&]:mt-0
                  max-[761px]:grid-cols-[minmax(0,1fr)] max-[761px]:gap-[19px]
                  max-[761px]:[&_h3]:text-[length:clamp(1.7rem,5.8vw,2.45rem)] [:where(.application-story)+&]:mt-[27px]
                " id={id} aria-labelledby={id + "-title"} key={id}>
                  <Image src={image.src} alt={image.alt} width={image.width} height={image.height}
                    decoding="async" sizes="(max-width: 760px) 94vw, (max-width: 1500px) 48vw, 710px" />
                  <div className="
                    application-story-copy min-w-0 [&_p]:max-w-[34rem] [&_p]:mt-[clamp(11px,1.5vw,18px)] [&_p]:text-body-blue
                    [&_p]:text-[length:clamp(1rem,1.27vw,1.2rem)] [&_p]:leading-[1.53]
                  ">
                    <h3 id={id + "-title"}>{title}</h3>
                    <p>{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
        <a className="
          all-applications-link inline-flex gap-[.7em] mt-6.5 text-bronex-blue font-bold no-underline
          [&:hover]:underline [&:hover]:underline-offset-[.3em]
        " data-reveal="fade" href="/applications">Explore all applications <span aria-hidden="true">→</span></a>
      </div>
    </section>
  );
}
