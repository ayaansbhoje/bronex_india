export default function Careers() {
  return (
    <section className="
      about-chapter about-careers py-[var(--about-space)] bg-[#f1f6fe] [&_h2]:m-0
      [&_h2]:text-[length:clamp(2.25rem,5.3vw,5.15rem)] [&_h2]:font-[780] [&_h2]:leading-[1.03]
      [&_h2]:tracking-[-.057em] [&_h2]:text-balance [&_h2]:text-bronex-blue
      [&_:not(.history-story)>h3]:text-bronex-blue
    " id="careers" aria-labelledby="about-careers-title">
      <div className="
        about-wrap careers-layout w-[min(calc(100%_-_2_*_var(--about-gutter)),1370px)] mx-auto grid
        grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] gap-[clamp(24px,6vw,94px)] [align-items:start]
        max-[721px]:grid-cols-[minmax(0,1fr)] max-[721px]:gap-[25px]
      ">
        <header className="
          about-chapter-intro max-w-[51rem] mb-[clamp(23px,4vw,51px)] [&>p:last-child]:max-w-[52ch]
          [&>p:last-child]:mt-4 [&>p:last-child]:text-[color:var(--about-ink-soft)]
          [&>p:last-child]:text-[length:clamp(1rem,1.28vw,1.18rem)] [&>p:last-child]:leading-[1.62]
          [.about-values_&]:max-w-[60rem] [.careers-layout_&]:m-0 [.careers-layout_&>p]:mt-[13px]
        " data-reveal="stagger">
          <h2 id="about-careers-title">Careers at Bronex</h2>
          <p>Interested in working with our team? Send us a short introduction and your CV, and tell us which area you’d like to work in.</p>
          <a className="
            careers-link focus-visible:outline-[#315b9a] inline-flex items-center gap-[.75em] min-h-[47px] mt-[21px]
            py-[.66em] px-[1.04em] rounded-[8px] bg-[#3962a4] text-white font-[745] leading-[1.2] no-underline
            [transition:background_.2s_ease] [&:hover]:bg-[#2d538e] motion-reduce:transition-none
          " href="mailto:bronexpumps@gmail.com?subject=Careers%20at%20Bronex">Send your CV <span aria-hidden="true">↗</span></a>
        </header>
        <ul className="
          careers-teams m-0 p-0 list-none [border-top:1px_solid_#becfea] [&_li]:py-[17px] [&_li]:px-[3px]
          [&_li]:[border-bottom:1px_solid_#becfea] [&_h3]:[margin:0_0_5px]
          [&_h3]:text-[length:clamp(1.1rem,1.55vw,1.32rem)] [&_h3]:leading-[1.21]
          [&_p]:text-[color:var(--about-ink-soft)] [&_p]:text-[length:.96rem] [&_p]:leading-[1.5]
        " data-reveal="stagger" role="list" aria-label="Areas of work">
          <li><h3>Engineering and product development</h3><p>Develop pumps, motors, cast parts and the tooling used to make them.</p></li>
          <li><h3>Production and machining</h3><p>Work hands-on in pump assembly, casting, machining and finishing.</p></li>
          <li><h3>Quality and testing</h3><p>Check part dimensions, verify equipment performance and record inspection results.</p></li>
        </ul>
      </div>
    </section>
  );
}
