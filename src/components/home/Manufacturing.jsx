"use client";

import Image from "next/image";
import useSectionEffect from "@/components/shared/useSectionEffect";

function setupSection({ root, on }) {
  const manufacturing = root;
  const processButtons = [...manufacturing.querySelectorAll('.process-trigger')];
  const processImages = [...manufacturing.querySelectorAll('.process-image')];
  let currentProcess;

  function showProcess(id) {
    if (id === currentProcess) return;
    currentProcess = id;
    processButtons.forEach(button => {
      const active = button.dataset.process === id;
      button.closest('.process-row').classList.toggle('is-current', active);
      if (active) lastStage.set(button.closest('.process-group').dataset.processGroup, id);
      button.setAttribute('aria-expanded', String(active));
      document.getElementById(button.getAttribute('aria-controls')).setAttribute('aria-hidden', String(!active));
    });
    processImages.forEach(image => {
      const active = image.dataset.processImage === id;
      image.classList.toggle('is-current', active);
      image.setAttribute('aria-hidden', String(!active));
    });
  }


  const processFilters = manufacturing.querySelector('.process-filters');
  const categoryButtons = [...processFilters.querySelectorAll('.process-filter')];
  const processGroups = [...manufacturing.querySelectorAll('.process-group')];
  const lastStage = new Map();

  function selectProcessCategory(category) {
    for (const button of categoryButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.processCategory === category));
    }

    for (const group of processGroups) {
      const active = group.dataset.processGroup === category;
      group.hidden = !active;
      if (active) showProcess(lastStage.get(category) ?? group.querySelector('.process-trigger').dataset.process);
    }
  }

  manufacturing.classList.add('process-enhanced');
  processFilters.hidden = false;
  selectProcessCategory('pump');
  categoryButtons.forEach(button => {
    on(button, 'click', () => selectProcessCategory(button.dataset.processCategory));
  });
  processButtons.forEach(button => {
    on(button, 'click', () => showProcess(button.dataset.process));
    on(button, 'pointermove', event => {
      if (event.pointerType === 'mouse') showProcess(button.dataset.process);
    });
  });
}

export default function Manufacturing() {
  const sectionRef = useSectionEffect(setupSection);

  return (
    <section ref={sectionRef} className="manufacturing" id="manufacturing" aria-labelledby="manufacturing-title">
      <div className="manufacturing-inner">
        <header className="manufacturing-intro" data-reveal="stagger">
          <p className="manufacturing-eyebrow">Manufacturing &amp; Quality</p>
          <h2 id="manufacturing-title">INSIDE OUR PUMP FACILITY AND FOUNDRY</h2>
          <p>See how a borewell pump goes from assembly to testing, and how a cast component takes shape and is inspected before it leaves the foundry.</p>
        </header>
        <div className="process-layout" data-reveal="stagger">
          <figure className="process-visual">
            <div className="process-images">
              <Image className="process-image is-current" data-process-image="assembly" src="/assets/process-assembly.webp" alt="Technician assembling a stainless steel borewell pump on a workbench." decoding="async" width={1200} height={800} unoptimized />
              <Image className="process-image" data-process-image="testing" src="/assets/process-testing.webp" alt="Pump performance test bench with blue piping and a pressure gauge." aria-hidden="true" decoding="async" width={1200} height={800} unoptimized />
              <Image className="process-image" data-process-image="casting" src="/assets/process-casting.webp" alt="Molten metal being poured into a ceramic investment casting mould." aria-hidden="true" decoding="async" width={1200} height={800} unoptimized />
              <Image className="process-image" data-process-image="inspection" src="/assets/process-inspection.webp" alt="A technician measuring a cast valve body with calipers." aria-hidden="true" decoding="async" width={1200} height={800} unoptimized />
            </div>
            <figcaption>Illustrative manufacturing imagery.</figcaption>
          </figure>
          <div className="process-stages">
            <div className="process-filters" role="group" aria-label="Manufacturing process categories" hidden>
              <button className="process-filter" type="button" data-process-category="pump" aria-controls="process-pump" aria-pressed="true">Pumps &amp; Motors</button>
              <button className="process-filter" type="button" data-process-category="castings" aria-controls="process-castings" aria-pressed="false">Investment Casting</button>
            </div>
            <div className="process-group" id="process-pump" data-process-group="pump" role="group" aria-labelledby="process-group-1">
              <h3 id="process-group-1">Pump &amp; Motor Manufacturing</h3>
              <div className="process-row is-current">
                <h4>
                  <button className="process-trigger" type="button" id="process-assembly-trigger" data-process="assembly" aria-controls="process-assembly-description">
                    Assembly<span className="process-indicator" aria-hidden="true"></span>
                  </button>
                </h4>
                <div className="process-description" id="process-assembly-description">
                  <div className="process-description-inner"><p>Stainless steel borewell pumps and water-filled AC motors are assembled to the configuration specified for each model.</p></div>
                </div>
              </div>
              <div className="process-row">
                <h4>
                  <button className="process-trigger" type="button" id="process-testing-trigger" data-process="testing" aria-controls="process-testing-description">
                    Performance Testing<span className="process-indicator" aria-hidden="true"></span>
                  </button>
                </h4>
                <div className="process-description" id="process-testing-description">
                  <div className="process-description-inner"><p>The test bench shows how a pump performs against its specifications before it goes into service.</p></div>
                </div>
              </div>
            </div>
            <div className="process-group" id="process-castings" data-process-group="castings" role="group" aria-labelledby="process-group-2">
              <h3 id="process-group-2">Investment Casting</h3>
              <div className="process-row">
                <h4>
                  <button className="process-trigger" type="button" id="process-casting-trigger" data-process="casting" aria-controls="process-casting-description">
                    Casting<span className="process-indicator" aria-hidden="true"></span>
                  </button>
                </h4>
                <div className="process-description" id="process-casting-description">
                  <div className="process-description-inner"><p>A wax pattern defines the shape of the part. A ceramic shell forms the mould into which the metal is poured.</p></div>
                </div>
              </div>
              <div className="process-row">
                <h4>
                  <button className="process-trigger" type="button" id="process-inspection-trigger" data-process="inspection" aria-controls="process-inspection-description">
                    Final Inspection<span className="process-indicator" aria-hidden="true"></span>
                  </button>
                </h4>
                <div className="process-description" id="process-inspection-description">
                  <div className="process-description-inner"><p>Finished castings are checked against the requirements of the component before they go into a pump, valve, or other assembly.</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
