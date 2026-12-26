import Image from "next/image";

export default function Mission() {
  return (
    <section className="about-chapter about-mission" id="our-mission" aria-labelledby="about-mission-title">
      <div className="about-wrap mission-layout">
        <div className="mission-copy" data-reveal="stagger">
          <p className="about-chapter-label">Our mission</p>
          <h2 id="about-mission-title">Build equipment people can depend on.</h2>
          <p>We make pumps that move water where it’s needed and cast components that fit where they’re meant to. Each job starts with the conditions the equipment will work in and ends with checks against the requirements.</p>
        </div>
        <figure className="mission-photo" data-reveal="fade">
          <Image src="/assets/process-testing.webp" width={1200} height={800} alt="Illustration of a submersible pump being tested under flowing water" unoptimized />
        </figure>
      </div>
    </section>
  );
}
