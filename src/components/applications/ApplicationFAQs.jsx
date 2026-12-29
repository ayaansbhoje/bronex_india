const questions = [
  {
    title: "What information do I need for a pump enquiry?",
    answer: "Start with your water source, where the water needs to go and how much you need each day. For a borewell, include its diameter and the water level while pumping, if known.",
  },
  {
    title: "What if I don’t know the required flow or head?",
    answer: "Tell us the tank volume, how quickly you need to fill it, the height difference and the pipe length and diameter. We can use these details to estimate the flow and the lift your pump needs to provide.",
  },
  {
    title: "Can Bronex help replace an existing pump or motor?",
    answer: "Yes. Share the model number or the details on the nameplate, the bore size and what has changed on site. Our team can check the dimensions and operating requirements for a replacement.",
  },
  {
    title: "Do you offer both 50 Hz and 60 Hz equipment?",
    answer: "Yes. Bronex offers pump and motor ranges for both frequencies. Include your supply frequency, voltage and phase so we can confirm which models suit your installation.",
  },
  {
    title: "Which water details matter for industrial applications?",
    answer: "Include the temperature, suspended solids and any dissolved chemicals. The chemical plant applications shown here cover utility water. If the pump will handle a process liquid, send its composition for a separate materials review.",
  },
];

export default function ApplicationFAQs() {
  return (
    <section className="
      sector-wrap sector-faq w-[min(calc(100%_-_2_*_var(--sector-gutter)),1370px)] mx-auto grid
      grid-cols-[36%_1fr] gap-[7%] py-[clamp(44px,6vw,92px)] [&_h2]:text-[length:clamp(2.25rem,4.1vw,4.1rem)]
      [&_details]:[border-bottom:1px_solid_#ceddea] [&_summary]:flex [&_summary]:justify-between
      [&_summary]:items-center [&_summary]:gap-[1em] [&_summary]:py-[1.14em] [&_summary]:px-0
      [&_summary]:list-none [&_summary]:cursor-pointer [&_summary]:text-[length:clamp(1rem,1.35vw,1.32rem)]
      [&_summary]:tracking-[-.02em] [&_summary]:leading-[1.42] [&_summary]:font-bold
      [&_details:first-child_summary]:pt-0 [&_summary::-webkit-details-marker]:hidden
      [&_summary::after]:content-['+'] [&_summary::after]:text-bronex-blue
      [&_summary::after]:text-[length:1.5em] [&_summary::after]:font-[450] [&_summary::after]:leading-none
      [&_summary:hover]:text-bronex-blue [&_details[open]_summary]:text-bronex-blue
      [&_details[open]_summary::after]:content-['−'] [&_p]:[padding:0_2em_1.4em_0] max-[961px]:grid-cols-[1fr]
      max-[961px]:gap-10 max-[761px]:[&_p]:pr-0
    " aria-labelledby="sector-faq-title">
      <h2 className="
        sector-heading text-[length:clamp(2.4rem,4.65vw,4.6rem)] font-[780] tracking-[-.057em] leading-[1.065]
        text-bronex-blue text-balance [.sectors_&]:px-4.5 [.sectors_&]:text-[color:white]
        [.sectors_&]:tracking-[-.045em] [.sectors_&]:text-[length:clamp(2.15rem,3.55vw,4.55rem)]
        [.sectors_&]:font-[610]
      " id="sector-faq-title" data-reveal="fade">Frequently asked questions</h2>
      <div data-reveal="stagger">
        {questions.map(({ title, answer }) => (
          <details key={title}>
            <summary>{title}</summary>
            <p className="
              sector-text sector-change text-[#3e536a] text-[length:clamp(1rem,1.25vw,1.2rem)] leading-[1.65]
              [.challenge-intro_&]:mt-[clamp(24px,2.6vw,42px)] [.challenge-intro_&]:max-w-[54ch]
              [.challenge-intro_&]:text-pretty [.challenge-copy_&]:max-w-[44ch] [.challenge-copy_&]:text-pretty
              motion-safe:animate-[sector-in_.55s_var(--sector-ease)_backwards]
            ">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
