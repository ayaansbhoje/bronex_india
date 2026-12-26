"use client";

import useSectionEffect from "@/components/shared/useSectionEffect";
import PumpBlueprint from "./PumpBlueprint";
import styles from "./PumpExplorer.module.css";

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
    <section id="inside-the-pump" className={styles.explorer} ref={ref} aria-labelledby="pump-title">
      <div className={styles.stage} data-reveal-section="">
        <div className={styles.blueprint} aria-hidden="true" />
        <div className={styles.copy} data-reveal="stagger">
          <h2 id="pump-title">Inside a Bronex<br />borewell pump</h2>
          <p>
            <span>We build stainless steel pumps for 4″, 6″ and 8″ borewells, with 50 Hz and 60 Hz options.</span>
            <span>We assemble pumps in-house and check their performance against each model’s specifications.</span>
          </p>
        </div>
        <div className={styles.drawing}>
          <canvas aria-hidden="true" />
          <PumpBlueprint className={styles.sectionView} />
          <div className={styles.leaders} aria-hidden="true">
            {parts.map(([name], i) => <span key={name}>0{i + 1}</span>)}
          </div>
        </div>
        <div className={styles.notes}>
          {parts.map(([name, description], i) => (
            <div key={name}>
              <h3><span>0{i + 1}</span>{name}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
        <div className={styles.hint} aria-hidden="true"><span>↓</span> Scroll to see inside</div>
        <div className={styles.bottom}>
          <div className={styles.controls} role="group" aria-label="Pump view">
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
