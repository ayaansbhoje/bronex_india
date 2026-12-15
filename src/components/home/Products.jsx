"use client";

import Image from "next/image";
import useSectionEffect from "./useSectionEffect";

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
    <section ref={sectionRef} className="products" id="products" data-reveal="" aria-labelledby="products-title">
      <div className="product-intro">
        <h2 id="products-title">PUMPS FOR THE BOREWELL.<br /> COMPONENTS FOR INDUSTRY.</h2>
        <p>Find a pump by borewell diameter, explore motor options for your installation, or browse cast components for your assembly.</p>
      </div>
      <div className="product-grid">
        <div className="product-choice">
          <button className="product-control" type="button" aria-expanded="false" aria-controls="bronex-art-borewell">
            <strong>Stainless Steel Borewell Pumps</strong>
            <span>Submersible pumps for 4″, 6″, and 8″ borewells, with 50 Hz and 60 Hz options across the range.</span>
          </button>
          <figure className="product-visual" id="bronex-art-borewell" aria-hidden="true">
            <div className="product-visual-inner">
              <Image src="/assets/stainless-borewell-pump.webp" alt="A stainless steel borewell pump with a perforated intake sleeve" width={960} height={960} unoptimized />
              <figcaption>Illustrative product rendering</figcaption>
            </div>
          </figure>
        </div>
        <div className="product-choice">
          <button className="product-control" type="button" aria-expanded="false" aria-controls="bronex-art-motor">
            <strong>Water-Filled AC Submersible Motors</strong>
            <span>Single- and three-phase motors for borewell pump assemblies, with 50 Hz and 60 Hz options and stainless steel or cast iron construction, depending on the model.</span>
          </button>
          <figure className="product-visual" id="bronex-art-motor" aria-hidden="true">
            <div className="product-visual-inner">
              <Image src="/assets/water-filled-motor.webp" alt="A sealed submersible motor with a flange and drive shaft" width={960} height={960} unoptimized />
              <figcaption>Illustrative product rendering</figcaption>
            </div>
          </figure>
        </div>
        <div className="product-choice">
          <button className="product-control" type="button" aria-expanded="false" aria-controls="bronex-art-castpumps">
            <strong>Cast Iron &amp; Cast Stainless Steel Submersible Pumps</strong>
            <span>A cast-construction pump range for groundwater and water-supply projects, with material selection based on the installation and operating conditions.</span>
          </button>
          <figure className="product-visual" id="bronex-art-castpumps" aria-hidden="true">
            <div className="product-visual-inner">
              <Image src="/assets/cast-construction-pumps.webp" alt="Cast-construction submersible pump ends in grey and silver" width={960} height={960} unoptimized />
              <figcaption>Illustrative product rendering</figcaption>
            </div>
          </figure>
        </div>
        <div className="product-choice" id="investment-castings">
          <button className="product-control" type="button" aria-expanded="false" aria-controls="bronex-art-castings">
            <strong>Investment Castings</strong>
            <span>Valve components, hex reducers, hose connectors, threaded nipples, adapters, and replacement parts for vertical turbine pumps.</span>
          </button>
          <figure className="product-visual" id="bronex-art-castings" aria-hidden="true">
            <div className="product-visual-inner">
              <Image src="/assets/investment-castings.webp" alt="A valve body, hex reducer, and threaded hose connector" width={960} height={960} unoptimized />
              <figcaption>Illustrative product rendering</figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
