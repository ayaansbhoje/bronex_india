"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { applications } from "../../../public/applications.js";
import { RotationControl, usePlayback } from "./AutoAdvance";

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
    <section id="industries" className="sectors" aria-labelledby="industries-title" aria-roledescription="carousel">
      {applications.map(({ id }) => <span className="sector-anchor" key={id} id={id} />)}
      <header data-reveal="stagger">
        <p className="gallery-label">Industries</p>
        <h2 className="sector-heading" id="industries-title">Explore our applications</h2>
      </header>
      <div className="gallery" data-reveal="fade" onKeyDown={event => {
        if (event.key === "ArrowLeft") goTo(active - 1);
        if (event.key === "ArrowRight") goTo(active + 1);
      }}>
        <div ref={viewport} className="gallery-track"
          onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null; }}
          onTouchEnd={swipe}>
          {applications.map(({ id, title, image }, index) => (
            <button key={id} type="button" className="gallery-card" style={{ "--offset": spacing(index) }}
              aria-haspopup="dialog" tabIndex={index === active ? 0 : -1}
              aria-current={index === active ? "true" : undefined}
              onFocus={event => { if (event.target.matches(":focus-visible")) setPaused(true); }}
              onClick={() => openDetails(index)}>
              <span className="gallery-photo">
                <Image src={image.src} alt="" fill sizes="(max-width: 760px) 76vw, (max-width: 1024px) 40vw, 28vw" draggable={false} />
              </span>
              <span className="gallery-title">{title}</span>
            </button>
          ))}
        </div>
        <div className="gallery-controls">
          <button type="button" className="gallery-nav" aria-label="Previous application" onClick={() => goTo(active - 1)}>Prev</button>
          <div className="gallery-pages">
            {applications.map(({ id, title }, i) => (
              <button key={id} type="button" aria-label={"Show " + title} aria-current={i === active ? "true" : undefined}
                onClick={() => goTo(i)} />
            ))}
          </div>
          <button type="button" className="gallery-nav" aria-label="Next application" onClick={() => goTo(active + 1)}>Next</button>
          <RotationControl label="application carousel" paused={paused} setPaused={setPaused} />
        </div>
      </div>
      <dialog className="application-dialog" ref={dialog} aria-labelledby="application-detail-title"
        onClose={() => setReading(false)} onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
        <div>
          <button type="button" className="dialog-dismiss" aria-label="Close application" onClick={() => dialog.current.close()}>×</button>
          <div className="dialog-photo">
            <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 700px) 94vw, 660px" />
          </div>
          <div className="dialog-copy">
            <h3 id="application-detail-title">{item.title}</h3>
            <p className="sector-text">{item.description} {siteDetails[item.id]}</p>
            <Link className="button challenge-action" href={"/contact?application=" + item.id + "#enquiry-title"}
              onNavigate={() => dialog.current.close()}>
              Discuss this application <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </dialog>
    </section>
  );
}
