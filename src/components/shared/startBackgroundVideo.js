import { revealThreshold } from "./useSectionEffect";

export default function startBackgroundVideo({ root: section, on, createObserver, reducedMotion, onCleanup }, threshold = revealThreshold) {
  const video = section.querySelector('[data-background-video]');
  let onScreen = !('IntersectionObserver' in window);
  let failed = false;

  function syncPlayback() {
    if (failed || reducedMotion.matches || !onScreen || document.hidden) {
      video.pause();
    } else {
      // Leave the poster visible if the browser blocks autoplay.
      video.play().catch(() => {});
    }
  }

  on(video, 'playing', () => video.classList.add('has-frame'));
  on(video, 'error', () => {
    failed = true;
    video.classList.remove('has-frame');
  }, true);
  on(document, 'visibilitychange', syncPlayback);
  on(reducedMotion, 'change', syncPlayback);
  if ('IntersectionObserver' in window) {
    createObserver(([entry]) => {
      onScreen = entry.intersectionRatio >= threshold;
      syncPlayback();
    }, { threshold }).observe(section);
  }
  syncPlayback();
  onCleanup(() => video.pause());
}
