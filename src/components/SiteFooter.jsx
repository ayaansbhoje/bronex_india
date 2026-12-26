import Link from "next/link";

import Image from "next/image";

export default function SiteFooter() {
  return (
    <footer className="site-footer" id="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand-block">
            <Link className="footer-brand" href="/#home" aria-label="Bronex home"><Image src="/assets/bronex-logo.png" alt="Bronex" loading="eager" width={2172} height={724} unoptimized /></Link>
            <p className="footer-summary">Submersible pumps, motors and precision investment castings.</p>
          </div>
          <nav aria-label="Footer sitemap">
            <h2 className="footer-heading">Explore</h2>
            <ul className="footer-list">
              <li><Link href="/#home">Home</Link></li>
              <li><Link href="/#products">Solutions</Link></li>
              <li><Link href="/applications">Applications</Link></li>
              <li><a href="/previews/investment-castings.html">Investment Castings</a></li>
              <li><Link href="/about">About Us</Link></li>
              <li><a href="/previews/request-a-quote.html">Request a Quote</a></li>
            </ul>
          </nav>
          <div>
            <h2 className="footer-heading">Mumbai Office</h2>
            <address className="office-details">
              <a href="https://www.google.com/maps/search/?api=1&amp;query=E-20%2C+C.S.T.+Road%2C+Behind+Kurla+Bus+Depot%2C+Kurla+West%2C+Mumbai">E-20, C.S.T. Road<br />Behind Kurla Bus Depot<br />Kurla West, Mumbai, Maharashtra</a>
              <a href="tel:+912226524101">+91 22 2652 4101</a>
              <a href="mailto:bronexpumps@gmail.com">bronexpumps<wbr />@gmail.com</a>
            </address>
          </div>
          <div className="footer-social-block">
            <h2 className="footer-heading">Follow Bronex</h2>
            <ul className="footer-socials" aria-describedby="footer-social-note" role="list">
              <li title="LinkedIn link pending"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="LinkedIn"><path d="M5 9v10M5 5.3v.2M10 19V9m0 3.2a3.7 3.7 0 0 1 7.4 0V19" /></svg></li>
              <li title="Instagram link pending"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Instagram"><rect x="3.5" y="3.5" width="17" height="17" rx="4.4" /><circle cx="12" cy="12" r="3.5" /><path d="M17.2 6.9h.01" /></svg></li>
              <li title="Facebook link pending"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Facebook"><path d="M15.8 4H14a3 3 0 0 0-3 3v13m-3-9.5h7.3" /></svg></li>
            </ul>
            <p className="footer-social-note" id="footer-social-note">Profile links pending.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Bronex. All rights reserved.</p>
          <a href="#main-content">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
