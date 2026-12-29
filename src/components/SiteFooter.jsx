import Link from "next/link";
import Image from "next/image";
import { office } from "@/components/shared/office";

const footerHeadingClasses = "[margin:0_0_12px] text-[#f6fbff] text-[length:1rem] font-[770] leading-[1.25]";

export default function SiteFooter() {
  return (
    <footer className="site-footer bg-footer-blue text-[#f3f9ff]" id="site-footer">
      <div className="footer-inner max-w-[1204px] mx-auto px-[clamp(18px,5vw,72px)]">
        <div className="
          footer-grid grid grid-cols-[1.02fr_.8fr_1.22fr_.78fr] gap-[clamp(24px,4.4vw,58px)]
          [padding-block:clamp(34px,5vw,62px)_clamp(30px,3.6vw,46px)] max-[881px]:grid-cols-2
          max-[481px]:[gap:24px_19px] max-[481px]:grid-cols-[minmax(0,.88fr)_minmax(0,1.12fr)]
        ">
          <div className="footer-brand-block max-[481px]:[grid-column:1_/_-1]">
            <Link className="
              footer-brand inline-flex items-center min-h-[34px] [&_img]:block [&_img]:w-[clamp(121px,13vw,165px)]
              [&_img]:max-w-full [&_img]:h-auto
            " href="/#home" aria-label="Bronex home"><Image src="/assets/bronex-logo.png" alt="Bronex" loading="eager" width={2172} height={724} unoptimized /></Link>
            <p className="footer-summary max-w-[20em] [margin:11px_0_0] text-[#e2ebfa] text-[length:.9375rem] leading-[1.52]">Submersible pumps, motors and precision investment castings.</p>
          </div>
          <nav aria-label="Footer sitemap">
            <h2 className={`footer-heading ${footerHeadingClasses}`}>Explore</h2>
            <ul className="
              footer-list grid [justify-items:start] gap-[7px] m-0 p-0 list-none [&_a]:text-inherit [&_a]:no-underline
              [&_a]:text-[length:.9375rem] [&_a]:leading-[1.48] [&_a:hover]:text-white [&_a:hover]:underline
              [&_a:hover]:underline-offset-[3px] max-[481px]:gap-[9px]
            ">
              <li><Link href="/#home">Home</Link></li>
              <li><Link href="/#products">Solutions</Link></li>
              <li><Link href="/applications">Applications</Link></li>
              <li><a href="/previews/investment-castings.html">Investment Castings</a></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/contact">Request a Quote</Link></li>
            </ul>
          </nav>
          <div>
            <h2 className={`footer-heading ${footerHeadingClasses}`}>Mumbai Office</h2>
            <address className="
              office-details [&_a]:text-inherit [&_a]:no-underline [&_a]:[overflow-wrap:anywhere] [&_a:hover]:text-white
              [&_a:hover]:underline [&_a:hover]:underline-offset-[3px] text-[length:.9375rem] leading-[1.48] grid
              [justify-items:start] gap-[9px] [font-style:normal] [&_a:first-child]:underline
              [&_a:first-child]:[text-decoration-color:#7694a8] [&_a:first-child]:underline-offset-[3px]
              [.quote-office_&]:block [.quote-office_&]:justify-items-stretch [.quote-office_&_a]:text-[#294f90]
              [.quote-office_&_a]:underline [.quote-office_&_a]:[text-decoration-color:#a6bbd8]
              [.quote-office_&_a]:underline-offset-[4px]
            ">
              <a href={office.directions}>E-20, C.S.T. Road<br />Behind Kurla Bus Depot<br />Kurla West, Mumbai, Maharashtra</a>
              <a href={"tel:" + office.phone.replaceAll(" ", "")}>{office.phone}</a>
              <a href={"mailto:" + office.email}>{office.email}</a>
            </address>
          </div>
          <div className="footer-social-block max-[481px]:[grid-column:1_/_-1]">
            <h2 className={`footer-heading ${footerHeadingClasses}`}>Follow Bronex</h2>
            <ul className="
              footer-socials flex flex-wrap gap-[7px] m-0 p-0 list-none [&_svg]:block [&_svg]:w-[17px] [&_svg]:h-[17px]
              [&_li]:grid [&_li]:place-items-center [&_li]:w-8.5 [&_li]:h-8.5 [&_li]:[border:1px_solid_#8da7ce]
              [&_li]:rounded-[7px] [&_li]:text-[#edf6ff]
            " aria-describedby="footer-social-note" role="list">
              <li title="LinkedIn link pending"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="LinkedIn"><path d="M5 9v10M5 5.3v.2M10 19V9m0 3.2a3.7 3.7 0 0 1 7.4 0V19" /></svg></li>
              <li title="Instagram link pending"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Instagram"><rect x="3.5" y="3.5" width="17" height="17" rx="4.4" /><circle cx="12" cy="12" r="3.5" /><path d="M17.2 6.9h.01" /></svg></li>
              <li title="Facebook link pending"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Facebook"><path d="M15.8 4H14a3 3 0 0 0-3 3v13m-3-9.5h7.3" /></svg></li>
            </ul>
            <p className="footer-social-note [margin:8px_0_0] text-[#e2ebfa] text-[length:.8125rem] leading-[1.4]" id="footer-social-note">Profile links pending.</p>
          </div>
        </div>
        <div className="
          footer-bottom [&_a]:text-inherit [&_a]:no-underline [&_a:hover]:text-white [&_a:hover]:underline
          [&_a:hover]:underline-offset-[3px] flex flex-wrap justify-between [gap:10px_26px] [padding:16px_0_20px]
          [border-top:1px_solid_#819bc1] text-[#e2ebfa] text-[length:.875rem] border-[#819bc1] [&_p]:m-0
        ">
          <p>&copy; 2026 Bronex. All rights reserved.</p>
          <a href="#main-content">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
