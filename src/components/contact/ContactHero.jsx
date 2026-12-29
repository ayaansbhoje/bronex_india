import Image from "next/image";

export default function ContactHero() {
  return (
    <section className="
      quote-hero relative isolate grid place-items-center min-h-[max(45svh,calc(2_*_var(--nav-offset)_+_60px))]
      [margin:var(--edge)_40px_0] px-[var(--quote-gutter)] overflow-hidden rounded-[clamp(12px,1.15vw,18px)]
      bg-[#183c37] text-white [&_img]:absolute [&_img]:inset-0 [&_img]:w-full [&_img]:h-full [&_img]:z-[-1]
      [&_img]:object-cover [&_img]:[object-position:58%_52%] after:absolute after:inset-0 after:w-full
      after:h-full after:z-[-1] after:content-['']
      after:[background:linear-gradient(90deg,#061c1bcc,#061c1b66_55%,transparent_85%),linear-gradient(0deg,#061c1b66,transparent_76%)]
      [&_h1]:m-0 [&_h1]:text-center [&_h1]:text-[length:clamp(2.35rem,5.35vw,4.8rem)] [&_h1]:font-[780]
      [&_h1]:tracking-[-.05em] [&_h1]:leading-[1.02] max-[992px]:mx-0
      max-[992px]:[&_img]:[object-position:73%_50%]
    " id="quote-top" aria-labelledby="quote-title">
      <Image src="/assets/application-irrigation.webp" alt="" width={1672} height={941}
        loading="eager" fetchPriority="high" data-hero-media="" unoptimized />
      <div data-reveal="hero">
        <h1 id="quote-title">Get in touch</h1>
      </div>
    </section>
  );
}
