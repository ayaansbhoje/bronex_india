"use client";

import Link from "next/link";
import Image from "next/image";
import useSectionEffect from "./home/useSectionEffect";
import { setupNavigation } from "../../public/navigation.js";

function setupSection({ root, on, onCleanup }) {
  onCleanup(setupNavigation(root));
  const navbar = root;
  const menu = navbar.querySelector('.mobile-menu');

  function setMenu(open) {
    navbar.classList.toggle('menu-open', open);
    menu.setAttribute('aria-expanded', String(open));
  }

  function syncNavbar() {
    navbar.classList.toggle('is-scrolled', window.scrollY > 50);
  }

  on(window, 'scroll', syncNavbar, { passive: true });
  on(menu, 'click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  for (const link of navbar.querySelectorAll('a')) {
    on(link, 'click', () => setMenu(false));
  }
  on(document, 'keydown', (event) => {
    if (event.key === 'Escape' && navbar.classList.contains('menu-open')) {
      setMenu(false);
      menu.focus();
    }
  });
  syncNavbar();
}

export default function SiteHeader() {
  const sectionRef = useSectionEffect(setupSection);

  return (
    <header ref={sectionRef} className="navbar">
      <Link className="brand" href="/#home" aria-label="Bronex home"><Image src="/assets/bronex-logo.png" alt="Bronex" loading="eager" width={2172} height={724} unoptimized /></Link>
      <button className="mobile-menu" type="button" aria-controls="nav-links" aria-expanded="false">Menu</button>
      <nav className="nav-links" id="nav-links" aria-label="Main navigation">
        <Link className="nav-link" href="/#products">Products</Link>
        <Link className="nav-link" href="/#applications">Applications</Link>
        <a className="nav-link" href="/previews/about.html">About Us</a>
        <a className="nav-link" href="/previews/investment-castings.html">Casting</a>
        <a className="nav-link nav-catalogue" href="/previews/request-a-quote.html?catalogue=1#enquiry-title">Catalogue</a>
      </nav>
      <a className="button button-outline nav-cta" href="/previews/request-a-quote.html">Get in Touch</a>
    </header>
  );
}
