"use client";

import Image from "next/image";
import useSectionEffect, { revealThreshold } from "@/components/shared/useSectionEffect";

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
    <section ref={sectionRef} className="credentials" id="certifications" aria-labelledby="certifications-title">
      <h2 id="certifications-title" data-reveal="fade">CERTIFICATIONS &amp; CONFORMITY</h2>
      <div className="credentials-window" data-reveal="fade">
        <div className="credentials-track" id="certification-track">
          <ul className="credentials-list" role="list">
            <li className="credential">
              <svg className="credential-mark" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M24 4.5 40 10v12c0 9.6-6.2 16.8-16 21.5C14.2 38.8 8 31.6 8 22V10l16-5.5Z" />
                <path d="m16.5 24 4.7 4.7 10.4-10.4" />
              </svg>
              <div><strong className="credential-name">ISO 9001</strong><span className="credential-scope">Quality management</span></div>
            </li>
            <li className="credential">

              <Image className="credential-mark" src="/assets/ce-mark.png" alt="" width={204} height={146} unoptimized />
              <div><strong className="credential-name">CE marking</strong><span className="credential-scope">EU product conformity</span></div>
            </li>
            <li className="credential">
              <svg className="credential-mark" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 6.5h20l6 6V41H11V6.5Z" />
                <path d="M31 6.5V13h6M17 22h9m-9 6h7" />
                <circle cx="33" cy="30.5" r="5.5" fill="white" />
                <path d="m29 34.5-1.5 6.5 5.5-2 5.5 2-1.5-6.5" fill="white" />
              </svg>
              <div><strong className="credential-name">T&Uuml;V</strong><span className="credential-scope">Testing &amp; certification</span></div>
            </li>
          </ul>
        </div>
      </div>
      <button className="credentials-toggle" type="button" aria-controls="certification-track" aria-label="Pause certification animation" title="Pause certification animation">
        <svg data-pause-icon="" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M9 5v14m6-14v14" /></svg>
        <svg data-play-icon="" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true" hidden><path d="M9 5v14l11-7L9 5Z" /></svg>
      </button>
    </section>
  );
}
