import { IrrigationDrawing, TankDrawing, PlantDrawing } from "./SiteDrawings";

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
    <section className="sector-wrap sector-space challenges" id="field-questions" aria-labelledby="field-title">
      <header className="challenge-intro" data-reveal-section="" data-reveal="stagger">
        <p className="sector-label">Pump selection</p>
        <h2 className="sector-heading" id="field-title">Questions<br /><span>from the field</span></h2>
        <p className="sector-text">A sprinkler at the end of a field, a tank above a town, two lines on a factory floor. Here’s how we work out what each site needs from its pump.</p>
      </header>
      {challenges.map(({ role, profession, question, answer, Drawing, target, action }) => (
        <article key={target} className="challenge-panel" data-reveal-section="">
          <div className="challenge-drawing" data-reveal="fade" aria-hidden="true">
            <Drawing />
          </div>
          <div className="challenge-copy" data-reveal="stagger">
            <h3 className="sector-heading">{role} <span>{profession}</span></h3>
            <p className="challenge-question">{question}</p>
            <p className="sector-text">{answer}</p>
            <a className="button challenge-action" href={"#application-" + target}>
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
