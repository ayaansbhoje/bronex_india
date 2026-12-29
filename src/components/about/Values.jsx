
const aboutValueCardClasses = `
  [--card-accent:linear-gradient(90deg,#3962a4,#8db9f0)] min-w-0 min-h-[clamp(225px,21vw,300px)] relative
  overflow-hidden p-[clamp(21px,2.55vw,40px)] [border:1px_solid_#d8e2ee] rounded-[clamp(15px,1.5vw,23px)]
  bg-[#f5f8fc] [translate:0_0]
  [transition:translate_.32s_ease,border-color_.32s_ease,box-shadow_.32s_ease,background-color_.32s_ease]
  before:content-[''] before:absolute before:[inset:0_0_auto] before:h-[3px]
  before:[background:var(--card-accent)] before:opacity-0 before:[transform:scaleX(.2)] before:origin-left
  before:[transition:transform_.4s_cubic-bezier(.19,1,.22,1),opacity_.27s_ease]
  [@media(hover:hover)_and_(pointer:fine)]:[&:hover]:[translate:0_-5px]
  [@media(hover:hover)_and_(pointer:fine)]:[&:hover]:bg-[#f8fbff]
  [@media(hover:hover)_and_(pointer:fine)]:[&:hover]:border-[#a9bfe0]
  [@media(hover:hover)_and_(pointer:fine)]:[&:hover]:shadow-[0_13px_26px_#233f6617]
  [@media(hover:hover)_and_(pointer:fine)]:[&:hover::before]:opacity-100
  [@media(hover:hover)_and_(pointer:fine)]:[&:hover::before]:[transform:scaleX(1)]
  [&_h3]:[margin:clamp(12px,1.55vw,25px)_0_9px] [&_h3]:text-[length:clamp(1.22rem,1.8vw,1.6rem)]
  [&_h3]:font-[735] [&_h3]:leading-[1.19] [&_h3]:tracking-[-.024em] [&_p]:text-[color:var(--about-ink-soft)]
  [&_p]:text-[length:.99rem] [&_p]:leading-[1.55] max-[721px]:min-h-0 max-[721px]:[padding-block:23px_27px]
  motion-reduce:transition-none motion-reduce:before:transition-none motion-reduce:[&:hover]:[translate:0_0]
`;

const aboutValueNumberClasses = "text-[#526a8a] text-[length:.89rem] [font-variant-numeric:tabular-nums]";
export default function Values() {
  return (
    <section className="
      about-chapter about-values py-[var(--about-space)] bg-white [&_h2]:m-0
      [&_h2]:text-[length:clamp(2.25rem,5.3vw,5.15rem)] [&_h2]:font-[780] [&_h2]:leading-[1.03]
      [&_h2]:tracking-[-.057em] [&_h2]:text-balance [&_h2]:text-bronex-blue
      [&_:not(.history-story)>h3]:text-bronex-blue
    " id="our-values" aria-labelledby="about-values-title">
      <div className="about-wrap w-[min(calc(100%_-_2_*_var(--about-gutter)),1370px)] mx-auto">
        <header className="
          about-chapter-intro max-w-[51rem] mb-[clamp(23px,4vw,51px)] [&>p:last-child]:max-w-[52ch]
          [&>p:last-child]:mt-4 [&>p:last-child]:text-[color:var(--about-ink-soft)]
          [&>p:last-child]:text-[length:clamp(1rem,1.28vw,1.18rem)] [&>p:last-child]:leading-[1.62]
          [.about-values_&]:max-w-[60rem] [.careers-layout_&]:m-0 [.careers-layout_&>p]:mt-[13px]
        " data-reveal="stagger">
          <h2 id="about-values-title">Our <span className="about-values-title-accent text-[color:var(--cornflower)]">values</span></h2>
          <p>Three decisions we make on the shop floor, from the first drawing to the last check.</p>
        </header>
        <ol className="
          about-values-grid grid grid-cols-3 gap-[clamp(12px,1.5vw,22px)] p-0 m-0 list-none
          max-[721px]:grid-cols-[minmax(0,1fr)]
        " data-reveal="stagger" role="list">
          <li className={`about-value-card ${aboutValueCardClasses}`}>
            <span className={`about-value-number ${aboutValueNumberClasses}`} aria-hidden="true">01</span>
            <h3>Start with the application</h3>
            <p>Consider the required flow, lift and operating conditions before selecting a pump.</p>
          </li>
          <li className={`about-value-card ${aboutValueCardClasses}`}>
            <span className={`about-value-number ${aboutValueNumberClasses}`} aria-hidden="true">02</span>
            <h3>Work to the drawing</h3>
            <p>Make cast components to the dimensions and finish their assemblies require.</p>
          </li>
          <li className={`about-value-card ${aboutValueCardClasses}`}>
            <span className={`about-value-number ${aboutValueNumberClasses}`} aria-hidden="true">03</span>
            <h3>Check before dispatch</h3>
            <p>Verify pump performance and inspect finished castings against their specifications.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
