"use client";

import Link from "next/link";
import { useState } from "react";
import CompanyIntro from "@/components/home/CompanyIntro";
import styles from "./WhoWeAreComparison.module.css";

const modes = [
  { id: "both", label: "Side by side" },
  { id: "current", label: "Current only" },
  { id: "video", label: "Video concept only" },
];

export default function WhoWeAreComparison() {
  const [mode, setMode] = useState("both");

  return (
    <main id="main-content" className={styles.comparison}>
      <header className={styles.intro}>
        <Link href="/#who-we-are" className={styles.back}>← Back to the homepage</Link>
        <h1>Compare Who We Are</h1>
        <div className={styles.modes} role="group" aria-label="Comparison layout">
          {modes.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)}>
              {label}
            </button>
          ))}
        </div>
      </header>
      <div className={styles.panels} data-mode={mode}>
        {mode !== "video" && (
          <article className={styles.panel} aria-labelledby="current-label">
            <h2 id="current-label">A · Current</h2>
            <CompanyIntro sectionId="compare-current" />
          </article>
        )}
        {mode !== "current" && (
          <article className={styles.panel} aria-labelledby="video-label">
            <h2 id="video-label">B · Blurred background and video</h2>
            <CompanyIntro sectionId="compare-video" videoConcept />
          </article>
        )}
      </div>
    </main>
  );
}
