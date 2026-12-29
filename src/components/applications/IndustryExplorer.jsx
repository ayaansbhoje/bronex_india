"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { applications } from "../../../public/applications.js";
import { RotationControl, usePlayback } from "./AutoAdvance";

const galleryNavClasses = `
  bg-ice [border:none] py-[.58em] px-[1.65em] rounded-[40px] text-[#071c33]
  text-[length:clamp(.95rem,1vw,1.24rem)] font-[690] min-h-[44px] [&:hover]:[background:white]
  max-[761px]:px-[1.12em] max-[361px]:px-[.75em]
`;

const siteDetails = {
  "application-treatment": "Share the tank levels and the flow each filtration unit needs.",
  "application-groundwater": "Share the bore diameter, pumping water level and irrigation area.",
  "application-raw-water": "Tell us the elevation of the receiving tank and the length of the supply line.",
  "application-chemical-industry": "Tell us which utilities run together and the water temperature at the inlet.",
  "application-fire-fighting": "Share the source, tank capacity and required refill time for your project.",
};

const count = applications.length;
const wrap = value => ((value % count) + count) % count;

// Express travel in card widths. Each card wraps while completely outside the viewport.
const spacing = index => wrap(index + count / 2) - count / 2;
const msPerCard = 4600;

function useCardLoop(viewport, running) {
  const [active, setActive] = useState(0);
  const position = useRef(0);
  const nearest = useRef(0);
  const frame = useRef(0);

  const draw = useCallback(value => {
    position.current = wrap(value);
    const cards = viewport.current.children;
    for (let i = 0; i < count; i++) {
      cards[i].style.setProperty("--offset", spacing(i - position.current).toFixed(5));
    }
    const index = wrap(Math.round(position.current));
    if (nearest.current !== index) {
      nearest.current = index;
      setActive(index);
    }
  }, [viewport]);

  const goTo = useCallback((index, instant = false) => {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    const start = position.current;
    const travel = spacing(index - start);
    if (instant || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(index);
      return;
    }
    const began = performance.now();
    function slide(now) {
      const t = Math.min(1, Math.max(0, (now - began) / 550));
      draw(start + travel * (1 - (1 - t) ** 3));
      if (t < 1) frame.current = requestAnimationFrame(slide);
      else frame.current = 0;
    }
    frame.current = requestAnimationFrame(slide);
  }, [draw]);

  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    let id;
    function advance(now) {
      if (!frame.current) draw(position.current + Math.min(80, Math.max(0, now - last)) / msPerCard);
      last = now;
      id = requestAnimationFrame(advance);
    }
    id = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(id);
  }, [running, draw]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  return { active, goTo };
}

