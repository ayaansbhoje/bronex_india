"use client";

import Image from "next/image";
import useSectionEffect from "@/components/shared/useSectionEffect";

const processImageClasses = `
  absolute inset-0 block w-full h-full object-cover opacity-0 invisible
  [transition:opacity_.36s_ease,visibility_0s_linear_.36s] [&.is-current]:z-1 [&.is-current]:opacity-100
  [&.is-current]:visible [&.is-current]:[transition-delay:0s] motion-safe:[transform:scale(1.035)]
  motion-safe:[transition:opacity_.55s_ease,transform_1s_var(--home-ease),visibility_0s_linear_.55s]
  motion-safe:[&.is-current]:transform-none motion-safe:[&.is-current]:[transition-delay:0s]
`;

const processFilterClasses = `
  min-h-[44px] py-[5px] px-[9px] [border:1px_solid_transparent] rounded-[6px] bg-transparent text-ink
  font-[750] leading-[1.2] cursor-pointer [&:hover]:border-clearwater-line aria-pressed:bg-clearwater
  aria-pressed:text-white [.manufacturing_&[aria-pressed=true]]:text-[color:white]
  [.manufacturing_&[aria-pressed=true]]:bg-bronex-blue
`;

const processGroupClasses = `
  [.process-group+&]:mt-[13px] [&_h3]:[margin:0_0_6px_13px] [&_h3]:text-clearwater
  [&_h3]:text-[length:.875rem] [&_h3]:font-[770] [&_h3]:tracking-[.025em] [.process-enhanced_&_h3]:hidden
`;

const processRowClasses = `
  [&_h4]:m-0 relative [border-top:1px_solid_#cbd9e2] [transition:background-color_.22s_ease]
  last:[border-bottom:1px_solid_#cbd9e2] [&.is-current]:bg-light-section [&.is-current::before]:absolute
  [&.is-current::before]:[inset:0_auto_0_0] [&.is-current::before]:w-[3px]
  [&.is-current::before]:bg-clearwater [&.is-current::before]:content-['']
`;

const processTriggerClasses = `
  flex items-center justify-between w-full min-h-[46px] py-[9px] px-[13px] gap-3.5 [border:0] bg-transparent
  text-[#203949] text-left text-[length:clamp(1.06rem,1.45vw,1.28rem)] font-[740] tracking-[-.026em]
  leading-[1.2] cursor-pointer focus-visible:relative focus-visible:z-1 focus-visible:outline-[#245c80]
  focus-visible:outline-offset-[-3px]
`;

const processIndicatorClasses = `
  relative [flex:0_0_16px] h-4 text-[#315e78] before:absolute before:top-[7px] before:left-0.5 before:w-3
  before:h-[1.5px] before:bg-current before:content-[''] after:absolute after:top-[7px] after:left-0.5
  after:w-3 after:h-[1.5px] after:bg-current after:content-[''] after:[transform:rotate(90deg)]
  after:[transition:transform_.22s_ease] [.process-row.is-current_&::after]:[transform:rotate(0deg)]
`;

