import Link from "next/link";

export default function ConnectWithUs({
  title = "Tell us how we can help.",
  description = "Share your pump, motor or investment casting requirements with our team. We’ll help you find the right fit for your application.",
}) {
  return (
    <section className="enquiry-section [padding:clamp(18px,3vw,42px)_clamp(18px,5vw,72px)_clamp(30px,4vw,58px)] bg-white" id="connect-with-us" aria-labelledby="connect-title">
      <div className="
        enquiry-panel relative isolate overflow-hidden grid grid-cols-[minmax(0,1fr)_auto] items-center
        gap-[clamp(22px,5vw,70px)] max-w-[1060px] mx-auto p-[clamp(25px,4.1vw,55px)]
        [border:1px_solid_var(--clearwater-line)] rounded-[var(--radius)] bg-light-section text-ink
        before:absolute before:z-[-1] before:[inset:0_0_0_56%]
        before:[background:repeating-radial-gradient(ellipse_at_101%_118%,transparent_0_23px,#6099ba27_24px_25px,transparent_26px_38px)]
        before:[mask-image:linear-gradient(to_right,transparent_0%,#000_70%)] before:content-['']
        before:pointer-events-none [&_h2]:m-0 [&_h2]:text-[length:clamp(1.62rem,3.2vw,2.85rem)] [&_h2]:font-[780]
        [&_h2]:tracking-[-.043em] [&_h2]:leading-[1.09] [&_h2]:text-balance [&_h2]:text-bronex-blue
        [&_p:last-child]:max-w-[34em] [&_p:last-child]:mt-[11px] [&_p:last-child]:text-body-blue
        [&_p:last-child]:text-[length:1rem] [&_p:last-child]:leading-[1.53] max-[641px]:grid-cols-[1fr]
        max-[641px]:[justify-items:start] max-[641px]:before:opacity-55
      " data-reveal="stagger">
        <div>
          <p className="enquiry-kicker [margin:0_0_7px] text-clearwater text-[length:.8125rem] font-[780] tracking-[.1em] uppercase">Connect with Us</p>
          <h2 id="connect-title">{title}</h2>
          <p>{description}</p>
        </div>
        <Link className="
          enquiry-action inline-flex items-center justify-center min-h-[48px] py-3 px-5
          [border:1px_solid_transparent] rounded-[7px] bg-clearwater text-[#f8fbff] [font-family:inherit] font-[750]
          leading-[1.25] text-center no-underline cursor-pointer [transition:background_.2s_ease]
          [&:hover]:bg-[#235772] focus-visible:[outline:2px_solid_#245c80] focus-visible:outline-offset-[3px]
          motion-safe:[transition:background-color_.3s_ease,border-color_.3s_ease,color_.3s_ease,transform_.4s_var(--home-ease),box-shadow_.4s_ease]
          [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:[&:hover]:[transform:translateY(-3px)]
          [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:[&:hover]:shadow-[0_8px_18px_#0a294723]
        " href="/contact">Request a Quote</Link>
      </div>
    </section>
  );
}
