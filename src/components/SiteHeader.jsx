"use client";

import Link from "next/link";
import Image from "next/image";
import useSectionEffect from "./shared/useSectionEffect";
import { setupNavigation } from "../../public/navigation.js";

const dropdownClasses = `
  [&_.bn-panel]:[background:var(--nav-glass)] [&_.bn-panel]:[-webkit-backdrop-filter:var(--nav-blur)]
  [&_.bn-panel]:[backdrop-filter:var(--nav-blur)] [&_.bn-panel]:absolute
  [&_.bn-panel]:top-[calc(100%_+_8px)] [&_.bn-panel]:[inset-inline:var(--dropdown-edge)]
  [&_.bn-panel]:max-h-[calc(100dvh_-_152px)] [&_.bn-panel]:overflow-y-auto
  [&_.bn-panel]:[overscroll-behavior:contain]
  [&_.bn-panel]:[padding:clamp(28px,2.5vw,46px)_var(--nav-gutter)]
  [&_.bn-panel]:[border:1px_solid_#eaf3f955] [&_.bn-panel]:rounded-[inherit] [&_.bn-panel]:text-white
  [&_.bn-panel]:shadow-[0_16px_32px_#031f3920] [&_.bn-panel]:text-left
  [&_.bn-panel]:text-[length:clamp(15px,1.13vw,18px)] [&_.bn-panel]:font-semibold
  [&_.bn-panel]:leading-[1.38] motion-safe:[&_.bn-panel]:animate-[bronex-nav-fade_.3s_ease-out]
  [&_.bn-panel[hidden]]:hidden [&_.bn-panel_[hidden]]:hidden
  [&_.bn-panel_:focus-visible]:[outline:2px_solid_var(--ice,#c2e6fa)]
  [&_.bn-panel_:focus-visible]:outline-offset-[2px] [&_.bn-columns]:grid
  [&_.bn-columns]:grid-cols-[minmax(0,1.3fr)_minmax(125px,.55fr)_minmax(0,1.12fr)]
  [&_.bn-columns]:gap-[clamp(20px,2.35vw,44px)] [&_.bn-directory]:grid [&_.bn-directory]:grid-cols-2
  [&_.bn-directory]:gap-[clamp(20px,2.35vw,44px)] [&_.bn-directory]:gap-y-0
  [&_.bn-directory]:[align-content:start] [&_.bn-castings]:[grid-column:span_2]
  [&_.bn-directory_.bn-label]:[grid-column:1_/_-1] [&_.bn-feature]:hidden
  min-[1140px]:[&_.bn-columns]:grid-cols-[minmax(0,1.25fr)_minmax(118px,.51fr)_minmax(0,1.04fr)_minmax(0,1.34fr)]
  min-[1140px]:[&_.bn-feature]:block min-[1140px]:[&_.bn-feature]:w-full
  min-[1140px]:[&_.bn-feature]:aspect-[2.25] min-[1140px]:[&_.bn-feature]:object-cover
  min-[1140px]:[&_.bn-directory_.bn-feature]:[grid-column:3]
  min-[1140px]:[&_.bn-directory_.bn-feature]:[grid-row:1_/_span_4]
  min-[1140px]:[&_.bn-directory]:grid-cols-[1fr_1fr_1.15fr]
  min-[1140px]:[&_.bn-directory_.bn-label]:[grid-column:1_/_3] [&_.bn-label]:[margin:0_0_12px]
  [&_.bn-label]:text-[#e3f1fb] [&_.bn-label]:tracking-[.14em] [&_.bn-label]:uppercase
  [&_.bn-label]:font-bold [&_.bn-label]:text-[length:.72rem] [&_.bn-overview]:block
  [&_.bn-overview]:items-center [&_.bn-overview]:gap-3.5 [&_.bn-overview]:text-left [&_.bn-overview]:p-0
  [&_.bn-overview]:w-full [&_.bn-overview]:min-h-[48px] [&_.bn-overview]:text-[color:var(--ice,#c2e6fa)]
  [&_.bn-overview]:[font-family:inherit] [&_.bn-overview]:no-underline [&_.bn-overview]:[border:0]
  [&_.bn-overview]:[background:none] [&_.bn-overview]:cursor-pointer [&_.bn-overview]:[align-self:start]
  [&_.bn-overview]:text-[length:1em] [&_.bn-option::after]:content-['→'] [&_.bn-option::after]:ml-auto
  [&_.bn-option::after]:text-[#e3f1fb] [&_.bn-option::after]:font-medium [&_.bn-option::after]:invisible
  [&_.bn-row::after]:content-['↗'] [&_.bn-row::after]:ml-auto [&_.bn-row::after]:text-[#e3f1fb]
  [&_.bn-row::after]:font-medium [&_.bn-option[aria-pressed=true]::after]:visible
  [&_.bn-option[aria-pressed=true]::after]:text-[color:var(--ice,#c2e6fa)]
  [&_.bn-panel_:is(.bn-option[aria-pressed=true],a:hover,button:hover,:focus-visible)]:text-[color:var(--ice,#c2e6fa)]
  [&_.bn-panel_:is(.bn-option,.bn-row):hover::after]:text-[color:var(--ice,#c2e6fa)]
  [&_.bn-overview_.bn-feature]:mb-[15px] [&_.bn-overview:hover]:underline [&_.bn-number]:min-w-[2em]
  [&_.bn-number]:text-[color:var(--ice,#c2e6fa)] [&_.bn-number]:font-[750]
  [&_.bn-number]:[font-variant-numeric:tabular-nums] max-[911px]:[&_.bn-columns]:block
  max-[911px]:[&_.bn-directory]:block max-[911px]:[&_.bn-columns>:not(:first-child)]:mt-3.5
  max-[911px]:[&_.bn-label]:mb-[5px] max-[911px]:[&_.bn-label]:text-[length:.66rem]
  max-[911px]:[&_.bn-overview]:gap-2 max-[911px]:[&_.bn-overview]:min-h-[44px]
  max-[911px]:[&_.bn-overview]:py-2 max-[911px]:[&_.bn-overview]:px-0 max-[911px]:[&_.bn-overview]:flex
  max-[911px]:[&_.bn-overview]:text-[length:.9rem] max-[911px]:[&_.bn-frequency_.bn-option]:inline-flex
  max-[911px]:[&_.bn-frequency_.bn-option]:justify-center max-[911px]:[&_.bn-frequency_.bn-option]:w-[47%]
  max-[911px]:[&_.bn-frequency_.bn-option]:[border:1px_solid_#cbdcea]
  max-[911px]:[&_.bn-frequency_.bn-option]:rounded-[7px]
  max-[911px]:[&_.bn-frequency_.bn-option::after]:hidden
  max-[911px]:[&_.bn-frequency_.bn-option+.bn-option]:ml-[4%]
  max-[911px]:[&_.bn-panel_.bn-frequency_.bn-option[aria-pressed=true]]:[background:var(--ice,#c2e6fa)]
  max-[911px]:[&_.bn-panel_.bn-frequency_.bn-option[aria-pressed=true]]:text-[#102c46]
  [&_:is(.bn-option,.bn-row)]:flex [&_:is(.bn-option,.bn-row)]:items-center
  [&_:is(.bn-option,.bn-row)]:gap-3.5 [&_:is(.bn-option,.bn-row)]:text-left
  [&_:is(.bn-option,.bn-row)]:py-[13px] [&_:is(.bn-option,.bn-row)]:px-0 [&_:is(.bn-option,.bn-row)]:w-full
  [&_:is(.bn-option,.bn-row)]:min-h-[48px] [&_:is(.bn-option,.bn-row)]:text-inherit
  [&_:is(.bn-option,.bn-row)]:[font-family:inherit] [&_:is(.bn-option,.bn-row)]:no-underline
  [&_:is(.bn-option,.bn-row)]:[background:none] [&_:is(.bn-option,.bn-row)]:cursor-pointer
  [&_:is(.bn-option,.bn-row)]:[border-style:solid] [&_:is(.bn-option,.bn-row)]:[border-width:0_0_1px]
  [&_:is(.bn-option,.bn-row)]:[border-color:currentColor_currentColor_#d2e9fa55]
  max-[911px]:[&_:is(.bn-option,.bn-row)]:gap-2 max-[911px]:[&_:is(.bn-option,.bn-row)]:min-h-[44px]
  max-[911px]:[&_:is(.bn-option,.bn-row)]:py-2 max-[911px]:[&_:is(.bn-option,.bn-row)]:px-0
`;

