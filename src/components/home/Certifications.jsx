"use client";

import Image from "next/image";
import useSectionEffect, { revealThreshold } from "@/components/shared/useSectionEffect";

const credentialClasses = `
  flex [flex:1_0_min(232px,100%)] items-center justify-center gap-[clamp(13px,1.6vw,22px)]
  min-h-[clamp(91px,8.7vw,120px)] text-[color:var(--credential-blue)] text-left
  max-[722px]:[flex-basis:100%] motion-safe:[.credentials.is-animated_&]:relative
  motion-safe:[.credentials.is-animated_&]:[flex:none]
  motion-safe:[.credentials.is-animated_&]:w-[clamp(228px,34vw,440px)]
  motion-safe:[.credentials.is-animated_&::after]:absolute
  motion-safe:[.credentials.is-animated_&::after]:[inset-inline-end:0]
  motion-safe:[.credentials.is-animated_&::after]:w-px
  motion-safe:[.credentials.is-animated_&::after]:h-[37%]
  motion-safe:[.credentials.is-animated_&::after]:bg-[#dce7ed]
  motion-safe:[.credentials.is-animated_&::after]:content-['']
  [@media(max-width:721px)_and_(prefers-reduced-motion:reduce)]:[.credentials_.credential+&]:[border-top:1px_solid_#dce7ed]
`;

const credentialNameClasses = "block text-[length:clamp(1.13rem,1.7vw,1.52rem)] font-[780] tracking-[-.033em] leading-[1.15]";

function setupSection({ root, on, createObserver, onCleanup }) {
  const credentials = root;
  const credentialsTrack = credentials.querySelector('.credentials-track');
  const credentialsToggle = credentials.querySelector('.credentials-toggle');
  const credentialsCopy = credentialsTrack.firstElementChild.cloneNode(true);
  credentialsCopy.classList.add('credentials-copy');
  credentialsCopy.setAttribute('aria-hidden', 'true');
  credentialsTrack.append(credentialsCopy);
  onCleanup(() => credentialsCopy.remove());
  credentials.dataset.paused = 'false';
  credentials.dataset.visible = String(!('IntersectionObserver' in window));
  credentials.classList.add('is-animated');

  on(credentialsToggle, 'click', () => {
    const paused = credentials.dataset.paused === 'false';
    const label = paused ? 'Play certification animation' : 'Pause certification animation';
    credentials.dataset.paused = String(paused);
    credentialsToggle.setAttribute('aria-label', label);
    credentialsToggle.title = label;
    credentialsToggle.querySelector('[data-pause-icon]').toggleAttribute('hidden', paused);
    credentialsToggle.querySelector('[data-play-icon]').toggleAttribute('hidden', !paused);
  });

  if ('IntersectionObserver' in window) {
    const credentialsObserver = createObserver(([entry]) => {
      credentials.dataset.visible = String(entry.intersectionRatio >= revealThreshold);
    }, { threshold: revealThreshold });
    credentialsObserver.observe(credentials);
  }
}

