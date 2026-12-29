import { office } from "@/components/shared/office";

const officeRowClasses = `
  [.quote-office_&]:py-[15px] [.quote-office_&]:px-0 [.quote-office_&]:[border-top:1px_solid_#dce5f0]
  [.quote-office_&_h3]:[margin:0_0_8px] [.quote-office_&_strong]:block [.quote-office_&_strong]:mb-[5px]
  [.quote-office_&_strong]:font-[750]
`;

export default function OfficeContact() {
  return (
    <section className="
      quote-office min-w-0 text-[#294460] [&_h3]:[margin:0_0_14px] [&_h3]:text-bronex-blue
      [&_h3]:text-[length:clamp(1.35rem,2.1vw,1.8rem)] [&_h3]:leading-[1.15] [&_h3]:tracking-[-.035em]
    " aria-labelledby="office-title" data-reveal="fade">
      <iframe className="
        quote-map block w-full h-[clamp(230px,23vw,310px)] mb-4.5 [border:1px_solid_#cfdbef]
        rounded-[var(--radius)] bg-[#ecf3fb]
      " title="Google Maps view of the Bronex Mumbai office address"
        width="660" height="355" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
        src={office.map} allowFullScreen />
      <address className="
        office-details [&_a]:text-inherit [&_a]:no-underline [&_a]:[overflow-wrap:anywhere] [&_a:hover]:text-white
        [&_a:hover]:underline [&_a:hover]:underline-offset-[3px] text-[length:.9375rem] leading-[1.48] grid
        [justify-items:start] gap-[9px] [font-style:normal] [&_a:first-child]:underline
        [&_a:first-child]:[text-decoration-color:#7694a8] [&_a:first-child]:underline-offset-[3px]
        [.quote-office_&]:block [.quote-office_&]:justify-items-stretch [.quote-office_&_a]:text-[#294f90]
        [.quote-office_&_a]:underline [.quote-office_&_a]:[text-decoration-color:#a6bbd8]
        [.quote-office_&_a]:underline-offset-[4px]
      ">
        <div className={`office-row ${officeRowClasses}`}>
          <h3 id="office-title">Mumbai Office</h3>
          <p className="quote-street [.quote-office_.office-details_&]:m-0 [.quote-office_.office-details_&]:leading-[1.6]">E-20, C.S.T. Road<br />Behind Kurla Bus Depot<br />Kurla West, Mumbai, Maharashtra</p>
          <a className="quote-directions [.quote-office_&]:inline-block [.quote-office_&]:mt-2.5 [.quote-office_&]:font-[750]" href={office.directions} target="_blank" rel="noopener">
            Open in Google Maps <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className={`office-row ${officeRowClasses}`}>
          <strong>Email</strong>
          <a href={"mailto:" + office.email}>{office.email}</a>
        </div>
        <div className={`office-row ${officeRowClasses}`}>
          <strong>Phone</strong>
          <a href={"tel:" + office.phone.replaceAll(" ", "")}>{office.phone}</a>
        </div>
      </address>
    </section>
  );
}
