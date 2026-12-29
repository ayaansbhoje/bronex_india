import PageContent from "@/components/shared/PageContent";
import ContactHero from "@/components/contact/ContactHero";
import OfficeContact from "@/components/contact/OfficeContact";
import EnquiryForm from "@/components/contact/EnquiryForm";

export default function ContactView() {
  return (
    <PageContent className="
      quote-main flow-root [--quote-gutter:clamp(18px,4vw,58px)] pb-[clamp(43px,6vw,86px)] bg-white
      [&_:focus-visible]:outline-bronex-blue [&_:focus-visible]:outline-offset-[3px]
    ">
      <ContactHero />
      <section className="
        quote-contact w-[min(calc(100%_-_2_*_var(--quote-gutter)),1200px)] [margin:clamp(34px,5.4vw,76px)_auto_0]
        [&_:is(h2,h3)]:text-bronex-blue
      " aria-labelledby="contact-heading">
        <header className="
          quote-intro mb-[clamp(23px,3.2vw,42px)] [&_h2]:m-0 [&_h2]:text-bronex-blue
          [&_h2]:text-[length:clamp(1.9rem,3.35vw,3.15rem)] [&_h2]:font-[780] [&_h2]:leading-[1.07]
          [&_h2]:tracking-[-.045em] [&_p]:max-w-[52ch] [&_p]:[margin:10px_0_0] [&_p]:text-[#36516a]
          [&_p]:text-[length:clamp(1rem,1.3vw,1.13rem)] [&_p]:leading-[1.6]
        " data-reveal-section="" data-reveal="stagger">
          <h2 id="contact-heading">Talk to our team</h2>
          <p>Tell us what you need and we’ll help you find the right pump, motor or investment casting for your application.</p>
        </header>
        <div className="
          quote-layout grid grid-cols-[minmax(0,1.08fr)_minmax(0,.92fr)] [align-items:start]
          gap-[clamp(24px,5.5vw,90px)] max-[761px]:grid-cols-[minmax(0,1fr)]
        ">
          <OfficeContact />
          <section className="
            quote-card min-w-0 p-[clamp(22px,3.5vw,46px)] [border:1px_solid_#e1e9f3] rounded-[var(--radius)] bg-white
            shadow-[0_7px_24px_#1426410c] [&_h3]:[margin:0_0_14px] [&_h3]:text-bronex-blue
            [&_h3]:text-[length:clamp(1.35rem,2.1vw,1.8rem)] [&_h3]:leading-[1.15] [&_h3]:tracking-[-.035em]
            [&_#enquiry-title]:scroll-mt-[1rem]
          " aria-labelledby="enquiry-title" data-reveal="fade">
            <h3 id="enquiry-title">Send an enquiry</h3>
            <EnquiryForm />
          </section>
        </div>
      </section>
    </PageContent>
  );
}
