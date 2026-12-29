"use client";

import useSectionEffect from "@/components/shared/useSectionEffect";
import PumpBlueprint from "./PumpBlueprint";

const parts = [
  ["Intake screen", "A perforated sleeve keeps larger debris out as water enters."],
  ["Impeller stages", "Each stage adds pressure to lift water from deeper borewells."],
  ["Discharge outlet", "The threaded outlet connects the last stage to the delivery pipe."],
];

function ease(t) {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}

function setup({ root, frame, on, createObserver, reducedMotion, onCleanup }) {
  const stage = root.firstElementChild;
  const canvas = root.querySelector("canvas");
  const axis = root.querySelector("[data-axis]");
  const dial = axis.querySelector("[data-dial]");
  const profile = axis.querySelector("[data-profile]");
  const guides = axis.querySelector("[data-guides]");
  const shaft = profile.querySelector("[data-shaft]");
  const sections = Array.from(profile.querySelectorAll("[data-shift]"), node => ({
    node, wheel: node.dataset.part === "wheel", start: Number(node.dataset.start), shift: Number(node.dataset.shift),
  }));
  const controls = root.querySelectorAll("button");
  const compact = window.matchMedia("(max-width: 760px), (max-aspect-ratio: 1/1)");
  let model, pending, previousTime, manual = 1, current, disposed = false;
  let visible = false;
  let dirty = true;

  function schedule() {
    if (visible && !pending) pending = frame(update);
  }

  function update(time) {
    pending = null;
    if (!visible) return;
    const travel = root.offsetHeight - stage.offsetHeight;
    const target = travel > 0 ? Math.min(1, Math.max(0, -root.getBoundingClientRect().top / travel)) : manual;
    if (!dirty && current === target) return;
    dirty = false;
    if (current == null || !travel || Math.abs(current - target) < .001) {
      current = target;
    } else {
      const dt = Math.min(48, time - previousTime);
      current += (target - current) * (1 - Math.exp(-dt / 75));
      schedule();
    }
    previousTime = time;

    const spin = ease(current / .78);
    const open = ease((current - .15) / .67);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const small = compact.matches;
    // Keep the intake and outlet inside the drawing on wide, shallow screens.
    const span = Math.min(w * (small ? .70 : .564), 2.84 * h);
    const rise = Math.min(h * (small ? .63 : .58), .89 * h - span * .2);
    const dx = span + (.796 * w - span) * spin;
    const dy = rise + ((small ? .28 : .23) * h - rise) * spin;
    const x = w * (small ? .5 : .59 - .09 * spin);
    const y = h * (small ? .535 - .035 * spin : .499 + .018 * spin);
    const length = Math.hypot(dx, dy);
    const angle = Math.atan2(dy, dx);
    const wipe = ease((current - .23) / .53);

    if (model && (wipe < 1 || !stage.dataset.ready)) {
      model.draw({ w, h, x, y, length, angle, open, progress: current });
    }
    if (wipe > 0) {
      axis.ownerSVGElement.setAttribute("viewBox", `0 0 ${w} ${h}`);
      const scale = length / (1160 + 1150 * open);
      const crossScale = 1 + open * (small ? .46 : .24);
      const radius = Math.min(small ? 1.42 : 1.12, .26 * h / (345 * scale));
      dial.setAttribute("transform", `translate(230 0) scale(${radius})`);
      axis.setAttribute("transform", `translate(${x} ${y}) rotate(${-angle * 180 / Math.PI}) scale(${scale}) translate(42 0)`);
      profile.setAttribute("transform", `scale(1 ${crossScale})`);
      guides.setAttribute("opacity", .72 * ease((open - .8) / .2));
      profile.setAttribute("stroke-width", Math.max(2, .75 / scale));
      shaft.setAttribute("transform", `scale(${(740 + 1150 * open) / 1915} 1)`);
      for (const {node, start, shift, wheel} of sections) {
        // The rotor first emerges from the casing, then moves along the shaft.
        const offset = wheel ? 99 * (1 - open) : 0;
        if (wheel) node.setAttribute("opacity", ease((open - .26) / .14));
        node.setAttribute("transform", `translate(${start + shift * open + offset} 0)`);
      }
    }

    if (model && !stage.dataset.ready) stage.dataset.ready = "true";
    stage.style.setProperty("--wipe", wipe * 100 + "%");
    stage.style.setProperty("--progress", current);
    stage.style.setProperty("--labels", ease((current - .68) / .17));
    stage.style.setProperty("--hint", 1 - ease(current / .22));
    stage.style.setProperty("--detail", ease((current - .26) / .25));
    controls[0].setAttribute("aria-pressed", String(current < .5));
    controls[1].setAttribute("aria-pressed", String(current >= .5));
  }

  function resize() {
    dirty = true;
    schedule();
  }
  async function load() {
    try {
      const { createPump } = await import("./pumpModel");
      if (disposed) return;
      if (!canvas.getContext("webgl2", { alpha: true, antialias: true })) return;
      const logo = new Image();
      logo.src = "/assets/bronex-logo.png";
      const mark = await logo.decode().then(() => logo, () => null);
      if (disposed) return;
      model = createPump(canvas, mark);
      resize();
    } catch {
      // Keep the CSS wipe between the two rendered views if 3D is unavailable.
      model = null;
    }
  }

  const observer = createObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
  }, { rootMargin: "100px 0px" });
  observer.observe(root);
  const preload = createObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    preload.disconnect();
    load();
  }, { rootMargin: "85% 0px" });
  preload.observe(root);

  const size = new ResizeObserver(resize);
  size.observe(canvas);
  size.observe(root);
  on(canvas, "webglcontextlost", () => {
    delete stage.dataset.ready;
    model?.dispose();
    model = null;
  });
  on(window, "scroll", schedule, { passive: true });
  on(compact, "change", resize);
  on(reducedMotion, "change", resize);
  controls.forEach((button, index) => {
    on(button, "click", () => {
      const travel = root.offsetHeight - stage.offsetHeight;
      if (travel > 0) {
        window.scrollBy({ top: root.getBoundingClientRect().top + index * travel * .94, behavior: "smooth" });
      } else {
        manual = index;
        schedule();
      }
    });
  });
  onCleanup(() => {
    disposed = true;
    model?.dispose();
    size.disconnect();
  });
}

