import { IrrigationDrawing, TankDrawing, PlantDrawing } from "./SiteDrawings";

const sectorHeadingClasses = `
  text-[length:clamp(2.4rem,4.65vw,4.6rem)] font-[780] tracking-[-.057em] leading-[1.065] text-bronex-blue
  text-balance [.sectors_&]:px-4.5 [.sectors_&]:text-[color:white] [.sectors_&]:tracking-[-.045em]
  [.sectors_&]:text-[length:clamp(2.15rem,3.55vw,4.55rem)] [.sectors_&]:font-[610]
`;

const sectorTextClasses = `
  text-[#3e536a] text-[length:clamp(1rem,1.25vw,1.2rem)] leading-[1.65]
  [.challenge-intro_&]:mt-[clamp(24px,2.6vw,42px)] [.challenge-intro_&]:max-w-[54ch]
  [.challenge-intro_&]:text-pretty [.challenge-copy_&]:max-w-[44ch] [.challenge-copy_&]:text-pretty
`;

const challenges = [
  {
    role: "Farm",
    profession: "managers",
    question: "Will the last sprinkler get enough pressure?",
    answer: "Water loses pressure as it travels along an irrigation line. We use the water level in your borewell, pipe length and sprinkler layout to work out what the pump needs to deliver at the far end.",
    Drawing: IrrigationDrawing,
    target: "groundwater",
    action: "Explore irrigation",
  },
  {
    role: "Water supply",
    profession: "engineers",
    question: "Can we fill the tank before peak demand?",
    answer: "The tank volume and the time you have to fill it tell us how much water to move each hour. We then account for the lift to the tank and pressure losses along the pipeline.",
    Drawing: TankDrawing,
    target: "raw-water",
    action: "Explore water supply",
  },
  {
    role: "Plant",
    profession: "operators",
    question: "What happens when two lines need water at once?",
    answer: "Cooling and washdown often draw from the same supply. We check when they run together and how much pressure each line needs before matching a pump and motor.",
    Drawing: PlantDrawing,
    target: "chemical-industry",
    action: "Explore plant utilities",
  },
];

