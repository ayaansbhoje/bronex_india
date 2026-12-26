export default function Values() {
  return (
    <section className="about-chapter about-values" id="our-values" aria-labelledby="about-values-title">
      <div className="about-wrap">
        <header className="about-chapter-intro" data-reveal="stagger">
          <h2 id="about-values-title">Our <span className="about-values-title-accent">values</span></h2>
          <p>Three decisions we make on the shop floor, from the first drawing to the last check.</p>
        </header>
        <ol className="about-values-grid" data-reveal="stagger" role="list">
          <li className="about-value-card">
            <span className="about-value-number" aria-hidden="true">01</span>
            <h3>Start with the application</h3>
            <p>Consider the required flow, lift and operating conditions before selecting a pump.</p>
          </li>
          <li className="about-value-card">
            <span className="about-value-number" aria-hidden="true">02</span>
            <h3>Work to the drawing</h3>
            <p>Make cast components to the dimensions and finish their assemblies require.</p>
          </li>
          <li className="about-value-card">
            <span className="about-value-number" aria-hidden="true">03</span>
            <h3>Check before dispatch</h3>
            <p>Verify pump performance and inspect finished castings against their specifications.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
