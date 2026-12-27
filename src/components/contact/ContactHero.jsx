import Image from "next/image";

export default function ContactHero() {
  return (
    <section className="quote-hero" id="quote-top" aria-labelledby="quote-title">
      <Image src="/assets/application-irrigation.webp" alt="" width={1672} height={941}
        loading="eager" fetchPriority="high" data-hero-media="" unoptimized />
      <div data-reveal="hero">
        <h1 id="quote-title">Get in touch</h1>
      </div>
    </section>
  );
}
