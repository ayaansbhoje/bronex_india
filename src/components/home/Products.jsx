"use client";

import Image from "next/image";
import Link from "next/link";
import useSectionEffect from "@/components/shared/useSectionEffect";

const productChoiceClasses = `
  flex flex-col min-w-0 [.products.is-exploring_&:not(.is-active)_.product-control]:text-[#f0f8ff]
  [.products.is-exploring_&:not(.is-active)_.product-control]:border-[#7d98c4]
  [.products.is-exploring_&:not(.is-active)_.product-control]:bg-[#263f68]
`;

const productControlClasses = `
  flex-1 flex flex-col gap-[9px] w-full min-h-[172px] p-[clamp(14px,1.4vw,25px)]
  [border:1px_solid_var(--clearwater-line)] rounded-[9px] bg-light-section text-ink cursor-pointer text-left
  [transition:background-color_.3s_ease,color_.3s_ease,border-color_.3s_ease,transform_.3s_ease]
  focus-visible:outline-offset-[3px] [&_strong]:block [&_strong]:text-[length:clamp(1.03rem,1.37vw,1.45rem)]
  [&_strong]:font-[760] [&_strong]:leading-[1.19] [&_strong]:tracking-[-.025em] [&_span]:block
  [&_span]:text-[length:clamp(.875rem,1.02vw,1rem)] [&_span]:leading-[1.48]
  [.product-choice.is-active_&]:[transform:translateY(-4px)] [.product-choice.is-active_&]:border-white
  [.product-choice.is-active_&]:bg-ice [.product-choice.is-active_&]:text-ink max-[1041px]:min-h-[143px]
  max-[701px]:[flex:none] max-[701px]:min-h-0 max-[701px]:py-[15px] max-[701px]:px-4
  max-[701px]:[.product-choice.is-active_&]:transform-none
  motion-safe:[.page-content_[data-reveal=cards].is-entering_&]:animate-[home-rise_1.15s_var(--home-ease)_var(--enter-delay,0s)_backwards]
  motion-safe:[&_strong]:[transition:color_.35s_ease] [.product-choice.is-active_&_strong]:text-bronex-blue
`;

const productVisualClasses = `
  absolute [inset:var(--product-pad)_var(--product-pad)_auto_auto] z-1 w-[min(42%,565px)]
  h-[calc(var(--product-stage)_-_14px)] opacity-0 invisible [transform:translateY(9px)_scale(.975)]
  pointer-events-none
  [transition:opacity_.3s_ease,transform_.42s_cubic-bezier(.22,.61,.36,1),visibility_0s_linear_.32s]
  [.product-choice.is-active_&]:opacity-100 [.product-choice.is-active_&]:transform-none
  [.product-choice.is-active_&]:visible [.product-choice.is-active_&]:[transition-delay:0s] [&_img]:w-full
  [&_img]:h-full [&_img]:object-contain [&_img]:[object-position:75%_center] [&_figcaption]:absolute
  [&_figcaption]:right-0 [&_figcaption]:bottom-0 [&_figcaption]:text-[#dbecf7]
  [&_figcaption]:text-[length:.74rem] [&_figcaption]:leading-[1.35] max-[701px]:static max-[701px]:grid
  max-[701px]:w-full max-[701px]:h-auto max-[701px]:grid-rows-[0fr] max-[701px]:transform-none
  max-[701px]:[transition:grid-template-rows_.38s_cubic-bezier(.22,.61,.36,1),opacity_.25s_ease,visibility_0s_linear_.38s]
  max-[701px]:[.product-choice.is-active_&]:grid-rows-[1fr] max-[701px]:[&_img]:h-[clamp(192px,67vw,268px)]
  max-[701px]:[&_img]:object-center max-[701px]:[&_figcaption]:static
  max-[701px]:[&_figcaption]:[margin:0_0_10px] max-[701px]:[&_figcaption]:text-center
`;

const productVisualInnerClasses = "relative w-full h-full min-h-0 max-[701px]:h-auto max-[701px]:overflow-hidden";

function setupSection({ root, on, delay, cancelDelay }) {
  const productsSection = root;
  const fineHover = window.matchMedia('(hover: hover) and (pointer: fine)');
  let hoveredProduct;
  let focusedProduct;
  let selectedProduct;
  let visibleProduct;
  let resetHover;

  function updateProductPreview() {
    const next = hoveredProduct ?? focusedProduct ?? selectedProduct;
    if (next === visibleProduct) return;
    if (visibleProduct) {
      visibleProduct.item.classList.remove('is-active');
      visibleProduct.button.setAttribute('aria-expanded', 'false');
      visibleProduct.figure.setAttribute('aria-hidden', 'true');
    }
    if (next) {
      next.item.classList.add('is-active');
      next.button.setAttribute('aria-expanded', 'true');
      next.figure.setAttribute('aria-hidden', 'false');
    }
    visibleProduct = next;
    productsSection.classList.toggle('is-exploring', Boolean(next));
  }

  productsSection.querySelectorAll('.product-choice').forEach(item => {
    const button = item.querySelector('.product-control');
    const figure = item.querySelector('.product-visual');
    const choice = { item, button, figure };

    on(button, 'pointerenter', event => {
      if (!fineHover.matches || event.pointerType === 'touch') return;
      cancelDelay(resetHover);
      hoveredProduct = choice;
      updateProductPreview();
    });
    on(button, 'pointerleave', () => {
      if (hoveredProduct !== choice) return;
      resetHover = delay(() => {
        hoveredProduct = undefined;
        updateProductPreview();
      }, 85);
    });
    on(button, 'focus', () => {
      if (!button.matches(':focus-visible')) return;
      focusedProduct = choice;
      updateProductPreview();
    });
    on(button, 'blur', () => {
      if (focusedProduct !== choice) return;
      focusedProduct = undefined;
      updateProductPreview();
    });
    on(button, 'click', event => {
      if (fineHover.matches && event.pointerType !== 'touch') return;
      selectedProduct = selectedProduct === choice ? undefined : choice;
      updateProductPreview();
    });
  });

  on(productsSection, 'keydown', event => {
    if (event.key !== 'Escape' || !visibleProduct) return;
    cancelDelay(resetHover);
    hoveredProduct = focusedProduct = selectedProduct = undefined;
    updateProductPreview();
  });
}

