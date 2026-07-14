"use client";

import { useEffect } from "react";
import styles from "./portfolio.module.css";

export function ScrollReveal() {
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }

    // Config of targets and animation classes
    const targets = [
      { selector: `.${styles.heroContent} > *`, animation: "reveal-init" },
      { selector: `.${styles.heroPanel}`, animation: "reveal-init" },
      { selector: `.${styles.sectionThoughtStrip}`, animation: "reveal-left" },
      { selector: `.${styles.aboutIntro}`, animation: "reveal-left" },
      { selector: `.${styles.aboutCopy}`, animation: "reveal-init" },
      { selector: `.${styles.aboutThemeCard}`, animation: "reveal-init" },
      { selector: `.${styles.experienceIntro}`, animation: "reveal-left" },
      { selector: `.${styles.timelineStep}`, animation: "reveal-alternate" },
      { selector: `.${styles.planningShowcaseIntro}`, animation: "reveal-left" },
      { selector: `.${styles.planningShowcaseCard}`, animation: "reveal-init" },
      { selector: `.${styles.projectsIntro}`, animation: "reveal-left" },
      { selector: `.${styles.projectCard}`, animation: "reveal-init" },
      { selector: `.${styles.contactIntro}`, animation: "reveal-left" },
      { selector: `.${styles.contactGrid}`, animation: "reveal-init" },
      { selector: `.${styles.footer}`, animation: "reveal-init" }
    ];

    const observerOptions = {
      root: null, // viewport
      rootMargin: "0px 0px -80px 0px", // triggers slightly before entering view
      threshold: 0.08 // triggers when 8% is visible
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-active");
          // Once animated, we can unobserve
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const elementsToObserve: Element[] = [];

    // Select and initialize elements
    targets.forEach(({ selector, animation }) => {
      const elms = document.querySelectorAll(selector);
      elms.forEach((el) => {
        el.classList.add("reveal-init-base", animation);
        observer.observe(el);
        elementsToObserve.push(el);
      });
    });

    return () => {
      elementsToObserve.forEach((el) => {
        observer.unobserve(el);
      });
      observer.disconnect();
    };
  }, []);

  return null;
}
