export default function Careers() {
  return (
    <section className="about-chapter about-careers" id="careers" aria-labelledby="about-careers-title">
      <div className="about-wrap careers-layout">
        <header className="about-chapter-intro" data-reveal="stagger">
          <h2 id="about-careers-title">Careers at Bronex</h2>
          <p>Interested in working with our team? Send us a short introduction and your CV, and tell us which area you’d like to work in.</p>
          <a className="careers-link" href="mailto:bronexpumps@gmail.com?subject=Careers%20at%20Bronex">Send your CV <span aria-hidden="true">↗</span></a>
        </header>
        <ul className="careers-teams" data-reveal="stagger" role="list" aria-label="Areas of work">
          <li><h3>Engineering and product development</h3><p>Develop pumps, motors, cast parts and the tooling used to make them.</p></li>
          <li><h3>Production and machining</h3><p>Work hands-on in pump assembly, casting, machining and finishing.</p></li>
          <li><h3>Quality and testing</h3><p>Check part dimensions, verify equipment performance and record inspection results.</p></li>
        </ul>
      </div>
    </section>
  );
}