export default function Products() {
  const sectionRef = useSectionEffect(setupSection);

  return (
    <section ref={sectionRef} className="
      products [--product-stage:clamp(230px,23vw,365px)] relative isolate overflow-hidden
      [margin:clamp(36px,4vw,70px)_var(--edge)_clamp(42px,5vw,88px)] p-[var(--product-pad)]
      [border:var(--product-border-width)_solid_var(--clearwater-line)] rounded-[var(--radius)] bg-white
      text-ink scroll-mt-[16px] [transition:color_.35s_ease,border-color_.35s_ease] before:absolute
      before:z-[-1] before:inset-0 before:content-['']
      before:[background:radial-gradient(ellipse_at_84%_28%,#4a6eaa,#2d4a7b_47%,#1d304c_85%)] before:opacity-0
      before:[transition:opacity_.38s_ease] [&.is-exploring]:text-[color:var(--white)]
      [&.is-exploring]:border-[#416299] [&.is-exploring::before]:opacity-100
      [&:not(.is-exploring)_.product-intro_h2]:text-bronex-blue
      [&:not(.is-exploring)_.product-control_strong]:text-bronex-blue
    " id="products" aria-labelledby="products-title">
      <div className="
        product-intro max-w-[56%] min-h-[var(--product-stage)] pb-5.5
        [&_h2]:text-[length:clamp(1.8rem,3.45vw,3.65rem)] [&_h2]:leading-[1.12] [&_h2]:tracking-[-.042em]
        [&_h2]:font-[770] [&_p]:max-w-[39em] [&_p]:mt-[13px] [&_p]:text-body-blue
        [&_p]:text-[length:clamp(1rem,1.13vw,1.2rem)] [&_p]:leading-[1.53] [&_p]:[transition:color_.32s_ease]
        [.products.is-exploring_&_p]:text-[#dceaf4] max-[701px]:max-w-none max-[701px]:min-h-0 max-[701px]:pb-6
        max-[701px]:[&_h2]:text-[length:clamp(1.62rem,5.5vw,2.3rem)]
        motion-safe:[&_h2]:[transition:color_.35s_ease]
      " data-reveal="stagger">
        <h2 id="products-title">PUMPS FOR THE BOREWELL.<br /> COMPONENTS FOR INDUSTRY.</h2>
        <p>Find a pump by borewell diameter, explore motor options for your installation, or browse cast components for your assembly.</p>
        <Link href="/products" className="mt-4 inline-flex items-center gap-2 font-semibold no-underline hover:underline">Browse motors <span aria-hidden="true">→</span></Link>
      </div>
      <div className="product-grid grid grid-cols-3 gap-[clamp(10px,1.45vw,24px)] max-[701px]:grid-cols-[1fr]" data-reveal="cards">
        <div className={`product-choice ${productChoiceClasses}`}>
          <button className={`product-control ${productControlClasses}`} type="button" aria-expanded="false" aria-controls="bronex-art-borewell">
            <strong>Stainless Steel Borewell Pumps</strong>
            <span>Select a 50 Hz or 60 Hz submersible pump by borewell diameter, flow rate and pumping head.</span>
          </button>
          <figure className={`product-visual ${productVisualClasses}`} id="bronex-art-borewell" aria-hidden="true">
            <div className={`product-visual-inner ${productVisualInnerClasses}`}>
              <Image src="/assets/stainless-borewell-pump.webp" alt="A stainless steel borewell pump with a perforated intake sleeve" width={960} height={960} unoptimized />
              <figcaption>Illustrative product rendering</figcaption>
            </div>
          </figure>
        </div>
        <div className={`product-choice ${productChoiceClasses}`}>
          <button className={`product-control ${productControlClasses}`} type="button" aria-expanded="false" aria-controls="bronex-art-motor">
            <strong>Water-Filled AC Submersible Motors</strong>
            <span>Single- and three-phase motors for borewell pump assemblies, with 50 Hz and 60 Hz options and stainless steel or cast iron construction, depending on the model.</span>
          </button>
          <figure className={`product-visual ${productVisualClasses}`} id="bronex-art-motor" aria-hidden="true">
            <div className={`product-visual-inner ${productVisualInnerClasses}`}>
              <Image src="/assets/water-filled-motor.webp" alt="A sealed submersible motor with a flange and drive shaft" width={960} height={960} unoptimized />
              <figcaption>Illustrative product rendering</figcaption>
            </div>
          </figure>
        </div>
        <div className={`product-choice ${productChoiceClasses}`} id="investment-castings">
          <button className={`product-control ${productControlClasses}`} type="button" aria-expanded="false" aria-controls="bronex-art-castings">
            <strong>Investment Castings</strong>
            <span>Valve components, hex reducers, hose connectors, threaded nipples, adapters, and replacement parts for vertical turbine pumps.</span>
          </button>
          <figure className={`product-visual ${productVisualClasses}`} id="bronex-art-castings" aria-hidden="true">
            <div className={`product-visual-inner ${productVisualInnerClasses}`}>
              <Image src="/assets/investment-castings.webp" alt="A valve body, hex reducer, and threaded hose connector" width={960} height={960} unoptimized />
              <figcaption>Illustrative product rendering</figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
