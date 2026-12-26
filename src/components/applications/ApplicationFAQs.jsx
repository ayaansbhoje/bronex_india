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
    <section className="sector-wrap sector-faq" aria-labelledby="sector-faq-title">
      <h2 className="sector-heading" id="sector-faq-title" data-reveal="fade">Frequently asked questions</h2>
      <div data-reveal="stagger">
        {questions.map(({ title, answer }) => (
          <details key={title}>
            <summary>{title}</summary>
            <p className="sector-text sector-change">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