const processDescriptionClasses = `
  grid grid-rows-[1fr] [.process-enhanced_&]:grid-rows-[0fr] [.process-enhanced_&]:opacity-0
  [.process-enhanced_&]:invisible
  [.process-enhanced_&]:[transition:grid-template-rows_.3s_ease,opacity_.22s_ease,visibility_0s_linear_.3s]
  [.process-enhanced_.process-row.is-current_&]:grid-rows-[1fr]
  [.process-enhanced_.process-row.is-current_&]:opacity-100
  [.process-enhanced_.process-row.is-current_&]:visible
  [.process-enhanced_.process-row.is-current_&]:[transition-delay:0s] [&_p]:[padding:0_16px_11px_13px]
  [&_p]:text-body-blue [&_p]:text-[length:.9375rem] [&_p]:leading-[1.42]
  motion-safe:[.process-enhanced_&]:[transition:grid-template-rows_.48s_var(--home-ease),opacity_.36s_ease,visibility_0s_linear_.48s]
  motion-safe:[.process-enhanced_.process-row.is-current_&]:[transition-delay:0s]
`;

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
    <section ref={sectionRef} className="
      manufacturing [--process-columns:repeat(2,minmax(0,1fr))] [--process-gap:clamp(26px,4.1vw,56px)]
      [padding:clamp(32px,3.4vw,50px)_clamp(18px,5vw,72px)] [border-top:1px_solid_#dce7ed] bg-white
      max-[771px]:[--process-columns:minmax(0,1fr)] max-[771px]:[--process-gap:19px]
      [&_:is(h2,h3,h4,.process-trigger,.process-filter)]:text-bronex-blue
    " id="manufacturing" aria-labelledby="manufacturing-title">
      <div className="manufacturing-inner max-w-[1060px] mx-auto">
        <header className="
          manufacturing-intro grid grid-cols-[var(--process-columns)] [align-items:start] gap-x-[var(--process-gap)]
          [&_h2]:text-[length:clamp(1.56rem,2.8vw,2.55rem)] [&_h2]:font-[780] [&_h2]:tracking-[-.04em]
          [&_h2]:leading-[1.09] [&_h2]:text-balance [&>p:last-child]:[justify-self:end]
          [&>p:last-child]:max-w-[28rem] [&>p:last-child]:mt-0.5 [&>p:last-child]:text-body-blue
          [&>p:last-child]:text-[length:1rem] [&>p:last-child]:italic [&>p:last-child]:leading-[1.48]
          [&>p:last-child]:text-right max-[771px]:[&_h2]:[text-wrap:initial]
          max-[771px]:[&>p:last-child]:[justify-self:start] max-[771px]:[&>p:last-child]:mt-[9px]
          max-[771px]:[&>p:last-child]:text-left
        " data-reveal="stagger">
          <p className="
            manufacturing-eyebrow [grid-column:1_/_-1] mb-[7px] text-clearwater text-[length:.8125rem] font-[780]
            tracking-[.1em] uppercase
          ">Manufacturing &amp; Quality</p>
          <h2 id="manufacturing-title">INSIDE OUR PUMP FACILITY AND FOUNDRY</h2>
          <p>See how a borewell pump goes from assembly to testing, and how a cast component takes shape and is inspected before it leaves the foundry.</p>
        </header>
        <div className="
          process-layout grid grid-cols-[var(--process-columns)] [align-items:start] gap-[var(--process-gap)]
          mt-[clamp(23px,3vw,40px)]
        " data-reveal="stagger">
          <figure className="
            process-visual [&_figcaption]:mt-[9px] [&_figcaption]:text-[#4b6474] [&_figcaption]:text-[length:.8125rem]
            [&_figcaption]:leading-[1.4]
          ">
            <div className="
              process-images relative overflow-hidden rounded-[var(--radius)] h-[clamp(285px,24vw,337px)] bg-[#142b3b]
              max-[771px]:h-auto max-[771px]:max-h-[300px] max-[771px]:aspect-[16_/_10]
            ">
              <Image className={`process-image is-current ${processImageClasses}`} data-process-image="assembly" src="/assets/process-assembly.webp" alt="Technician assembling a stainless steel borewell pump on a workbench." decoding="async" width={1200} height={800} unoptimized />
              <Image className={`process-image ${processImageClasses}`} data-process-image="testing" src="/assets/process-testing.webp" alt="Pump performance test bench with blue piping and a pressure gauge." aria-hidden="true" decoding="async" width={1200} height={800} unoptimized />
              <Image className={`process-image ${processImageClasses}`} data-process-image="casting" src="/assets/process-casting.webp" alt="Molten metal being poured into a ceramic investment casting mould." aria-hidden="true" decoding="async" width={1200} height={800} unoptimized />
              <Image className={`process-image ${processImageClasses}`} data-process-image="inspection" src="/assets/process-inspection.webp" alt="A technician measuring a cast valve body with calipers." aria-hidden="true" decoding="async" width={1200} height={800} unoptimized />
            </div>
            <figcaption>Illustrative manufacturing imagery.</figcaption>
          </figure>
          <div className="
            process-stages pt-2.5 [border-top:1px_solid_#cbd9e2] [.process-enhanced_&]:pt-0
            [.process-enhanced_&]:[border-top:0]
          ">
            <div className="
              process-filters grid grid-cols-2 gap-[5px] [margin:0_0_15px] p-1 [border:1px_solid_var(--clearwater-line)]
              rounded-[9px] bg-light-section
            " role="group" aria-label="Manufacturing process categories" hidden>
              <button className={`process-filter ${processFilterClasses}`} type="button" data-process-category="pump" aria-controls="process-pump" aria-pressed="true">Pumps &amp; Motors</button>
              <button className={`process-filter ${processFilterClasses}`} type="button" data-process-category="castings" aria-controls="process-castings" aria-pressed="false">Investment Casting</button>
            </div>
            <div className={`process-group ${processGroupClasses}`} id="process-pump" data-process-group="pump" role="group" aria-labelledby="process-group-1">
              <h3 id="process-group-1">Pump &amp; Motor Manufacturing</h3>
              <div className={`process-row is-current ${processRowClasses}`}>
                <h4>
                  <button className={`process-trigger ${processTriggerClasses}`} type="button" id="process-assembly-trigger" data-process="assembly" aria-controls="process-assembly-description">
                    Assembly<span className={`process-indicator ${processIndicatorClasses}`} aria-hidden="true"></span>
                  </button>
                </h4>
                <div className={`process-description ${processDescriptionClasses}`} id="process-assembly-description">
                  <div className="process-description-inner min-h-0 overflow-hidden"><p>Stainless steel borewell pumps and water-filled AC motors are assembled to the configuration specified for each model.</p></div>
                </div>
              </div>
              <div className={`process-row ${processRowClasses}`}>
                <h4>
                  <button className={`process-trigger ${processTriggerClasses}`} type="button" id="process-testing-trigger" data-process="testing" aria-controls="process-testing-description">
                    Performance Testing<span className={`process-indicator ${processIndicatorClasses}`} aria-hidden="true"></span>
                  </button>
                </h4>
                <div className={`process-description ${processDescriptionClasses}`} id="process-testing-description">
                  <div className="process-description-inner min-h-0 overflow-hidden"><p>The test bench shows how a pump performs against its specifications before it goes into service.</p></div>
                </div>
              </div>
            </div>
            <div className={`process-group ${processGroupClasses}`} id="process-castings" data-process-group="castings" role="group" aria-labelledby="process-group-2">
              <h3 id="process-group-2">Investment Casting</h3>
              <div className={`process-row ${processRowClasses}`}>
                <h4>
                  <button className={`process-trigger ${processTriggerClasses}`} type="button" id="process-casting-trigger" data-process="casting" aria-controls="process-casting-description">
                    Casting<span className={`process-indicator ${processIndicatorClasses}`} aria-hidden="true"></span>
                  </button>
                </h4>
                <div className={`process-description ${processDescriptionClasses}`} id="process-casting-description">
                  <div className="process-description-inner min-h-0 overflow-hidden"><p>A wax pattern defines the shape of the part. A ceramic shell forms the mould into which the metal is poured.</p></div>
                </div>
              </div>
              <div className={`process-row ${processRowClasses}`}>
                <h4>
                  <button className={`process-trigger ${processTriggerClasses}`} type="button" id="process-inspection-trigger" data-process="inspection" aria-controls="process-inspection-description">
                    Final Inspection<span className={`process-indicator ${processIndicatorClasses}`} aria-hidden="true"></span>
                  </button>
                </h4>
                <div className={`process-description ${processDescriptionClasses}`} id="process-inspection-description">
                  <div className="process-description-inner min-h-0 overflow-hidden"><p>Finished castings are checked against the requirements of the component before they go into a pump, valve, or other assembly.</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