const navLinkClasses = `
  inline-flex items-center min-h-[44px] p-0 text-[color:var(--white)] no-underline whitespace-nowrap
  bg-transparent [border:0] cursor-pointer font-[550] [transition:color_.2s_ease] [.navbar_&:hover]:text-ice
  max-[911px]:[.nav-links_&]:[justify-content:start] max-[911px]:[.nav-links_&]:py-px
  max-[911px]:[.nav-links_&]:px-1.5 [.navbar_.nav-links>&]:gap-[.46em]
  [.navbar_.nav-links>&]:text-[length:clamp(.95rem,1.36vw,1.45rem)]
  [.navbar_&[aria-expanded]::after]:content-[''] [.navbar_&[aria-expanded]::after]:w-[.36em]
  [.navbar_&[aria-expanded]::after]:h-[.36em]
  [.navbar_&[aria-expanded]::after]:[border:0_solid_currentColor]
  [.navbar_&[aria-expanded]::after]:[transform:translateY(-.1em)_rotate(45deg)]
  [.navbar_&[aria-expanded]::after]:[border-bottom-width:1.5px]
  [.navbar_&[aria-expanded]::after]:[border-right-width:1.5px]
  [.navbar_&[aria-expanded=true]]:text-[color:var(--ice,#c2e6fa)]
  [.navbar_&[aria-expanded=true]::after]:[transform:translateY(.11em)_rotate(225deg)]
  max-[911px]:[.navbar_.nav-links>&]:text-[length:1rem]
  max-[911px]:[.navbar_&[aria-expanded]::after]:ml-auto
  max-[911px]:[.navbar_&[aria-expanded]::after]:mr-[5px]
`;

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
    <header ref={sectionRef} className={`
      navbar fixed z-8 [inset:clamp(14px,2vw,31px)_max(var(--edge),clamp(18px,2.9vw,53px))_auto]
      min-h-[clamp(65px,5.6vw,98px)] grid grid-cols-[1fr_auto_1fr] items-center gap-5
      [padding:10px_clamp(16px,1.55vw,28px)] [border:1px_solid_#eaf3f966] rounded-[clamp(9px,.85vw,15px)]
      bg-transparent [-webkit-backdrop-filter:none] [backdrop-filter:none] shadow-[0_8px_24px_#03101f1f]
      [--ice:#c2e6fa] [transition:background_.28s_ease,min-height_.28s_ease,top_.28s_ease,box-shadow_.28s_ease]
      [--nav-inset:clamp(18px,2.9vw,53px)]
      [--nav-gutter:max(clamp(16px,1.55vw,28px),(100vw_-_1640px)_/_2_-_var(--nav-inset))] [--dropdown-edge:-1px]
      [--nav-glass:#28343daf] [--nav-blur:blur(14px)_saturate(1.16)] [inset-inline:var(--nav-inset)]
      [&_:focus-visible]:outline-ice [&.is-scrolled]:top-2.5 [&.is-scrolled]:min-h-[62px]
      [&.is-scrolled]:shadow-[0_7px_24px_#18384a35] max-[911px]:[inset:10px_12px_auto]
      max-[911px]:grid-cols-[minmax(0,1fr)_auto_auto] max-[911px]:gap-[9px] max-[911px]:min-h-[59px]
      max-[911px]:py-[7px] max-[911px]:px-2.5 max-[911px]:[--nav-inset:12px] max-[911px]:[--nav-gutter:10px]
      max-[911px]:[&.is-scrolled]:top-[7px] max-[911px]:[&.is-scrolled]:min-h-[59px] before:content-['']
      before:absolute before:inset-0 before:z-[-1] before:rounded-[inherit] before:pointer-events-none
      before:[background:var(--nav-glass)] before:[-webkit-backdrop-filter:var(--nav-blur)]
      before:[backdrop-filter:var(--nav-blur)]
      min-[911px]:[&:has(.nav-link[aria-expanded=true])::after]:content-['']
      min-[911px]:[&:has(.nav-link[aria-expanded=true])::after]:absolute
      min-[911px]:[&:has(.nav-link[aria-expanded=true])::after]:[inset:100%_0_auto]
      min-[911px]:[&:has(.nav-link[aria-expanded=true])::after]:h-2
      motion-safe:animate-[bronex-nav-fade_.55s_ease-out] ${dropdownClasses}
    `}>
      <Link className="
        brand inline-flex min-w-0 w-max items-center [&_img]:w-[clamp(130px,12.1vw,212px)] [&_img]:h-auto
        max-[691px]:[&_img]:w-[clamp(89px,23vw,132px)] max-[911px]:[&_img]:w-[clamp(89px,23vw,132px)]
      " href="/#home" aria-label="Bronex home"><Image src="/assets/bronex-logo.png" alt="Bronex" loading="eager" width={2172} height={724} unoptimized /></Link>
      <button className="
        mobile-menu hidden max-[911px]:inline-flex max-[911px]:items-center max-[911px]:justify-center
        max-[911px]:min-h-[44px] max-[911px]:px-[7px] max-[911px]:[border:0] max-[911px]:bg-transparent
        max-[911px]:text-[color:var(--white)] max-[911px]:cursor-pointer max-[911px]:text-[length:.875rem]
        max-[911px]:font-[650]
      " type="button" aria-controls="nav-links" aria-expanded="false">Menu</button>
      <nav className="
        nav-links flex gap-[clamp(18px,2.25vw,42px)] items-center rounded-[inherit] max-[911px]:hidden
        max-[911px]:[.navbar.menu-open_&]:absolute max-[911px]:[.navbar.menu-open_&]:top-[calc(100%_+_8px)]
        max-[911px]:[.navbar.menu-open_&]:grid max-[911px]:[.navbar.menu-open_&]:gap-0
        max-[911px]:[.navbar.menu-open_&]:[padding:8px_var(--nav-gutter)]
        max-[911px]:[.navbar.menu-open_&]:[border:1px_solid_#eaf3f955]
        max-[911px]:[.navbar.menu-open_&]:rounded-[inherit]
        max-[911px]:[.navbar.menu-open_&]:[inset-inline:var(--dropdown-edge)]
        max-[911px]:[.navbar.menu-open_&]:max-h-[calc(100dvh_-_88px)]
        max-[911px]:[.navbar.menu-open_&]:overflow-y-auto
        max-[911px]:[.navbar.menu-open_&]:[overscroll-behavior:contain]
        max-[911px]:[.navbar.menu-open_&]:grid-cols-[minmax(0,1fr)]
        max-[911px]:[.navbar.menu-open_&]:text-[color:white] [.navbar.menu-open_&]:[background:var(--nav-glass)]
        [.navbar.menu-open_&]:[-webkit-backdrop-filter:var(--nav-blur)]
        [.navbar.menu-open_&]:[backdrop-filter:var(--nav-blur)]
        motion-safe:[.navbar.menu-open_&]:animate-[bronex-nav-fade_.3s_ease-out]
        max-[911px]:[.navbar_&_.bn-panel]:static max-[911px]:[.navbar_&_.bn-panel]:w-full
        max-[911px]:[.navbar_&_.bn-panel]:max-h-none max-[911px]:[.navbar_&_.bn-panel]:p-3
        max-[911px]:[.navbar_&_.bn-panel]:[border:1px_solid_#eaf3f943]
        max-[911px]:[.navbar_&_.bn-panel]:rounded-[12px] max-[911px]:[.navbar_&_.bn-panel]:bg-[#081e3138]
        max-[911px]:[.navbar_&_.bn-panel]:[-webkit-backdrop-filter:none]
        max-[911px]:[.navbar_&_.bn-panel]:[backdrop-filter:none]
        max-[911px]:[.navbar_&_.bn-panel]:text-[length:.9rem] max-[911px]:[.navbar_&_.bn-panel]:mb-1.5
        max-[911px]:[.navbar_&_.bn-panel]:shadow-none
      " id="nav-links" aria-label="Main navigation">
        <Link className={`nav-link ${navLinkClasses}`} href="/products">Products</Link>
        <Link className={`nav-link ${navLinkClasses}`} href="/applications">Applications</Link>
        <Link className={`nav-link ${navLinkClasses}`} href="/about">About Us</Link>
        <a className={`nav-link ${navLinkClasses}`} href="/previews/investment-castings.html">Casting</a>
        <Link className={`
          nav-link nav-catalogue [.navbar_&::before]:content-[''] [.navbar_&::before]:w-[1.08em]
          [.navbar_&::before]:h-[1.08em] [.navbar_&::before]:bg-current
          [.navbar_&::before]:[mask:url('/assets/catalogue.svg')_center/contain_no-repeat] ${navLinkClasses}
        `} href="/contact?catalogue=1#enquiry-title">Catalogue</Link>
      </nav>
      <Link className="
        button button-outline nav-cta inline-flex items-center justify-center gap-[.7em]
        [border:1px_solid_#f5fbffdc] rounded-[7px] py-[.48em] px-[1.1em] cursor-pointer text-center no-underline
        font-semibold whitespace-nowrap
        [transition:background-color_.2s_ease,border-color_.2s_ease,color_.2s_ease] text-[color:var(--white)]
        bg-[#edf7ff0c] min-w-[clamp(145px,12.1vw,210px)] min-h-[42px] text-[length:clamp(.89rem,1.35vw,1.44rem)]
        leading-[1.05] [justify-self:end] [&:hover]:bg-[#ecf7ff28] [&:hover]:border-white max-[911px]:min-w-0
        max-[911px]:min-h-[44px] max-[911px]:px-[9px] max-[911px]:text-[length:.79rem]
      " href="/contact">Get in Touch</Link>
    </header>
  );
}