export default function Certifications() {
  const sectionRef = useSectionEffect(setupSection);

  return (
    <section ref={sectionRef} className="
      credentials [--credential-blue:var(--clearwater)] [--credential-duration:34s]
      [padding:clamp(39px,5.6vw,78px)_var(--edge)_clamp(27px,3.4vw,49px)] bg-white text-ink text-center
      [&_h2]:px-3 [&_h2]:text-[length:clamp(1.45rem,2.6vw,2.75rem)] [&_h2]:font-[770] [&_h2]:tracking-[-.04em]
      [&_h2]:leading-[1.15] [&_h2]:text-balance [&_h2]:text-bronex-blue [&_.credentials-copy]:hidden
      max-[1031px]:[--credential-duration:24s] max-[722px]:[--credential-duration:19s]
      max-[722px]:[&:not(.is-animated)_.credential+.credential]:[border-top:1px_solid_#dce7ed]
    " id="certifications" aria-labelledby="certifications-title">
      <h2 id="certifications-title" data-reveal="fade">CERTIFICATIONS &amp; CONFORMITY</h2>
      <div className="
        credentials-window max-w-[1184px] [margin:clamp(24px,3.25vw,45px)_auto_0] [border-block:1px_solid_#dce7ed]
        motion-safe:[.credentials.is-animated_&]:overflow-hidden
        motion-safe:[.credentials.is-animated_&]:[mask-image:linear-gradient(to_right,transparent,#000_clamp(12px,5%,60px),#000_calc(100%_-_clamp(12px,5%,60px)),transparent)]
      " data-reveal="fade">
        <div className="
          credentials-track flex motion-safe:[.credentials.is-animated_&]:w-max
          motion-safe:[.credentials.is-animated_&]:animate-[credentials-scroll_var(--credential-duration)_linear_infinite]
          motion-safe:[.credentials.is-animated_&]:[animation-play-state:paused]
          motion-safe:[.credentials.is-animated[data-visible=true][data-paused=false]_&]:[animation-play-state:running]
        " id="certification-track">
          <ul className="
            credentials-list flex flex-1 flex-wrap justify-center min-w-0 m-0 p-0 list-none
            motion-safe:[.credentials.is-animated_&]:flex motion-safe:[.credentials.is-animated_&]:[flex:none]
            motion-safe:[.credentials.is-animated_&]:flex-nowrap
          " role="list">
            <li className={`credential ${credentialClasses}`}>
              <svg className="credential-mark block [flex:none] w-[clamp(37px,3.65vw,51px)] h-auto" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M24 4.5 40 10v12c0 9.6-6.2 16.8-16 21.5C14.2 38.8 8 31.6 8 22V10l16-5.5Z" />
                <path d="m16.5 24 4.7 4.7 10.4-10.4" />
              </svg>
              <div><strong className={`credential-name ${credentialNameClasses}`}>ISO 9001</strong><span className="credential-scope block mt-1 text-[#455d6b] text-[length:.875rem] leading-[1.25]">Quality management</span></div>
            </li>
            <li className={`credential ${credentialClasses}`}>

              <Image className="credential-mark block [flex:none] w-[clamp(37px,3.65vw,51px)] h-auto" src="/assets/ce-mark.png" alt="" width={204} height={146} unoptimized />
              <div><strong className={`credential-name ${credentialNameClasses}`}>CE marking</strong><span className="credential-scope block mt-1 text-[#455d6b] text-[length:.875rem] leading-[1.25]">EU product conformity</span></div>
            </li>
            <li className={`credential ${credentialClasses}`}>
              <svg className="credential-mark block [flex:none] w-[clamp(37px,3.65vw,51px)] h-auto" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 6.5h20l6 6V41H11V6.5Z" />
                <path d="M31 6.5V13h6M17 22h9m-9 6h7" />
                <circle cx="33" cy="30.5" r="5.5" fill="white" />
                <path d="m29 34.5-1.5 6.5 5.5-2 5.5 2-1.5-6.5" fill="white" />
              </svg>
              <div><strong className={`credential-name ${credentialNameClasses}`}>T&Uuml;V</strong><span className="credential-scope block mt-1 text-[#455d6b] text-[length:.875rem] leading-[1.25]">Testing &amp; certification</span></div>
            </li>
          </ul>
        </div>
      </div>
      <button className="
        credentials-toggle hidden items-center justify-center w-11 h-11 [margin:10px_auto_0] p-0 [border:0]
        rounded-[50%] bg-transparent text-[color:var(--credential-blue)] cursor-pointer [&:hover]:bg-[#eef6fb]
        focus-visible:outline-[color:var(--credential-blue)] focus-visible:outline-offset-0 [&_svg]:w-[17px]
        [&_svg]:h-[17px] motion-safe:[.credentials.is-animated_&]:flex
      " type="button" aria-controls="certification-track" aria-label="Pause certification animation" title="Pause certification animation">
        <svg data-pause-icon="" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M9 5v14m6-14v14" /></svg>
        <svg data-play-icon="" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true" hidden><path d="M9 5v14l11-7L9 5Z" /></svg>
      </button>
    </section>
  );
}
