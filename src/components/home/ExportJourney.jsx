"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ExportJourney.module.css";

const mapWidth = 1000;
const mapHeight = 500;
const indiaZoom = 4.3;
const indiaCenter = [719, 208];
const latitudeSpan = 145;
const terrainUrl = "/assets/export-earth.webp";
const cameraOffset = [
  mapWidth / 2 - indiaCenter[0] * indiaZoom,
  mapHeight / 2 - indiaCenter[1] * indiaZoom,
];

function project(lon, lat) {
  return [(lon + 180) * mapWidth / 360, (84 - lat) * mapHeight / latitudeSpan];
}

function indiaPosition([x, y]) {
  return [cameraOffset[0] + x * indiaZoom, cameraOffset[1] + y * indiaZoom];
}

const factory = project(72.76, 23.08);
const factoryInIndiaView = indiaPosition(factory);
const markets = [
  { name: "Australia", region: "Oceania", lon: 133.6, lat: -25.7, units: 240, projects: 12 },
  { name: "China", region: "East Asia", lon: 104.2, lat: 35.4, units: 480, projects: 22 },
  { name: "Saudi Arabia", region: "Middle East", lon: 45, lat: 24, units: 720, projects: 31 },
  { name: "Spain", region: "Europe", lon: -3.7, lat: 40.4, units: 185, projects: 9 },
  { name: "Poland", region: "Europe", lon: 19, lat: 52, units: 135, projects: 6 },
  { name: "Brazil", region: "South America", lon: -51.9, lat: -14, units: 360, projects: 16 },
  { name: "Chile", region: "South America", lon: -71, lat: -33.5, units: 145, projects: 7 },
].map(market => ({ ...market, point: project(market.lon, market.lat) }));

const formatter = new Intl.NumberFormat("en");
function place([x, y]) {
  const [introX, introY] = indiaPosition([x, y]);
  return {
    "--pin-x": `${100 * x / mapWidth}%`,
    "--pin-y": `${100 * y / mapHeight}%`,
    "--pin-shift-x": `${100 * (introX - x) / mapWidth}%`,
    "--pin-shift-y": `${100 * (introY - y) / mapHeight}%`,
  };
}

function routeTo([x, y]) {
  const [fromX, fromY] = factory;
  const curve = Math.min(245, Math.abs(x - fromX) * .34 + 44);
  const control = [(fromX + x) / 2, Math.min(fromY, y) - curve];
  return `M${fromX} ${fromY} Q${control[0]} ${control[1]} ${x} ${y}`;
}

function clamp(value) {
  return Math.min(1, Math.max(0, value));
}

function getScrollRange(range) {
  const { top, height } = range.getBoundingClientRect();
  return { top, distance: height - range.firstElementChild.getBoundingClientRect().height };
}

