import Image from "next/image";

export default function CompanyHistory() {
  return (
    <section className="about-chapter about-history" id="behind-bronex" aria-labelledby="about-bento-title">
      <div className="about-wrap">
        <header className="about-chapter-intro" data-reveal="stagger">
          <h2 id="about-bento-title">Company history</h2>
          <p>Bronex started in investment casting for pumps and valves, then brought pump and motor manufacturing into the business.</p>
        </header>
        <div className="about-bento-grid" data-reveal="stagger">
          <article className="about-bento-card history-milestone">
            <time className="history-date" dateTime="2004">2004</time>
            <h3>Foundry beginnings</h3>
            <p>Bronex was incorporated and began producing ferrous and non-ferrous investment castings.</p>
          </article>
          <figure className="about-bento-card history-photo">
            <Image className="history-foundry" src="/assets/history-foundry.webp" width={1200} height={800} decoding="async" loading="lazy" alt="A foundry worker beside a furnace glowing with molten metal" unoptimized />
          </figure>
          <article className="about-bento-card history-milestone">
            <time className="history-date" dateTime="2010">2010</time>
            <h3>Pumps and motors</h3>
            <p>Manufacturing expanded to pumps and motors for agriculture, water supply and industry.</p>
          </article>
          <figure className="about-bento-card history-photo">
            <Image className="history-pumps" src="/assets/history-pumps.webp" width={1100} height={1100} decoding="async" loading="lazy" alt="Two industrial pumps driven by electric motors and connected to green pipes" unoptimized />
          </figure>
          <article className="about-bento-card history-story">
            <h3>Our work leaves the shop floor. Our responsibility goes with it.</h3>
            <p>A borewell pump has to move water when it’s needed. A cast part has to fit the assembly it was made for. That’s the work we build around.</p>
          </article>
          <article className="about-bento-card history-stat">
            <strong>100,000</strong>
            <p>Pumps per year in production capacity</p>
          </article>
          <article className="about-bento-card history-stat">
            <strong>25</strong>
            <p>Countries supplied</p>
          </article>
        </div>
        <p className="history-note" data-reveal="fade">Production and export figures shown for design review.</p>
      </div>
    </section>
  );
}
