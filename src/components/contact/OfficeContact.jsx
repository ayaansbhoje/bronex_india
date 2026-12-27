import { office } from "@/components/shared/office";

export default function OfficeContact() {
  return (
    <section className="quote-office" aria-labelledby="office-title" data-reveal="fade">
      <iframe className="quote-map" title="Google Maps view of the Bronex Mumbai office address"
        width="660" height="355" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
        src={office.map} allowFullScreen />
      <address className="office-details">
        <div className="office-row">
          <h3 id="office-title">Mumbai Office</h3>
          <p className="quote-street">E-20, C.S.T. Road<br />Behind Kurla Bus Depot<br />Kurla West, Mumbai, Maharashtra</p>
          <a className="quote-directions" href={office.directions} target="_blank" rel="noopener">
            Open in Google Maps <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="office-row">
          <strong>Email</strong>
          <a href={"mailto:" + office.email}>{office.email}</a>
        </div>
        <div className="office-row">
          <strong>Phone</strong>
          <a href={"tel:" + office.phone.replaceAll(" ", "")}>{office.phone}</a>
        </div>
      </address>
    </section>
  );
}
