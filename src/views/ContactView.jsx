import PageContent from "@/components/shared/PageContent";
import ContactHero from "@/components/contact/ContactHero";
import OfficeContact from "@/components/contact/OfficeContact";
import EnquiryForm from "@/components/contact/EnquiryForm";

export default function ContactView() {
  return (
    <PageContent className="quote-main">
      <ContactHero />
      <section className="quote-contact" aria-labelledby="contact-heading">
        <header className="quote-intro" data-reveal-section="" data-reveal="stagger">
          <h2 id="contact-heading">Talk to our team</h2>
          <p>Tell us what you need and we’ll help you find the right pump, motor or investment casting for your application.</p>
        </header>
        <div className="quote-layout">
          <OfficeContact />
          <section className="quote-card" aria-labelledby="enquiry-title" data-reveal="fade">
            <h3 id="enquiry-title">Send an enquiry</h3>
            <EnquiryForm />
          </section>
        </div>
      </section>
    </PageContent>
  );
}