export default function IndustryExplorer() {
  const dialog = useRef(null);
  const touch = useRef(null);
  const [reading, setReading] = useState(false);
  const { viewport, playing, paused, setPaused } = usePlayback();
  const { active, goTo } = useCardLoop(viewport, playing && !reading);
  const item = applications[active];

  useEffect(() => {
    function followHash() {
      const index = applications.findIndex(({ id }) => "#" + id === window.location.hash);
      if (index !== -1) goTo(index, true);
    }
    // A visitor may use the same navigation link again after the carousel has moved.
    function repeatLink(event) {
      const link = event.target.closest("a");
      if (link && link.href === window.location.href) followHash();
    }
    followHash();
    window.addEventListener("hashchange", followHash);
    document.addEventListener("click", repeatLink);
    return () => {
      window.removeEventListener("hashchange", followHash);
      document.removeEventListener("click", repeatLink);
    };
  }, [goTo]);

  function swipe(event) {
    if (!touch.current) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - touch.current.clientX;
    const dy = end.clientY - touch.current.clientY;
    touch.current = null;
    if (Math.abs(dx) > Math.max(40, Math.abs(dy))) goTo(active + (dx < 0 ? 1 : -1));
  }

  function openDetails(index) {
    goTo(index, true);
    setReading(true);
    dialog.current.showModal();
  }

  return (
    <section id="industries" className="
      sectors [--card-width:26.5vw] [--card-step:111%] [--card-label:clamp(56px,3.9vw,82px)]
      [--card-frame:clamp(7px,.6vw,14px)] relative overflow-clip text-[color:white] bg-[#071c33] text-center
      py-[clamp(48px,4.8vw,88px)] mb-[clamp(24px,3.25vw,48px)] max-[1025px]:[--card-width:39vw]
      max-[761px]:[--card-width:min(72vw,430px)] max-[761px]:[--card-step:107%] max-[761px]:[--card-label:62px]
    " aria-labelledby="industries-title" aria-roledescription="carousel">
      {applications.map(({ id }) => <span className="sector-anchor absolute [inset:0_auto_auto_0] h-px w-px" key={id} id={id} />)}
      <header data-reveal="stagger">
        <p className="
          gallery-label inline-flex items-center gap-[.7em] bg-ice text-[#072b55] rounded-[0_30px_30px_0] uppercase
          font-extrabold text-[length:clamp(.7rem,.7vw,.92rem)] tracking-[.105em] [padding:.4em_.9em_.4em_.55em]
          mb-[clamp(18px,1.65vw,32px)] before:content-[''] before:w-[.85em] before:aspect-square before:bg-current
          before:[clip-path:polygon(0_0,100%_100%,0_100%)]
        ">Industries</p>
        <h2 className="
          sector-heading text-[length:clamp(2.4rem,4.65vw,4.6rem)] font-[780] tracking-[-.057em] leading-[1.065]
          text-bronex-blue text-balance [.sectors_&]:px-4.5 [.sectors_&]:text-[color:white]
          [.sectors_&]:tracking-[-.045em] [.sectors_&]:text-[length:clamp(2.15rem,3.55vw,4.55rem)]
          [.sectors_&]:font-[610]
        " id="industries-title">Explore our applications</h2>
      </header>
      <div className="gallery" data-reveal="fade" onKeyDown={event => {
        if (event.key === "ArrowLeft") goTo(active - 1);
        if (event.key === "ArrowRight") goTo(active + 1);
      }}>
        <div ref={viewport} className="
          gallery-track relative w-[var(--card-width)]
          h-[calc(var(--card-width)_*_.66_+_var(--card-label)_+_2_*_var(--card-frame))]
          [margin:clamp(48px,5vw,100px)_auto_clamp(36px,4.2vw,92px)] [touch-action:pan-y_pinch-zoom]
        "
          onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null; }}
          onTouchEnd={swipe}>
          {applications.map(({ id, title, image }, index) => (
            <button key={id} type="button" className="
              gallery-card absolute inset-0 grid grid-rows-[1fr_var(--card-label)] w-full
              [padding:var(--card-frame)_var(--card-frame)_0] text-[color:white] bg-[#122b45]
              [border:1px_solid_#dceaff30] rounded-[calc(var(--radius)_+_var(--card-frame))] cursor-pointer
              [will-change:transform]
              [transform:translateX(calc(var(--offset)_*_var(--card-step)))_perspective(calc(var(--card-width)_*_2.5))_rotateY(calc(var(--offset)_*_-15deg))_scale(calc(1_+_var(--offset)_*_var(--offset)_*_.024))]
              select-none [&:hover]:border-[#cbe4ff91] motion-safe:[transition:border-color_.3s]
              motion-safe:[&:hover_img]:[transform:scale(1.05)]
            " style={{ "--offset": spacing(index) }}
              aria-haspopup="dialog" tabIndex={index === active ? 0 : -1}
              aria-current={index === active ? "true" : undefined}
              onFocus={event => { if (event.target.matches(":focus-visible")) setPaused(true); }}
              onClick={() => openDetails(index)}>
              <span className="
                gallery-photo relative block rounded-[var(--radius)] overflow-hidden [&_img]:object-cover
                motion-safe:[&_img]:[transition:transform_.65s_var(--sector-ease)]
              ">
                <Image src={image.src} alt="" fill sizes="(max-width: 760px) 76vw, (max-width: 1024px) 40vw, 28vw" draggable={false} />
              </span>
              <span className="
                gallery-title self-center py-0 px-[.25em] leading-[1.18] text-[length:clamp(.98rem,1.08vw,1.52rem)]
                font-[630] tracking-[-.025em] text-balance
              ">{title}</span>
            </button>
          ))}
        </div>
        <div className="
          gallery-controls flex items-center justify-center w-fit relative my-0 mx-auto
          gap-[clamp(12px,1.15vw,22px)] [&_button]:cursor-pointer max-[761px]:gap-2 max-[361px]:gap-1
        ">
          <button type="button" className={`gallery-nav ${galleryNavClasses}`} aria-label="Previous application" onClick={() => goTo(active - 1)}>Prev</button>
          <div className="
            gallery-pages flex items-center justify-center [&_button]:[padding:0_clamp(4px,.3vw,7px)]
            [&_button]:w-[clamp(32px,2.2vw,46px)] [&_button]:h-11 [&_button]:bg-transparent [&_button]:[border:0]
            [&_button::before]:content-[''] [&_button::before]:block [&_button::before]:rounded-[4px]
            [&_button::before]:bg-[#ffffff52] [&_button::before]:h-[3px] [&_button[aria-current]::before]:bg-ice
            [&_button:hover::before]:bg-ice motion-safe:[&_button::before]:[transition:background_.45s]
            max-[761px]:[&_button]:w-6 max-[761px]:[&_button]:py-0 max-[761px]:[&_button]:px-[3px]
          ">
            {applications.map(({ id, title }, i) => (
              <button key={id} type="button" aria-label={"Show " + title} aria-current={i === active ? "true" : undefined}
                onClick={() => goTo(i)} />
            ))}
          </div>
          <button type="button" className={`gallery-nav ${galleryNavClasses}`} aria-label="Next application" onClick={() => goTo(active + 1)}>Next</button>
          <RotationControl label="application carousel" paused={paused} setPaused={setPaused} />
        </div>
      </div>
      <dialog className="
        application-dialog w-[min(92vw,660px)] max-h-[90svh] text-ink [background:white] rounded-[var(--radius)]
        [border:none] p-0 text-left [&::backdrop]:bg-[#031427bd] [&::backdrop]:[backdrop-filter:blur(6px)]
      " ref={dialog} aria-labelledby="application-detail-title"
        onClose={() => setReading(false)} onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
        <div>
          <button type="button" className="
            dialog-dismiss absolute top-[15px] right-[15px] z-1 grid place-items-center w-11 h-11 rounded-[50%]
            cursor-pointer bg-[#071c33e6] text-[color:white] leading-none [border:1px_solid_#ffffff64]
            text-[length:1.75rem]
          " aria-label="Close application" onClick={() => dialog.current.close()}>×</button>
          <div className="dialog-photo [&_img]:object-cover relative h-[min(34svh,300px)]">
            <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 700px) 94vw, 660px" />
          </div>
          <div className="
            dialog-copy p-[clamp(22px,3vw,40px)] [&_h3]:text-bronex-blue [&_h3]:mb-[.45em]
            [&_h3]:text-[length:clamp(1.65rem,3vw,2.55rem)] [&_h3]:leading-[1.12] [&_h3]:tracking-[-.045em]
          ">
            <h3 id="application-detail-title">{item.title}</h3>
            <p className="
              sector-text text-[#3e536a] text-[length:clamp(1rem,1.25vw,1.2rem)] leading-[1.65]
              [.challenge-intro_&]:mt-[clamp(24px,2.6vw,42px)] [.challenge-intro_&]:max-w-[54ch]
              [.challenge-intro_&]:text-pretty [.challenge-copy_&]:max-w-[44ch] [.challenge-copy_&]:text-pretty
            ">{item.description} {siteDetails[item.id]}</p>
            <Link className="
              button challenge-action inline-flex items-center justify-center gap-[.7em] [border:1px_solid_transparent]
              rounded-[50px] py-[.73em] px-[1.3em] cursor-pointer text-center no-underline font-semibold
              whitespace-nowrap [transition:background-color_.2s_ease,border-color_.2s_ease,color_.2s_ease]
              bg-bronex-blue text-[color:white] min-h-[46px] mt-[1.85em] text-[length:clamp(.95rem,1.15vw,1.14rem)]
              [&:hover]:bg-[#072e56] motion-safe:[&_svg]:[transition:transform_.35s_var(--sector-ease)]
              motion-safe:[&:hover_svg]:[transform:translateX(4px)] max-[761px]:mt-[1.35em]
            " href={"/contact?application=" + item.id + "#enquiry-title"}
              onNavigate={() => dialog.current.close()}>
              Discuss this application <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </dialog>
    </section>
  );
}
