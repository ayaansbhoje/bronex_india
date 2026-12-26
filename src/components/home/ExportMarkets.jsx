"use client";

import ExportJourney from "./ExportJourney";
import styles from "./ExportJourney.module.css";
import useSectionEffect, { revealThreshold } from "@/components/shared/useSectionEffect";

function setupSection({ root, createObserver, frame, reducedMotion, onCleanup }) {
  const marketNumberFormat = new Intl.NumberFormat("en");

  function rollStat(number, stagger) {
    const target = Number(number.dataset.count);
    const valueFormat = number.dataset.count.length > 4
      ? marketNumberFormat.format(target)
      : String(target);
    const reel = number.querySelector('.stat-reel');
    const content = document.createDocumentFragment();
    const tracks = [];
    let place = 10 ** (number.dataset.count.length - 1);

    for (const character of valueFormat) {
      if (character === ',') {
        const separator = document.createElement('span');
        separator.textContent = character;
        content.append(separator);
        continue;
      }
      const column = document.createElement('span');
      const track = document.createElement('span');
      column.className = 'reel-column';
      track.className = 'reel-track';
      for (let step = 0; step <= 10; step += 1) {
        const digit = document.createElement('span');
        digit.textContent = step % 10;
        track.append(digit);
      }
      column.append(track);
      content.append(column);
      tracks.push({ track, column, place });
      place /= 10;
    }

    reel.replaceChildren(content);
    onCleanup(() => { reel.textContent = valueFormat; });
    const rowHeight = tracks[0].column.getBoundingClientRect().height;
    let start;

    function update(now) {
      start ??= now + stagger;
      const progress = Math.min(1, Math.max(0, (now - start) / 1400));
      if (reducedMotion.matches || progress === 1) {
        reel.textContent = valueFormat;
        return;
      }
      const current = target * (1 - (1 - progress) ** 2.3);
      for (const { track, place } of tracks) {
        const position = (current / place) % 10;
        track.style.transform = 'translateY(' + (-position * rowHeight) + 'px)';
      }
      frame(update);
    }
    frame(update);
  }

  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const marketsSection = root;
    const marketStats = marketsSection.querySelector('.market-stats');
    marketsSection.classList.add('markets-motion');
    onCleanup(() => marketsSection.classList.remove('markets-motion'));
    const marketsEntrance = createObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio < revealThreshold) continue;
        entry.target.classList.add('has-entered');
        if (entry.target === marketStats) {
          marketStats.querySelectorAll('.stat-number').forEach((number, index) => rollStat(number, index * 90));
        }
        marketsEntrance.unobserve(entry.target);
      }
    }, { threshold: revealThreshold });
    marketsEntrance.observe(marketStats);
  }
}

export default function ExportMarkets() {
  const sectionRef = useSectionEffect(setupSection);

  return (
    <section ref={sectionRef} className={styles.scrollRange} id="export-markets" aria-labelledby="export-title">
      <div className={`markets ${styles.pinned}`}>
        <ExportJourney />
        <div className="markets-inner">
          <div className="market-stats" data-reveal-section="" aria-labelledby="market-stats-title">
            <header className="market-stats-heading" data-reveal="stagger">
              <h2 id="market-stats-title">OUR NUMBERS THROUGH THE YEARS</h2>
              <p>From our first pump to the markets we serve today, precision and quality have shaped our growth.</p>
            </header>
            <div className="market-stats-grid">
              <div className="market-stat" style={{"--stat-order": "0"}}>
                <p className="stat-label">We started building pumps in</p>
                <strong className="stat-number" data-count="1989"><span className="visually-hidden">1989</span><span className="stat-reel" aria-hidden="true">1989</span></strong>
                <p className="stat-label" aria-hidden="true"></p>
              </div>
              <div className="market-stat" style={{"--stat-order": "1"}}>
                <p className="stat-label">Our production capacity is</p>
                <strong className="stat-number stat-number-wide" data-count="100000"><span className="visually-hidden">100,000</span><span className="stat-reel" aria-hidden="true">100,000</span></strong>
                <p className="stat-label">pumps per year</p>
              </div>
              <div className="market-stat" style={{"--stat-order": "2"}}>
                <p className="stat-label">We’ve delivered to</p>
                <strong className="stat-number" data-count="25"><span className="visually-hidden">25</span><span className="stat-reel" aria-hidden="true">25</span></strong>
                <p className="stat-label">countries</p>
              </div>
            </div>
            <p className="stat-figures-note">Figures shown for design preview.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
