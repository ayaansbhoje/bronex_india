"use client";

import Image from "next/image";
import useSectionEffect from "./useSectionEffect";
import startBackgroundVideo from "./startBackgroundVideo";

function setupSection(context) {
  const { root, on, frame, cancelFrame, reducedMotion, onCleanup } = context;
  function playHeroIntro(hero) {
    const media = hero.querySelector('.hero-media');
    const tagline = hero.querySelector('.hero-tagline');
    const heading = hero.querySelector('h1');
    const cta = hero.querySelector('.button-primary');
    const lines = [tagline, ...heading.querySelectorAll(':scope > span')];
    const originalText = lines.map(line => line.textContent);
    const glyphs = [];
    let nextGlyphDelay = 20;
    let nextGlyph = 0;
    let startedAt;
    let typingFrame;

    heading.setAttribute('aria-label', originalText.slice(1).join(' '));
    lines.forEach((line, index) => {
      const content = document.createDocumentFragment();
      if (line === tagline) {
        const accessibleTagline = document.createElement('span');
        accessibleTagline.className = 'visually-hidden';
        accessibleTagline.textContent = originalText[index];
        content.append(accessibleTagline);
      }
      for (const letter of originalText[index]) {
        if (letter.trim()) {
          const glyph = document.createElement('span');
          glyph.className = 'hero-type-char';
          glyph.setAttribute('aria-hidden', 'true');
          glyph.textContent = letter;
          content.append(glyph);
          glyphs.push({ element: glyph, at: nextGlyphDelay });
          nextGlyphDelay += 12;
        } else {
          content.append(document.createTextNode(letter));
          nextGlyphDelay += 8;
        }
      }
      line.replaceChildren(content);
      nextGlyphDelay += 45;
    });

    function finishIntro() {
      if (!hero.classList.contains('hero-intro')) return;
      cancelFrame(typingFrame);
      lines.forEach((line, index) => { line.textContent = originalText[index]; });
      heading.removeAttribute('aria-label');
      hero.classList.remove('hero-intro', 'hero-content-ready', 'hero-cta-ready');
    }

    function skipIfReduced(event) {
      if (event.matches) finishIntro();
    }

    function typeNextFrame(now) {
      startedAt ??= now;
      while (nextGlyph < glyphs.length && glyphs[nextGlyph].at <= now - startedAt) {
        glyphs[nextGlyph].element.classList.add('is-typed');
        nextGlyph += 1;
      }
      if (nextGlyph < glyphs.length) {
        typingFrame = frame(typeNextFrame);
      } else {
        hero.classList.add('hero-cta-ready');
      }
    }

    on(media, 'animationend', () => {
      if (!hero.classList.contains('hero-intro')) return;
      hero.classList.add('hero-content-ready');
      typingFrame = frame(typeNextFrame);
    }, { once: true });
    on(cta, 'animationend', finishIntro, { once: true });
    on(cta, 'focus', finishIntro, { once: true });
    on(reducedMotion, 'change', skipIfReduced);
    hero.classList.add('hero-intro');
    onCleanup(finishIntro);
  }


  if (!reducedMotion.matches) playHeroIntro(root);
  startBackgroundVideo(context);
}

export default function HomeHero() {
  const sectionRef = useSectionEffect(setupSection);

  return (
    <section ref={sectionRef} className="hero isolate flex items-end" id="home" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        <Image className="hero-image hero-poster" src="/assets/hero-irrigation.webp" alt="" fetchPriority="high" loading="eager" width={1440} height={810} unoptimized />
        <video className="hero-image hero-video" data-background-video="" muted loop playsInline preload="none">
          <source src="/assets/hero-irrigation-mobile.mp4" media="(max-width: 690px) and (max-aspect-ratio: 8/9)" type="video/mp4" />
          <source src="/assets/hero-irrigation.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="hero-copy">
        <p className="hero-tagline">Engineering for Life</p>
        <h1 id="hero-title"><span>Engineered pumping equipment</span> <span>and precision cast components</span></h1>
        <a className="button button-primary" href="#products">Explore Our Range <span className="button-arrow" aria-hidden="true">↓</span></a>
      </div>
      <button className="background-video-control" data-video-control="" type="button" aria-label="Play background video" hidden></button>
    </section>
  );
}
