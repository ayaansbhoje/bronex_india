"use client";

import { useEffect, useRef, useState } from "react";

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
    <figure className="
      export-journey [--map-inset:max(clamp(18px,4vw,60px),calc((100%_-_1320px)_/_2))]
      [--map-content-inset:calc(var(--edge)_+_var(--product-border-width)_+_var(--product-pad))] m-0
      [&_button:focus-visible]:[outline:2px_solid_#b6e5ff] [&_button:focus-visible]:outline-offset-[2px]
    " data-view={world ? "world" : "india"} onKeyDown={event => {
      if (event.key === "Escape") {
        hoverMarket(null);
        pinMarket(null);
      }
    }}>
      <div className="export-shell relative isolate bg-[#0a203c]" data-reveal-section="">
        <header className="
          export-heading absolute z-1 [inset:clamp(98px,13svh,145px)_auto_auto_var(--map-content-inset)]
          max-w-[min(45vw,550px)] text-white [text-shadow:0_2px_10px_#051524ad] pointer-events-none
          [&_h2]:max-w-[12ch] [&_h2]:text-[length:clamp(2.2rem,min(4.65vw,8svh),4.75rem)] [&_h2]:font-[775]
          [&_h2]:leading-[1.02] [&_h2]:tracking-[-.045em] [&_h2]:text-balance [&_p]:max-w-[32ch] [&_p]:mt-[13px]
          [&_p]:text-[#eef6ff] [&_p]:text-[length:clamp(1rem,1.26vw,1.2rem)] [&_p]:leading-[1.53]
          max-[701px]:relative max-[701px]:inset-auto max-[701px]:max-w-none
          max-[701px]:[padding:90px_var(--map-content-inset)_20px]
          max-[701px]:[background:linear-gradient(145deg,#112a4b,#0a203c)] max-[701px]:[&_h2]:max-w-[17ch]
          max-[701px]:[&_h2]:text-[length:clamp(1.85rem,7.8vw,2.9rem)] max-[701px]:[&_p]:mt-2
        " data-reveal="stagger">
          <h2 id="export-title">From Gujarat to the World</h2>
          <p>Follow the routes from our pump factory near Ahmedabad.</p>
        </header>
        <div className="
          export-stage [--export-camera-progress:0] [--journey-progress:0] [--map-height:min(100svh,65vw)] relative
          isolate [block-size:var(--map-height)] overflow-hidden bg-[#0a203c] after:absolute after:z-0 after:inset-0
          after:content-[''] after:pointer-events-none
          after:[background:radial-gradient(ellipse_55%_65%_at_6%_9%,#071729d9_0%,#071a3173_45%,transparent_100%)]
          max-[701px]:[--map-height:min(75vw,55svh)] max-[701px]:after:hidden
          motion-reduce:[--export-camera-progress:1] motion-reduce:[--journey-progress:1]
        " ref={stageRef} tabIndex={-1}
          style={{
            "--camera-x": `${cameraOffset[0] / 10}%`,
            "--camera-y": `${cameraOffset[1] / 5}%`,
            "--camera-scale": indiaZoom,
            "--origin-x": `${factory[0] / 10}%`,
            "--origin-y": `${factory[1] / 5}%`,
            "--origin-shift-x": `${(factoryInIndiaView[0] - factory[0]) / 10}%`,
            "--origin-shift-y": `${(factoryInIndiaView[1] - factory[1]) / 5}%`,
          }}>
          <button className="
            export-replay absolute z-3 bottom-[clamp(14px,2.7vw,35px)] left-[var(--map-content-inset)] inline-flex
            items-center gap-[7px] min-h-[44px] py-1.5 px-[13px] [border:1px_solid_#c0ddfa75] rounded-[7px]
            bg-[#10263fd9] text-[#f4f9ff] text-[length:.86rem] font-bold cursor-pointer [&:hover]:bg-[#234975]
            max-[701px]:left-[50%] max-[701px]:[translate:-50%_0] max-[701px]:bottom-[9px] motion-reduce:hidden
          " type="button" onClick={jumpToView}>
            <span aria-hidden="true">{world ? "↻" : "↓"}</span> {world ? "Replay" : "View world map"}
          </button>
          <div className="
            export-canvas absolute top-[50%]
            left-[calc(50%_-_max(0px,var(--map-height)_*_.81_-_50vw)_*_var(--export-camera-progress))]
            [translate:-50%_-50%] w-[max(100%,calc(var(--map-height)_*_2))] aspect-[2]
            [@media(min-width:701px)_and_(max-height:520px)]:top-[max(50%,calc(88px_+_14vw))]
          " data-reveal-background="">
            <svg className="export-map absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 500" aria-hidden="true">
              <g className="
                export-camera [--current-scale:calc(1_+_(var(--camera-scale)_-_1)_*_(1_-_var(--export-camera-progress)))]
                [transform-box:view-box] [transform-origin:0_0]
                [transform:translate(calc(var(--camera-x)_*_(1_-_var(--export-camera-progress))),calc(var(--camera-y)_*_(1_-_var(--export-camera-progress))))_scale(var(--current-scale))]
              ">
                <image className="export-terrain [filter:saturate(.84)_brightness(1.15)]" href={terrainUrl} y={-6 * mapHeight / latitudeSpan}
                  width={mapWidth} height={180 * mapHeight / latitudeSpan} preserveAspectRatio="none" />
                <g className="
                  export-connections [&_path]:[fill:none] [&_path]:[stroke:#b6e4ff] [&_path]:[--route-weight:1.5]
                  [&_path]:[stroke-width:calc(var(--route-weight)_/_var(--current-scale))] [&_path]:[stroke-linecap:round]
                  [&_path]:[--draw:clamp(0,(var(--journey-progress)_-_.24_-_.035_*_var(--route-order))_/_.35,1)]
                  [&_path]:[stroke-dasharray:1_1] [&_path]:[stroke-dashoffset:calc(1_-_var(--draw))]
                  [&_path]:opacity-[min(.7,var(--draw)_*_4)] [&_path[data-active=true]]:opacity-100
                  [&_path[data-active=true]]:[--route-weight:2.65] max-[701px]:[&_path]:[--route-weight:2.4]
                ">
                  {markets.map((market, index) => (
                    <path key={market.name} d={routeTo(market.point)} pathLength={1}
                      data-active={active === market}
                      style={{ "--route-order": index }} />
                  ))}
                </g>
              </g>
            </svg>

            <div className="
              export-origin absolute [translate:-50%_-50%] grid place-items-center z-2 w-5.5 h-5.5 pointer-events-none
              left-[calc(var(--origin-x)_+_var(--origin-shift-x)_*_(1_-_var(--export-camera-progress)))]
              top-[calc(var(--origin-y)_+_var(--origin-shift-y)_*_(1_-_var(--export-camera-progress)))]
            ">
              <span className="
                export-origin-mark w-[13px] h-[13px] [border:2px_solid_#fff] rounded-[50%] bg-[#63b9ff]
                shadow-[0_0_0_5px_#7fc9ff50,0_0_18px_#9ed6ff]
              " aria-hidden="true" />
              <span className="
                export-origin-label absolute top-[calc(100%_+_4px)] left-[50%] [translate:-50%_0] py-1 px-2
                [border:1px_solid_#a2d3ff69] rounded-[5px] bg-[#11294dec] text-[#f6fbff] whitespace-nowrap
                text-[length:clamp(.7rem,1.15vw,.93rem)] font-[735]
              ">Ahmedabad</span>
            </div>

            <div className="export-pin-layer absolute inset-0 w-full h-full pointer-events-none z-1" inert={!world} aria-hidden={!world}>
              {markets.map((market, index) => (
                <button key={market.name} className="
                  export-pin absolute [translate:-50%_-50%] grid place-items-center
                  left-[calc(var(--pin-x)_+_var(--pin-shift-x)_*_(1_-_var(--export-camera-progress)))]
                  top-[calc(var(--pin-y)_+_var(--pin-shift-y)_*_(1_-_var(--export-camera-progress)))] w-9.5 h-9.5 p-0
                  [border:0] rounded-[50%] bg-transparent cursor-pointer
                  [--reveal:clamp(0,(var(--journey-progress)_-_.59_-_.035_*_var(--route-order))_/_.07,1)]
                  opacity-[var(--reveal)] [scale:calc(.72_+_var(--reveal)_*_.28)] pointer-events-none
                  [.export-journey[data-view=world]_&]:pointer-events-auto [.export-journey_&:focus-visible]:z-3
                  [.export-journey_&:focus-visible]:outline-[#c6eaff] max-[701px]:w-8.5 max-[701px]:h-8.5
                " type="button"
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
                  <span className="
                    export-pin-mark w-[11px] h-[11px] [border:1.5px_solid_#f4fbff] rounded-[50%] bg-[#73bfff]
                    shadow-[0_0_0_2px_#203857ba,0_0_12px_#8dcbff] [transition:scale_.18s_ease]
                    [.export-pin[data-active=true]_&]:[scale:1.45] [.export-pin:focus-visible_&]:[scale:1.45]
                    motion-reduce:transition-none
                  " aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <aside id="export-market-detail" className="
          export-detail absolute z-4 right-[var(--map-inset)] bottom-[clamp(14px,2.7vw,35px)] flex flex-wrap
          items-center [gap:10px_22px] max-w-[calc(100%_-_2_*_var(--map-inset))] py-3 px-4
          [border:1px_solid_#a2d3ff6b] rounded-[9px] bg-[#10263fed] text-[#f6fbff] pointer-events-none [&:empty]:p-0
          [&:empty]:[border:0] [&[data-selected=true]]:pointer-events-auto [&_p]:text-[#cee3fa]
          [&_p]:text-[length:.79rem] [&_h3]:text-[length:1.22rem] [&_h3]:leading-[1.2] [&_dl]:flex [&_dl]:flex-wrap
          [&_dl]:[gap:3px_14px] [&_dl]:m-0 [&_dt]:text-[#d7e9fc] [&_dt]:text-[length:.77rem] [&_dd]:m-0
          [&_dd]:text-[length:1rem] [&_dd]:font-[750] max-[701px]:relative max-[701px]:inset-auto
          max-[701px]:max-w-none max-[701px]:[border-width:1px_0_0] max-[701px]:rounded-none
          max-[701px]:px-[var(--map-inset)]
        " aria-live="polite"
          data-selected={Boolean(pinnedMarket)}>
          {active && (
            <>
              <div><p>{active.region}</p><h3>{active.name}</h3></div>
              <dl>
                <div><dt>Units supplied</dt><dd>{formatter.format(active.units)}</dd></div>
                <div><dt>Projects supported</dt><dd>{active.projects}</dd></div>
              </dl>
              {pinnedMarket && (
                <button type="button" className="
                  export-dismiss grid place-items-center w-9.5 h-9.5 [border:1px_solid_#a2d3ff78] rounded-[6px]
                  bg-transparent text-white text-[length:1.2rem] cursor-pointer max-[701px]:ml-auto
                " aria-label="Close market details"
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
      <figcaption className="
        export-note flex flex-wrap justify-between [gap:3px_16px] [padding:9px_var(--map-inset)_0] text-[#3d5772]
        text-[length:.8rem]
      ">
        <span>Export locations and figures are illustrative.</span>
        <span>Terrain imagery by NASA Earth Observatory</span>
      </figcaption>
    </figure>
  );
}