export default function SiteChallenges() {
  return (
    <section className="
      sector-wrap sector-space challenges w-[min(calc(100%_-_2_*_var(--sector-gutter)),1370px)] mx-auto
      py-[var(--sector-gap)]
    " id="field-questions" aria-labelledby="field-title">
      <header className="
        challenge-intro mb-[clamp(44px,6.5vw,98px)] [&_h2]:text-ink
        [&_h2]:text-[length:clamp(2.65rem,5.4vw,5.4rem)] [&_h2]:leading-[1.19] [&_h2_span]:text-bronex-blue
        [&_h2_span]:[background:linear-gradient(var(--ice),var(--ice))_left_88%_/_100%_85%_no-repeat]
        [&_h2_span]:px-[.06em] [&_h2_span]:ml-[-.06em]
        motion-safe:[&.is-entering_h2_span]:animate-[field-highlight_.8s_.48s_var(--sector-ease)_backwards]
      " data-reveal-section="" data-reveal="stagger">
        <p className="
          sector-label flex items-center gap-[1em] text-bronex-blue text-[length:.83rem] font-extrabold uppercase
          tracking-[.12em] mb-[1.5em] before:content-[''] before:w-9 before:h-0.5 before:bg-current
          [.challenge-intro_&]:mb-[clamp(24px,3vw,48px)] max-[761px]:mb-[1em]
        ">Pump selection</p>
        <h2 className={`sector-heading ${sectorHeadingClasses}`} id="field-title">Questions<br /><span>from the field</span></h2>
        <p className={`sector-text ${sectorTextClasses}`}>A sprinkler at the end of a field, a tank above a town, two lines on a factory floor. Here’s how we work out what each site needs from its pump.</p>
      </header>
      {challenges.map(({ role, profession, question, answer, Drawing, target, action }) => (
        <article key={target} className="
          challenge-panel grid grid-cols-[1.13fr_1fr] items-center gap-[5%]
          [padding:clamp(48px,6.3vw,96px)_7%_clamp(48px,6.3vw,96px)_4%] rounded-[var(--radius)] bg-[#f5f8fc]
          [.challenge-panel+&]:mt-[clamp(20px,3.3vw,52px)] [&:nth-of-type(even)]:grid-cols-[1fr_1.13fr]
          [&:nth-of-type(even)]:[padding-inline:7%_4%] max-[761px]:grid-cols-[1fr]
          max-[761px]:[padding:24px_6%_32px] max-[761px]:gap-4 max-[761px]:[&:nth-of-type(even)]:grid-cols-[1fr]
          max-[761px]:[&:nth-of-type(even)]:[padding:24px_6%_32px] max-[761px]:[&:nth-of-type(even)]:gap-4
        " data-reveal-section="">
          <div className="
            challenge-drawing [.challenge-panel:nth-of-type(even)_&]:[order:1] relative isolate text-[#0a4a8c]
            [--drawing-paper:#f5f8fc] [--drawing-shade:#d8eafa] [--drawing-water:#007dc1] before:content-['']
            before:absolute before:z-[-1] before:[inset:-6%_-4%]
            before:[background:linear-gradient(#0a4a8c18_1px,transparent_1px)_center_/_8%_10%,linear-gradient(90deg,#0a4a8c18_1px,transparent_1px)_center_/_8%_10%,radial-gradient(ellipse,#d9edff8c,transparent_70%)]
            before:[mask-image:radial-gradient(ellipse,black_27%,transparent_72%)] [&_svg]:block [&_svg]:w-full
            [&_svg]:h-auto motion-safe:[&.is-entering_svg]:animate-[field-drawing_1.4s_var(--sector-ease)_backwards]
            max-[761px]:[.challenges_.challenge-panel_&]:[order:0]
            max-[761px]:[.challenges_.challenge-panel_&]:w-[min(100%,385px)]
            max-[761px]:[.challenges_.challenge-panel_&]:m-auto
          " data-reveal="fade" aria-hidden="true">
            <Drawing />
          </div>
          <div className="
            challenge-copy [&_h3]:text-ink [&_h3]:text-[length:clamp(2.2rem,3.65vw,3.85rem)] [&_h3]:leading-[1.09]
            [&_h3_span]:text-bronex-blue max-[761px]:[&_h3]:text-[length:clamp(1.85rem,7.8vw,2.5rem)]
          " data-reveal="stagger">
            <h3 className={`sector-heading ${sectorHeadingClasses}`}>{role} <span>{profession}</span></h3>
            <p className="
              challenge-question text-[length:clamp(1.12rem,1.53vw,1.55rem)] font-[670] leading-[1.43] tracking-[-.02em]
              max-w-[36ch] [margin-block:1.25em_.85em] max-[761px]:[margin-block:1em_.6em]
            ">{question}</p>
            <p className={`sector-text ${sectorTextClasses}`}>{answer}</p>
            <a className="
              button challenge-action inline-flex items-center justify-center gap-[.7em] [border:1px_solid_transparent]
              rounded-[50px] py-[.73em] px-[1.3em] cursor-pointer text-center no-underline font-semibold
              whitespace-nowrap [transition:background-color_.2s_ease,border-color_.2s_ease,color_.2s_ease]
              bg-bronex-blue text-[color:white] min-h-[46px] mt-[1.85em] text-[length:clamp(.95rem,1.15vw,1.14rem)]
              [&:hover]:bg-[#072e56] motion-safe:[&_svg]:[transition:transform_.35s_var(--sector-ease)]
              motion-safe:[&:hover_svg]:[transform:translateX(4px)] max-[761px]:mt-[1.35em]
            " href={"#application-" + target}>
              {action}
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M3 12h17m-7-7 7 7-7 7" />
              </svg>
            </a>
          </div>
        </article>
      ))}
    </section>
  );
}
