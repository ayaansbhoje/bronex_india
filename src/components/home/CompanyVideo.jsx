"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./CompanyIntro.module.css";

export default function CompanyVideo() {
  const player = useRef(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);

  async function playVideo() {
    const video = player.current;
    setFailed(false);

    try {
      await video.play();
      setStarted(true);
      video.focus({ preventScroll: true });
    } catch {
      setFailed(true);
    }
  }

  return (
    <div className={styles.player}>
      <video ref={player} aria-label="Bronex company video" data-foreground-video
        tabIndex={started ? 0 : -1} controls={started} playsInline preload="none"
        poster="/assets/company-poster.webp">
        <source src="/assets/company-video.mp4" type="video/mp4" />
      </video>
      {!started && (
        <button className={styles.play} type="button" onClick={playVideo} aria-label="Play company video">
          <Image src="/assets/company-poster.webp" alt="" width={1440} height={810} unoptimized />
          <span className={styles.playLabel}>Play company video</span>
        </button>
      )}
      {failed && <p className={styles.error} role="status">The video couldn’t play. Try again.</p>}
    </div>
  );
}
