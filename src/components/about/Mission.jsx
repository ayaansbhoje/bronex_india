import Image from "next/image";

export default function Mission() {
  return (
    <section className="
      about-chapter about-mission py-[var(--about-space)]
      [background:radial-gradient(ellipse_at_86%_35%,#dceafd,transparent_72%),#f1f6fe] [&_h2]:m-0
      [&_h2]:text-[length:clamp(2.25rem,5.3vw,5.15rem)] [&_h2]:font-[780] [&_h2]:leading-[1.03]
      [&_h2]:tracking-[-.057em] [&_h2]:text-balance [&_h2]:text-bronex-blue
      [&_:not(.history-story)>h3]:text-bronex-blue
    " id="our-mission" aria-labelledby="about-mission-title">
      <div className="
        about-wrap mission-layout w-[min(calc(100%_-_2_*_var(--about-gutter)),1370px)] mx-auto grid
        grid-cols-[minmax(0,.93fr)_minmax(0,1.05fr)] gap-[clamp(25px,6.15vw,101px)] items-center
        max-[721px]:grid-cols-[minmax(0,1fr)]
      ">
        <div className="
          mission-copy [&>p:last-child]:max-w-[52ch] [&>p:last-child]:mt-4
          [&>p:last-child]:text-[color:var(--about-ink-soft)]
          [&>p:last-child]:text-[length:clamp(1rem,1.28vw,1.18rem)] [&>p:last-child]:leading-[1.62]
          [&_h2]:max-w-[14ch]
        " data-reveal="stagger">
          <p className="
            about-chapter-label [margin:0_0_.8rem] text-[#3962a4] text-[length:.85rem] font-[785] tracking-[.105em]
            uppercase
          ">Our mission</p>
          <h2 id="about-mission-title">Build equipment people can depend on.</h2>
          <p>We make pumps that move water where it’s needed and cast components that fit where they’re meant to. Each job starts with the conditions the equipment will work in and ends with checks against the requirements.</p>
        </div>
        <figure className="
          mission-photo [&_img]:absolute [&_img]:inset-0 [&_img]:w-full [&_img]:h-full [&_img]:object-cover
          [&_img]:[object-position:59%_center] relative min-h-[clamp(238px,31vw,440px)] m-0 overflow-hidden
          rounded-[var(--about-radius)] bg-[#203551]
        " data-reveal="fade">
          <Image src="/assets/process-testing.webp" width={1200} height={800} alt="Illustration of a submersible pump being tested under flowing water" unoptimized />
        </figure>
      </div>
    </section>
  );
}
