"use client";

import ExportJourney from "./ExportJourney";
import useSectionEffect, { revealThreshold } from "@/components/shared/useSectionEffect";

const marketStatClasses = `
  min-w-0 min-h-[191px] flex justify-center items-center flex-col py-[21px] px-3
  [border:1px_solid_var(--clearwater-line)] rounded-[9px] bg-white text-center gap-2
  [.markets-motion_.market-stats.has-entered_&]:animate-[stat-card-rise_.95s_var(--home-ease)_calc(var(--stat-order)*90ms)_both]
  max-[691px]:min-h-[145px] max-[691px]:py-[15px] max-[691px]:px-2 max-[641px]:min-h-[132px]
  max-[641px]:gap-[5px] motion-reduce:[.markets-motion_.market-stats_&]:opacity-100!
  motion-reduce:[.markets-motion_.market-stats_&]:transform-none!
`;

const statLabelClasses = `
  text-[length:clamp(.89rem,1.27vw,1.05rem)] leading-[1.25] text-body-blue font-medium last:min-h-[1.25em]
  min-[641px]:[.market-stat_&:first-child]:min-h-[2.5em] min-[641px]:[.market-stat_&:first-child]:grid
  min-[641px]:[.market-stat_&:first-child]:items-center
  [.markets-motion_.market-stats.has-entered_&]:animate-[stat-label-in_.65s_ease_calc(110ms_+_var(--stat-order)*90ms)_both]
  motion-reduce:[.markets-motion_.market-stats_&]:opacity-100!
  motion-reduce:[.markets-motion_.market-stats_&]:transform-none!
`;

const statNumberClasses = `
  [--reel-line:1.07em] text-clearwater text-[length:clamp(2.85rem,5.35vw,4.7rem)] font-extrabold
  leading-[var(--reel-line)] tracking-[-.04em] [font-variant-numeric:tabular-nums]
`;

const visuallyHiddenClasses = "absolute w-px h-px p-0 overflow-hidden [clip-path:inset(50%)] whitespace-nowrap";

const statReelClasses = "inline-flex items-start h-[var(--reel-line)] [vertical-align:top] overflow-hidden";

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
      column.className = "reel-column block min-w-[.62em] h-[var(--reel-line)] overflow-hidden";
      track.className = "reel-track flex flex-col [&>span]:block [&>span]:h-[var(--reel-line)] [&>span]:leading-[var(--reel-line)]";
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
    <section ref={sectionRef} className="
      export-scroll-range [--travel:clamp(624px,132svh,1440px)] motion-safe:after:content-['']
      motion-safe:after:block motion-safe:after:[block-size:var(--travel)]
      max-[701px]:[--travel:clamp(456px,90svh,816px)]
    " id="export-markets" aria-labelledby="export-title">
      <div className="
        markets export-pinned [padding-block-end:clamp(58px,6.6vw,106px)] bg-white text-ink relative isolate
        overflow-clip before:absolute before:z-[-1] before:[inset:-18%_-25%] before:content-['']
        before:pointer-events-none before:[background:var(--home-blue-gradient)]
        before:[transform:translate(-4%,0)]
        motion-safe:before:animate-[export-gradient-drift_11s_ease-in-out_infinite_alternate]
        motion-safe:[.export-scroll-range>&]:sticky motion-safe:[.export-scroll-range>&]:top-0
      ">
        <ExportJourney />
        <div className="markets-inner max-w-[1240px] mx-auto px-[var(--edge)] max-[691px]:px-[clamp(12px,3vw,21px)]">
          <div className="
            market-stats max-w-[1120px] [margin:clamp(47px,5.5vw,86px)_auto_0]
            [.markets-motion_&:not(.has-entered)_.market-stat]:opacity-0
            [.markets-motion_&:not(.has-entered)_.market-stat]:[transform:translateY(18px)]
          " data-reveal-section="" aria-labelledby="market-stats-title">
            <header className="
              market-stats-heading text-center px-3 [&_h2]:text-[length:clamp(1.52rem,2.6vw,2.6rem)] [&_h2]:font-[770]
              [&_h2]:leading-[1.12] [&_h2]:tracking-[-.04em] [&_h2]:text-bronex-blue [&_h2]:text-balance
              [&_p]:[margin:12px_auto_0] [&_p]:max-w-[39rem] [&_p]:text-ink
              [&_p]:text-[length:clamp(1rem,1.2vw,1.13rem)] [&_p]:leading-[1.5]
            " data-reveal="stagger">
              <h2 id="market-stats-title">OUR NUMBERS THROUGH THE YEARS</h2>
              <p>From our first pump to the markets we serve today, precision and quality have shaped our growth.</p>
            </header>
            <div className="
              market-stats-grid grid grid-cols-3 gap-[clamp(11px,2.4vw,35px)] [margin:clamp(22px,3.4vw,45px)_0_0]
              max-[641px]:grid-cols-[1fr] max-[641px]:gap-2.5
            ">
              <div className={`market-stat [--stat-order:0] ${marketStatClasses}`}>
                <p className={`stat-label ${statLabelClasses}`}>We started building pumps in</p>
                <strong className={`stat-number ${statNumberClasses}`} data-count="1989"><span className={`visually-hidden ${visuallyHiddenClasses}`}>1989</span><span className={`stat-reel ${statReelClasses}`} aria-hidden="true">1989</span></strong>
                <p className={`stat-label ${statLabelClasses}`} aria-hidden="true"></p>
              </div>
              <div className={`market-stat [--stat-order:1] ${marketStatClasses}`}>
                <p className={`stat-label ${statLabelClasses}`}>Our production capacity is</p>
                <strong className="
                  stat-number stat-number-wide [--reel-line:1.07em] text-clearwater
                  text-[length:clamp(2.48rem,4.9vw,4.45rem)] font-extrabold leading-[var(--reel-line)] tracking-[-.04em]
                  [font-variant-numeric:tabular-nums]
                " data-count="100000"><span className={`visually-hidden ${visuallyHiddenClasses}`}>100,000</span><span className={`stat-reel ${statReelClasses}`} aria-hidden="true">100,000</span></strong>
                <p className={`stat-label ${statLabelClasses}`}>pumps per year</p>
              </div>
              <div className={`market-stat [--stat-order:2] ${marketStatClasses}`}>
                <p className={`stat-label ${statLabelClasses}`}>We’ve delivered to</p>
                <strong className={`stat-number ${statNumberClasses}`} data-count="25"><span className={`visually-hidden ${visuallyHiddenClasses}`}>25</span><span className={`stat-reel ${statReelClasses}`} aria-hidden="true">25</span></strong>
                <p className={`stat-label ${statLabelClasses}`}>countries</p>
              </div>
            </div>
            <p className="stat-figures-note mt-4 text-center text-ink text-[length:.83rem]">Figures shown for design preview.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
