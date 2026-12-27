import Link from "next/link";

export default function ConnectWithUs({
  title = "Tell us how we can help.",
  description = "Share your pump, motor or investment casting requirements with our team. We’ll help you find the right fit for your application.",
}) {
  return (
    <section className="enquiry-section" id="connect-with-us" aria-labelledby="connect-title">
      <div className="enquiry-panel" data-reveal="stagger">
        <div>
          <p className="enquiry-kicker">Connect with Us</p>
          <h2 id="connect-title">{title}</h2>
          <p>{description}</p>
        </div>
        <Link className="enquiry-action" href="/contact">Request a Quote</Link>
      </div>
    </section>
  );
}
