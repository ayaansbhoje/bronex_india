import { revealThreshold } from "./useSectionEffect";

export default function startBackgroundVideo({ root: section, on, createObserver, reducedMotion, onCleanup }, threshold = revealThreshold) {
  const video = section.querySelector('[data-background-video]');
  const control = section.querySelector('[data-video-control]');
  const foreground = section.querySelector('[data-foreground-video]');
  let onScreen = !('IntersectionObserver' in window);
  let pausedByVisitor = false;
  let failed = false;

  function foregroundIsPlaying() {
    return foreground && !foreground.paused && !foreground.ended;
  }

  function syncControl() {
    control.classList.toggle('is-playing', !video.paused);
    control.setAttribute('aria-label', video.paused ? 'Play background video' : 'Pause background video');
    control.hidden = failed || reducedMotion.matches || foregroundIsPlaying();
  }

  function syncPlayback() {
    if (failed || reducedMotion.matches || !onScreen || document.hidden || pausedByVisitor || foregroundIsPlaying()) {
      video.pause();
    } else {
      video.play().catch(syncControl);
    }
    syncControl();
  }

  on(control, 'click', () => {
    pausedByVisitor = !video.paused;
    syncPlayback();
  });
  on(video, 'playing', () => {
    video.classList.add('has-frame');
    syncControl();
  });
  on(video, 'pause', syncControl);
  on(video, 'error', () => {
    failed = true;
    video.classList.remove('has-frame');
    syncControl();
  }, true);
  if (foreground) {
    on(foreground, 'play', syncPlayback);
    on(foreground, 'pause', syncPlayback);
    on(foreground, 'ended', syncPlayback);
    on(foreground, 'error', syncPlayback, true);
  }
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
