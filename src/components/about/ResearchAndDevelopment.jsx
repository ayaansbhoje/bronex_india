import Image from "next/image";

export default function ResearchAndDevelopment() {
  return (
    <section className="about-chapter about-rd" id="in-house-capabilities" aria-labelledby="rd-title">
      <div className="rd-scenes" data-reveal-background="" aria-hidden="true">
        <Image className="rd-machining" src="/assets/about-tool-room.webp" alt="" width={1920} height={640} loading="lazy" unoptimized />
        <Image className="rd-casting" src="/assets/process-casting.webp" alt="" loading="lazy" width={1200} height={800} unoptimized />
        <Image className="rd-inspection" src="/assets/process-inspection.webp" alt="" loading="lazy" width={1200} height={800} unoptimized />
      </div>
      <div className="about-wrap">
        <div className="rd-copy" data-reveal="stagger">
          <h2 id="rd-title">In-house R&amp;D <span className="rd-line">and tool room</span></h2>
          <p className="rd-intro">Our engineers and toolmakers develop each pump housing together, from the first drawing to the final fit.</p>
          <div className="rd-topics">
            <details name="engineering" open>
              <summary>
                <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 4h22v5H5zM10 9v4l3 3h6l3-3V9M14 16v8h4v-8m-4 4 4-2m-4 5 4-2M4 22v6h24v-6h-6M4 22h6"/></svg>
                Tool design and die making
              </summary>
              <p>We review the design in CAD, allow for wax and metal shrinkage, then machine an aluminium die for the wax pattern.</p>
            </details>
            <details name="engineering" id="rd-simulation">
              <summary>
                <svg viewBox="0 0 32 32" aria-hidden="true"><path d="m16 3 13 7-13 7L3 10zM3 16l13 7 13-7M3 22l13 7 13-7"/></svg>
                Casting simulation
              </summary>
              <p>Before the first pour, we simulate how molten metal fills the mould and cools. This helps us spot areas where the casting may shrink unevenly.</p>
            </details>
            <details name="engineering" id="rd-fixtures">
              <summary>
                <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 5v20l3-3V12h21V8H7V5zm14 7v10l3 3V12M14 8V5h7v3M10 8v2m4-2v2m10-2v2M9 26h7m-5-2-2 2 2 2m3-4 2 2-2 2"/></svg>
                Fixtures and fit checks
              </summary>
              <p>We build fixtures to hold each part in position during machining. Then we check critical dimensions against the drawing before assembly.</p>
            </details>
          </div>
          <a className="rd-link" href="/previews/investment-castings.html#casting-process">Explore the casting process <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12h19m-7-7 7 7-7 7"/></svg></a>
        </div>
      </div>
    </section>
  );
}
