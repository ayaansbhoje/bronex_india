import Image from "next/image";

const aboutBentoCardHistoryMilestoneClasses = `
  min-w-0 m-0 overflow-hidden [border:1px_solid_#c7d6ed] rounded-[var(--about-radius)]
  [background:radial-gradient(ellipse_at_10%_4%,#dce9fc,#f5f8ff_82%)]
  shadow-[inset_0_1px_#fff,0_5px_20px_#243f6710] p-[clamp(15px,2vw,31px)] flex flex-col justify-center
  min-h-[154px] [&_h3]:[margin:10px_0_3px] [&_h3]:text-[length:clamp(1.05rem,1.4vw,1.28rem)]
  [&_h3]:leading-[1.16] [&_p]:text-[color:var(--about-ink-soft)] [&_p]:text-[length:.935rem]
  [&_p]:leading-[1.44] max-[386px]:p-[13px]
`;

const historyDateClasses = `
  text-[#3962a4] text-[length:clamp(1.85rem,3.5vw,3.6rem)] font-[815] leading-[1.02] tracking-[-.055em]
  max-[386px]:text-[length:1.79rem]
`;

const aboutBentoCardHistoryPhotoClasses = `
  min-w-0 m-0 overflow-hidden [border:1px_solid_#c7d6ed] rounded-[var(--about-radius)] bg-[#243b5e]
  shadow-[inset_0_1px_#fff,0_5px_20px_#243f6710] relative min-h-[clamp(156px,17vw,238px)] [&_img]:absolute
  [&_img]:inset-0 [&_img]:w-full [&_img]:h-full [&_img]:object-cover max-[386px]:min-h-[136px]
`;

const aboutBentoCardHistoryStatClasses = `
  min-w-0 m-0 overflow-hidden [border:1px_solid_#c7d6ed] rounded-[var(--about-radius)] bg-[#f3f7fe]
  shadow-[inset_0_1px_#fff,0_5px_20px_#243f6710] [--enter-delay:.5s] grid content-center
  [justify-items:start] gap-2 min-h-[131px] p-[clamp(15px,2vw,30px)] [&_strong]:text-[#3962a4]
  [&_strong]:text-[length:clamp(1.85rem,3.5vw,3.6rem)] [&_strong]:font-[815] [&_strong]:leading-[1.02]
  [&_strong]:tracking-[-.055em] [&_strong]:[font-variant-numeric:tabular-nums]
  [&_p]:text-[color:var(--about-ink-soft)] [&_p]:text-[length:.935rem] [&_p]:leading-[1.44]
  [.history-stat+&]:[--enter-delay:.6s] max-[386px]:p-[13px] max-[386px]:[&_strong]:text-[length:1.79rem]
`;

export default function CompanyHistory() {
  return (
    <section className="
      about-chapter about-history py-[var(--about-space)] bg-white
      [padding-block-start:max(82px,var(--about-space))] [&_h2]:m-0
      [&_h2]:text-[length:clamp(2.25rem,5.3vw,5.15rem)] [&_h2]:font-[780] [&_h2]:leading-[1.03]
      [&_h2]:tracking-[-.057em] [&_h2]:text-balance [&_h2]:text-bronex-blue
      [&_:not(.history-story)>h3]:text-bronex-blue
    " id="behind-bronex" aria-labelledby="about-bento-title">
      <div className="about-wrap w-[min(calc(100%_-_2_*_var(--about-gutter)),1370px)] mx-auto">
        <header className="
          about-chapter-intro max-w-[51rem] mb-[clamp(23px,4vw,51px)] [&>p:last-child]:max-w-[52ch]
          [&>p:last-child]:mt-4 [&>p:last-child]:text-[color:var(--about-ink-soft)]
          [&>p:last-child]:text-[length:clamp(1rem,1.28vw,1.18rem)] [&>p:last-child]:leading-[1.62]
          [.about-values_&]:max-w-[60rem] [.careers-layout_&]:m-0 [.careers-layout_&>p]:mt-[13px]
        " data-reveal="stagger">
          <h2 id="about-bento-title">Company history</h2>
          <p>Bronex started in investment casting for pumps and valves, then brought pump and motor manufacturing into the business.</p>
        </header>
        <div className="
          about-bento-grid grid grid-cols-[minmax(0,.9fr)_minmax(0,1.12fr)_minmax(0,.9fr)_minmax(0,1.12fr)]
          [grid-auto-rows:minmax(155px,auto)] gap-[clamp(10px,1.05vw,16px)] max-[1041px]:grid-cols-2
        " data-reveal="stagger">
          <article className={`about-bento-card history-milestone ${aboutBentoCardHistoryMilestoneClasses}`}>
            <time className={`history-date ${historyDateClasses}`} dateTime="2004">2004</time>
            <h3>Foundry beginnings</h3>
            <p>Bronex was incorporated and began producing ferrous and non-ferrous investment castings.</p>
          </article>
          <figure className={`about-bento-card history-photo ${aboutBentoCardHistoryPhotoClasses}`}>
            <Image className="history-foundry [object-position:38%_53%]" src="/assets/history-foundry.webp" width={1200} height={800} decoding="async" loading="lazy" alt="A foundry worker beside a furnace glowing with molten metal" unoptimized />
          </figure>
          <article className={`about-bento-card history-milestone ${aboutBentoCardHistoryMilestoneClasses}`}>
            <time className={`history-date ${historyDateClasses}`} dateTime="2010">2010</time>
            <h3>Pumps and motors</h3>
            <p>Manufacturing expanded to pumps and motors for agriculture, water supply and industry.</p>
          </article>
          <figure className={`about-bento-card history-photo ${aboutBentoCardHistoryPhotoClasses}`}>
            <Image className="history-pumps [object-position:24%_71%]" src="/assets/history-pumps.webp" width={1100} height={1100} decoding="async" loading="lazy" alt="Two industrial pumps driven by electric motors and connected to green pipes" unoptimized />
          </figure>
          <article className="
            about-bento-card history-story min-w-0 m-0 overflow-hidden [border:1px_solid_#416ba9]
            rounded-[var(--about-radius)] [background:linear-gradient(123deg,#203a64,#3962a4)]
            shadow-[inset_0_1px_#fff,0_5px_20px_#243f6710] p-[clamp(15px,2vw,31px)] [--enter-delay:.4s]
            [grid-column:span_2] flex flex-col justify-center text-white [&_h3]:max-w-[21ch] [&_h3]:[margin:0_0_10px]
            [&_h3]:text-[length:clamp(1.29rem,2.15vw,2rem)] [&_h3]:leading-[1.12] [&_h3]:tracking-[-.03em]
            [&_p]:max-w-[54ch] [&_p]:text-[#eef5ff] [&_p]:text-[length:.96rem] [&_p]:leading-[1.52]
          ">
            <h3>Our work leaves the shop floor. Our responsibility goes with it.</h3>
            <p>A borewell pump has to move water when it’s needed. A cast part has to fit the assembly it was made for. That’s the work we build around.</p>
          </article>
          <article className={`about-bento-card history-stat ${aboutBentoCardHistoryStatClasses}`}>
            <strong>100,000</strong>
            <p>Pumps per year in production capacity</p>
          </article>
          <article className={`about-bento-card history-stat ${aboutBentoCardHistoryStatClasses}`}>
            <strong>25</strong>
            <p>Countries supplied</p>
          </article>
        </div>
        <p className="history-note mt-[13px] text-[#54677f] text-[length:.84rem] leading-[1.45]" data-reveal="fade">Production and export figures shown for design review.</p>
      </div>
    </section>
  );
}
