"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ProjectGalleryItem } from "@/types/portfolio";
import styles from "./portfolio.module.css";

interface ProjectGalleryPreviewProps {
  gallery: ProjectGalleryItem[];
  eyebrow?: string;
  previewLimit?: number;
  layout?: "rail" | "grid";
}

function useGalleryLimit(defaultLimit: number) {
  const [limit, setLimit] = useState(defaultLimit);

  useEffect(() => {
    const checkLimit = () => {
      if (window.innerWidth <= 560) {
        setLimit(2);
      } else if (window.innerWidth <= 780) {
        setLimit(3);
      } else {
        setLimit(defaultLimit);
      }
    };

    checkLimit();
    window.addEventListener("resize", checkLimit);
    return () => window.removeEventListener("resize", checkLimit);
  }, [defaultLimit]);

  return limit;
}

export function ProjectGalleryPreview({
  gallery,
  eyebrow = "Mobile Product Views",
  previewLimit = 3,
  layout = "rail"
}: ProjectGalleryPreviewProps) {
  const limit = useGalleryLimit(previewLimit);
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [isModalActive, setIsModalActive] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);
  const isExpanded = activeImageIndex !== null;

  if (!gallery.length) {
    return null;
  }

  const visibleGallery = gallery.slice(0, limit);
  function openGalleryAt(index: number) {
    if (typeof window !== "undefined") {
      const previewImage = new window.Image();
      previewImage.decoding = "async";
      previewImage.src = gallery[index]?.src ?? gallery[0].src;
    }

    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }

    setActiveImageIndex(index);
  }

  function closeGallery() {
    setIsModalActive(false);
    closeTimeoutRef.current = window.setTimeout(() => {
      setActiveImageIndex(null);
      closeTimeoutRef.current = null;
    }, 220);
  }

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isExpanded) {
      setIsModalActive(false);
      return;
    }

    const frameId = window.requestAnimationFrame(() => {
      setIsModalActive(true);
    });

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeGallery();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(frameId);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isExpanded]);

  useEffect(
    () => () => {
      if (closeTimeoutRef.current) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    },
    []
  );

  return (
    <>
      <div
        className={`${styles.projectGalleryPanel} ${
          layout === "rail" ? styles.projectGalleryPanelRail : ""
        }`}
      >
        <div className={styles.projectGalleryHeader}>
          <span className={styles.projectGalleryEyebrow}>{eyebrow}</span>
          <strong>{gallery.length} screens</strong>
        </div>

        {layout === "grid" ? (
          <div className={styles.projectGalleryGrid}>
            {gallery.map((item, index) => (
              <figure key={item.src} className={styles.projectGalleryFigure}>
                <button
                  type="button"
                  className={styles.projectGalleryCardButton}
                  onClick={() => openGalleryAt(index)}
                  aria-label={`Expand ${item.title}`}
                >
                  <div className={`${styles.projectGalleryFrame} ${styles.projectGalleryFrameGrid}`}>
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={360}
                      height={720}
                      sizes="(max-width: 780px) 44vw, 220px"
                      className={styles.projectGalleryImage}
                      unoptimized
                    />
                  </div>
                </button>
              </figure>
            ))}
          </div>
        ) : (
          <div className={styles.projectGalleryRail}>
            {visibleGallery.map((item, index) => (
              <figure
                key={item.src}
                className={`${styles.projectGalleryFigure} ${styles.projectGalleryFigureRail}`}
              >
                <button
                  type="button"
                  className={`${styles.projectGalleryCardButton} ${styles.projectGalleryCardButtonRail}`}
                  onClick={() => openGalleryAt(index)}
                  aria-label={`Expand ${item.title}`}
                >
                  <div className={`${styles.projectGalleryFrame} ${styles.projectGalleryFrameRail}`}>
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={320}
                      height={640}
                      sizes="(max-width: 780px) 62vw, 180px"
                      className={styles.projectGalleryImage}
                      unoptimized
                    />
                  </div>
                </button>
              </figure>
            ))}
          </div>
        )}

      </div>

      {isExpanded && isMounted
        ? createPortal(
            <div
              className={styles.projectGalleryModal}
              data-state={isModalActive ? "open" : "closed"}
              role="dialog"
              aria-modal="true"
              aria-label="Expanded project gallery"
              onClick={closeGallery}
            >
              <div
                className={`${styles.projectGalleryModalShell} ${styles.projectGalleryModalShellSingle}`}
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  className={styles.projectGalleryModalCloseIcon}
                  onClick={closeGallery}
                  aria-label="Close expanded image"
                >
                  <span aria-hidden="true">×</span>
                </button>
                {activeImageIndex !== null ? (
                  <figure className={`${styles.projectGalleryModalFigure} ${styles.projectGalleryModalFigureSolo}`}>
                    <div
                      className={`${styles.projectGalleryFrame} ${styles.projectGalleryModalFrame} ${styles.projectGalleryModalFrameSolo}`}
                    >
                      <img
                        src={gallery[activeImageIndex].src}
                        alt={gallery[activeImageIndex].alt}
                        className={`${styles.projectGalleryImage} ${styles.projectGalleryModalImageSolo}`}
                        loading="eager"
                        decoding="async"
                      />
                    </div>
                    {(gallery[activeImageIndex].title || gallery[activeImageIndex].alt) ? (
                      <figcaption>
                        {gallery[activeImageIndex].title ? (
                          <strong>{gallery[activeImageIndex].title}</strong>
                        ) : null}
                        {gallery[activeImageIndex].alt ? (
                          <span>{gallery[activeImageIndex].alt}</span>
                        ) : null}
                      </figcaption>
                    ) : null}
                  </figure>
                ) : null}
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
