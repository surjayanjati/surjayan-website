"use client";

import { ReactNode, useCallback, useEffect, useRef, useState } from "react";
import styles from "./portfolio.module.css";

interface HorizontalScrollerProps {
  children: ReactNode;
  className: string;
  ariaLabel: string;
  disabled?: boolean;
}

/**
 * Wraps a horizontal scroll rail with previous/next arrow buttons for mouse navigation.
 */
export function HorizontalScroller({
  children,
  className,
  ariaLabel,
  disabled = false
}: HorizontalScrollerProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(maxScrollLeft - el.scrollLeft > 4);
  }, []);

  useEffect(() => {
    if (disabled) return;
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState, children, disabled]);

  if (disabled) {
    return <div className={className}>{children}</div>;
  }

  function scrollByDirection(direction: -1 | 1) {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(320, Math.round(el.clientWidth * 0.82));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  return (
    <div className={styles.horizontalScrollerWrap} role="region" aria-label={ariaLabel}>
      <div className={styles.horizontalScrollerControls}>
        <button
          type="button"
          className={styles.scrollArrowButton}
          onClick={() => scrollByDirection(-1)}
          disabled={!canScrollPrev}
          aria-label={`Scroll ${ariaLabel} left`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <button
          type="button"
          className={styles.scrollArrowButton}
          onClick={() => scrollByDirection(1)}
          disabled={!canScrollNext}
          aria-label={`Scroll ${ariaLabel} right`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      <div
        ref={scrollerRef}
        className={className}
        onScroll={updateScrollState}
      >
        {children}
      </div>
    </div>
  );
}