export default function PumpExplorer() {
  const ref = useSectionEffect(setup);
  return (
    <section id="inside-the-pump" className="
      pump-explorer [--gutter:calc(var(--edge)_+_var(--product-border-width)_+_var(--product-pad))]
      mb-[clamp(38px,4vw,65px)] text-[#f7fbff]
      [@media(prefers-reduced-motion:no-preference)_and_(min-height:640px)_and_(scripting:enabled)]:after:content-['']
      [@media(prefers-reduced-motion:no-preference)_and_(min-height:640px)_and_(scripting:enabled)]:after:block
      [@media(prefers-reduced-motion:no-preference)_and_(min-height:640px)_and_(scripting:enabled)]:after:h-[clamp(820px,135svh,1550px)]
    " ref={ref} aria-labelledby="pump-title">
      <div className="
        pump-stage [--wipe:100%] [--progress:1] [--detail:1] [--labels:1] [--hint:0] relative isolate
        h-[max(100svh,640px)] overflow-clip
        [background:radial-gradient(ellipse_at_64%_48%,#315374,#142f4d_48%,#0b2038_90%)]
        [&:not([data-ready])_.pump-drawing::before]:absolute [&:not([data-ready])_.pump-drawing::before]:inset-0
        [&:not([data-ready])_.pump-drawing::before]:block [&:not([data-ready])_.pump-drawing::before]:w-full
        [&:not([data-ready])_.pump-drawing::before]:h-full
        [&:not([data-ready])_.pump-drawing::before]:[clip-path:inset(-20%_var(--wipe)_-25%_0)]
        [&:not([data-ready])_.pump-drawing::before]:content-['']
        [&:not([data-ready])_.pump-drawing::before]:[background:url('/assets/pump-assembled.webp')_center_/_100%_100%_no-repeat]
        [@media(max-width:760px),(max-aspect-ratio:1/1)]:h-[max(100svh,640px)]
        [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&:not([data-ready])_.pump-drawing::before]:[background-image:url('/assets/pump-assembled-mobile.webp')]
        [@media(prefers-reduced-motion:no-preference)_and_(min-height:640px)_and_(scripting:enabled)]:[.pump-explorer_&]:sticky
        [@media(prefers-reduced-motion:no-preference)_and_(min-height:640px)_and_(scripting:enabled)]:[.pump-explorer_&]:top-0
      " data-reveal-section="">
        <div className="
          pump-blueprint absolute inset-0 z-[-1] bg-[#0b508b]
          [background-image:radial-gradient(circle,#9edcff33_.8px,transparent_1px),linear-gradient(#9ed6ff0c_1px,transparent_1px),linear-gradient(90deg,#9ed6ff0c_1px,transparent_1px),radial-gradient(ellipse_at_62%_47%,#146bae,#094a86_62%,#083368)]
          [background-size:20px_20px,100px_100px,100px_100px,cover] [background-position:center]
          [clip-path:inset(0_0_0_calc(100%_-_var(--wipe)))]
        " aria-hidden="true" />
        <div className="
          pump-copy absolute left-[var(--gutter)] top-[max(106px,13%,min(6.4vw,125px))] z-1 [&_h2]:uppercase
          [&_h2]:font-[775] [&_h2]:tracking-[-.052em] [&_h2]:leading-[1.035]
          [&_h2]:text-[length:clamp(36px,min(4.15vw,7svh),84px)] [&_p_span]:[grid-area:1_/_1]
          [&_p_span]:opacity-[max(0,2_*_var(--detail)_-_1)]
          [&_p_span:first-child]:opacity-[max(0,1_-_2_*_var(--detail))] [&_p]:grid [&_p]:max-w-[min(38vw,49ch)]
          [&_p]:mt-[clamp(12px,1.2vw,22px)] [&_p]:text-[#e0edff]
          [&_p]:text-[length:clamp(15px,min(1.32vw,2.28svh),22px)] [&_p]:leading-[1.5]
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:top-[max(82px,10%)]
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:right-[var(--gutter)]
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_h2]:text-[length:clamp(29px,min(8.3vw,4.2svh),54px)]
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_p]:mt-2.5
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_p]:max-w-[48ch]
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_p]:text-[length:clamp(14px,1.85svh,19px)]
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_p]:leading-[1.4]
          [@media(max-width:760px)_and_(max-height:765px)]:[&_h2]:text-[length:27px]
          [@media(max-width:760px)_and_(max-height:765px)]:[&_p]:mt-[7px]
          [@media(max-width:760px)_and_(max-height:765px)]:[&_p]:text-[length:13px]
        " data-reveal="stagger">
          <h2 id="pump-title">Inside a Bronex<br />borewell pump</h2>
          <p>
            <span>We build stainless steel pumps for 4″, 6″ and 8″ borewells, with 50 Hz and 60 Hz options.</span>
            <span>We assemble pumps in-house and check their performance against each model’s specifications.</span>
          </p>
        </div>
        <div className="
          pump-drawing absolute [inset:8%_0_4%] pointer-events-none [&_canvas]:absolute [&_canvas]:inset-0
          [&_canvas]:block [&_canvas]:w-full [&_canvas]:h-full [&_canvas]:[clip-path:inset(-20%_var(--wipe)_-25%_0)]
          [&_canvas]:[filter:drop-shadow(0_18px_16px_#02142e65)]
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:[inset:29%_0_40%]
          [@media(max-width:760px)_and_(max-height:765px)]:[inset:30%_0_42%]
        ">
          <canvas aria-hidden="true" />
          <PumpBlueprint className="
            pump-section-view absolute inset-0 block w-full h-full [clip-path:inset(0_0_0_calc(100%_-_var(--wipe)))]
            overflow-visible
          " />
          <div className="
            pump-leaders absolute inset-0 opacity-[var(--labels)] [&_span]:absolute [&_span]:left-[14.5%]
            [&_span]:top-[62%] [&_span]:w-px [&_span]:h-[16%] [&_span]:bg-[#a0deff] [&_span]:text-[length:0]
            [&_span]:shadow-[0_0_3px_#17456e] [&_span]:text-[#96d7ff] [&_span]:[font-family:ui-monospace,monospace]
            [&_span:nth-child(2)]:top-[53%] [&_span:nth-child(2)]:left-[46.9%] [&_span:nth-child(2)]:h-[25%]
            [&_span:nth-child(3)]:top-[41%] [&_span:nth-child(3)]:left-[86.2%] [&_span:nth-child(3)]:h-[37%]
            [&_span::before]:content-[''] [&_span::before]:block [&_span::before]:w-2.5 [&_span::before]:h-2.5
            [&_span::before]:rounded-[50%] [&_span::before]:[border:2px_solid_white] [&_span::before]:bg-[#187ac6]
            [&_span::before]:shadow-[0_0_0_5px_#71c4ff61,0_0_5px_#194671]
            [&_span::before]:[transform:translate(-45%,-50%)]
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span]:[background:linear-gradient(#a0deff,#a0deff)_top_center_/_1px_62%_no-repeat]
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span]:w-8
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span]:h-[31%]
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span]:[transform:translateX(-50%)]
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span]:flex
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span]:items-end
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span]:justify-center
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span]:shadow-none
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span]:text-[length:13px]
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span:nth-child(2)]:[background:linear-gradient(#a0deff,#a0deff)_top_center_/_1px_62%_no-repeat]
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span:nth-child(2)]:w-8
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span:nth-child(2)]:h-[31%]
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span:nth-child(2)]:[transform:translateX(-50%)]
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span:nth-child(2)]:flex
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span:nth-child(2)]:items-end
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span:nth-child(2)]:justify-center
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span:nth-child(2)]:shadow-none
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span:nth-child(2)]:text-[length:13px]
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span:nth-child(3)]:[background:linear-gradient(#a0deff,#a0deff)_top_center_/_1px_62%_no-repeat]
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span:nth-child(3)]:w-8
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span:nth-child(3)]:h-[31%]
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span:nth-child(3)]:[transform:translateX(-50%)]
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span:nth-child(3)]:flex
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span:nth-child(3)]:items-end
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span:nth-child(3)]:justify-center
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span:nth-child(3)]:shadow-none
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span:nth-child(3)]:text-[length:13px]
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span::before]:absolute
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span::before]:top-0
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span::before]:left-[50%]
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span::before]:w-2
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span::before]:h-2
          " aria-hidden="true">
            {parts.map(([name], i) => <span key={name}>0{i + 1}</span>)}
          </div>
        </div>
        <div className="
          pump-notes absolute left-[var(--gutter)] right-[var(--gutter)] grid grid-cols-3 gap-[5.5vw] top-[76.64%]
          opacity-[var(--labels)] [transform:translateY(calc((1_-_var(--labels))_*_9px))] pointer-events-none
          [&>div]:[border-top:1px_solid_#a0deffb0] [&>div]:pt-[clamp(9px,1.5svh,18px)] [&_h3]:flex
          [&_h3]:gap-[.68em] [&_h3]:items-baseline [&_h3]:text-[length:clamp(18px,min(1.68vw,2.7svh),30px)]
          [&_h3]:tracking-[-.034em] [&_h3]:leading-[1.25] [&_span]:text-[#96d7ff]
          [&_span]:[font-family:ui-monospace,monospace] [&_span]:text-[length:.7em] [&_span]:tracking-[.04em]
          [&_p]:text-[#dfedff] [&_p]:mt-[.4em] [&_p]:text-[length:clamp(14px,min(1.12vw,1.85svh),20px)]
          [&_p]:leading-[1.42] [@media(max-width:760px),(max-aspect-ratio:1/1)]:top-[59%]
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:grid-cols-[1fr]
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:gap-[1.25svh]
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&>div]:pt-0
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&>div]:[border:0]
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_h3]:text-[length:clamp(16px,2.1svh,24px)]
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_h3]:gap-2.5
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span]:w-[2ch]
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_p]:pl-[calc(1.4em_+_10px)]
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_p]:mt-[3px]
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_p]:text-[length:clamp(13px,1.72svh,18px)]
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_p]:leading-[1.36]
          [@media(max-width:760px)_and_(max-height:765px)]:top-[58%]
          [@media(max-width:760px)_and_(max-height:765px)]:gap-2
          [@media(max-width:760px)_and_(max-height:765px)]:[&_p]:pl-0
          [@media(max-width:760px)_and_(max-height:765px)]:[&_p]:text-[length:13px]
          [@media(max-width:760px)_and_(max-height:765px)]:[&_p]:mt-0.5
        ">
          {parts.map(([name, description], i) => (
            <div key={name}>
              <h3><span>0{i + 1}</span>{name}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
        <div className="
          pump-hint absolute left-[var(--gutter)] opacity-[var(--hint)] text-[length:clamp(14px,1.08vw,18px)]
          bottom-[13%] flex gap-2.5 items-center [&_span]:text-[length:1.5em] [&_span]:text-[#8acaff]
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:bottom-[24%]
          [@media(prefers-reduced-motion:reduce),(max-height:639px)]:hidden [@media(scripting:none)]:hidden
        " aria-hidden="true"><span>↓</span> Scroll to see inside</div>
        <div className="
          pump-bottom absolute left-[var(--gutter)] bottom-[2.4%] right-[var(--gutter)] flex justify-between
          items-center [&_small]:text-[length:13px] [&_small]:text-[#c4d9ef]
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:flex-col
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:gap-0.5
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:bottom-[2%]
          [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_small]:text-[length:11px]
          [@media(max-width:760px)_and_(max-height:765px)]:bottom-[1%]
        ">
          <div className="
            pump-controls flex items-center gap-[15px] [&_button]:[border:0] [&_button]:[background:none]
            [&_button]:text-[#bfd3ec] [&_button]:py-2.5 [&_button]:px-0
            [&_button]:text-[length:clamp(14px,1.04vw,17px)] [&_button]:font-[650] [&_button]:cursor-pointer
            [&_button[aria-pressed=true]]:text-[color:white] [&_button:hover]:text-[color:white]
            [&_span]:w-[clamp(76px,10vw,185px)] [&_span]:h-0.5 [&_span]:bg-[#bbdafe65] [&_span::before]:content-['']
            [&_span::before]:block [&_span::before]:h-full [&_span::before]:bg-[#89cdff] [&_span::before]:origin-left
            [&_span::before]:[transform:scaleX(var(--progress))]
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:w-full
            [@media(max-width:760px),(max-aspect-ratio:1/1)]:[&_span]:flex-1 [@media(scripting:none)]:hidden
          " role="group" aria-label="Pump view">
            <button type="button">Assembled</button>
            <span aria-hidden="true" />
            <button type="button">Exploded view</button>
          </div>
          <small>Illustrative assembly</small>
        </div>
      </div>
    </section>
  );
}