export default function ExportJourney() {
  const stageRef = useRef(null);
  const [world, setWorld] = useState(false);
  const [pinnedMarket, pinMarket] = useState(null);
  const [hoveredMarket, hoverMarket] = useState(null);
  const active = world ? hoveredMarket ?? pinnedMarket : null;

  useEffect(() => {
    const stage = stageRef.current;
    const range = stage.closest("#export-markets");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame;
    let anchorFrame;
    let layoutFrame;
    let progress;
    let previousTime;
    let atWorld = false;

    function render(now) {
      frame = undefined;
      const { top, distance } = getScrollRange(range);
      const target = motion.matches || distance <= 0 ? 1 : clamp(-top / distance);
      // Ease small wheel jumps without running an independent timeline.
      if (progress === target) return;
      const elapsed = Math.min(64, now - (previousTime ?? now));
      previousTime = now;
      if (progress == null || motion.matches || Math.abs(target - progress) < .001) {
        progress = target;
      } else {
        progress += (target - progress) * (1 - Math.exp(-elapsed / 55));
        requestRender();
      }

      const zoom = clamp(progress / .78);
      const camera = zoom * zoom * (3 - 2 * zoom);
      stage.style.setProperty("--export-camera-progress", camera);
      stage.style.setProperty("--journey-progress", progress);
      // Only re-render React when the market controls change state.
      const complete = progress >= .87;
      if (atWorld !== complete) {
        atWorld = complete;
        setWorld(complete);
        if (!complete) {
          hoverMarket(null);
          pinMarket(null);
        }
      }
    }

    function requestRender() {
      frame ??= window.requestAnimationFrame(render);
    }

    if (window.location.hash === "#export-markets") {
      // Wait for the carousel above to settle after hydration.
      anchorFrame = window.requestAnimationFrame(() => {
        layoutFrame = window.requestAnimationFrame(() => {
          if (window.location.hash === "#export-markets") {
            range.scrollIntoView({ block: "start", behavior: "instant" });
          }
        });
      });
    }

    const observer = new ResizeObserver(requestRender);
    observer.observe(range);
    window.addEventListener("scroll", requestRender, { passive: true });
    window.addEventListener("resize", requestRender);
    motion.addEventListener("change", requestRender);
    requestRender();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", requestRender);
      window.removeEventListener("resize", requestRender);
      motion.removeEventListener("change", requestRender);
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(anchorFrame);
      window.cancelAnimationFrame(layoutFrame);
    };
  }, []);

  function jumpToView() {
    const { top, distance } = getScrollRange(stageRef.current.closest("#export-markets"));
    window.scrollBy({ top: top + (world ? 0 : distance * .94), behavior: "smooth" });
  }

  function selectMarket(market) {
    hoverMarket(null);
    pinMarket(current => current === market ? null : market);
  }

  return (
    <figure className={styles.journey} data-view={world ? "world" : "india"} onKeyDown={event => {
      if (event.key === "Escape") {
        hoverMarket(null);
        pinMarket(null);
      }
    }}>
      <div className={styles.shell} data-reveal-section="">
        <header className={styles.heading} data-reveal="stagger">
          <h2 id="export-title">From Gujarat to the World</h2>
          <p>Follow the routes from our pump factory near Ahmedabad.</p>
        </header>
        <div className={styles.stage} ref={stageRef} tabIndex={-1}
          style={{
            "--camera-x": `${cameraOffset[0] / 10}%`,
            "--camera-y": `${cameraOffset[1] / 5}%`,
            "--camera-scale": indiaZoom,
            "--origin-x": `${factory[0] / 10}%`,
            "--origin-y": `${factory[1] / 5}%`,
            "--origin-shift-x": `${(factoryInIndiaView[0] - factory[0]) / 10}%`,
            "--origin-shift-y": `${(factoryInIndiaView[1] - factory[1]) / 5}%`,
          }}>
          <button className={styles.replay} type="button" onClick={jumpToView}>
            <span aria-hidden="true">{world ? "↻" : "↓"}</span> {world ? "Replay" : "View world map"}
          </button>
          <div className={styles.canvas} data-reveal-background="">
            <svg className={styles.map} viewBox="0 0 1000 500" aria-hidden="true">
              <g className={styles.camera}>
                <image className={styles.terrain} href={terrainUrl} y={-6 * mapHeight / latitudeSpan}
                  width={mapWidth} height={180 * mapHeight / latitudeSpan} preserveAspectRatio="none" />
                <g className={styles.connections}>
                  {markets.map((market, index) => (
                    <path key={market.name} d={routeTo(market.point)} pathLength={1}
                      data-active={active === market}
                      style={{ "--route-order": index }} />
                  ))}
                </g>
              </g>
            </svg>

            <div className={styles.origin}>
              <span className={styles.originMark} aria-hidden="true" />
              <span className={styles.originLabel}>Ahmedabad</span>
            </div>

            <div className={styles.pinLayer} inert={!world} aria-hidden={!world}>
              {markets.map((market, index) => (
                <button key={market.name} className={styles.pin} type="button"
                  aria-label={market.name} aria-controls="export-market-detail" aria-pressed={pinnedMarket === market}
                  data-active={active === market}
                  style={{ ...place(market.point), "--route-order": index }}
                  onPointerEnter={event => {
                    if (event.pointerType === "mouse") hoverMarket(market);
                  }}
                  onPointerLeave={() => hoverMarket(null)}
                  onFocus={event => {
                    if (event.currentTarget.matches(":focus-visible")) hoverMarket(market);
                  }}
                  onBlur={() => hoverMarket(null)}
                  onClick={() => selectMarket(market)}>
                  <span className={styles.pinMark} aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <aside id="export-market-detail" className={styles.detail} aria-live="polite"
          data-selected={Boolean(pinnedMarket)}>
          {active && (
            <>
              <div><p>{active.region}</p><h3>{active.name}</h3></div>
              <dl>
                <div><dt>Units supplied</dt><dd>{formatter.format(active.units)}</dd></div>
                <div><dt>Projects supported</dt><dd>{active.projects}</dd></div>
              </dl>
              {pinnedMarket && (
                <button type="button" className={styles.dismiss} aria-label="Close market details"
                  onClick={() => {
                    hoverMarket(null);
                    pinMarket(null);
                    stageRef.current.focus({ preventScroll: true });
                  }}>×</button>
              )}
            </>
          )}
        </aside>
      </div>
      <figcaption className={styles.note}>
        <span>Export locations and figures are illustrative.</span>
        <span>Terrain imagery by NASA Earth Observatory</span>
      </figcaption>
    </figure>
  );
}
