"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SectionRailHint } from "@/components/SectionRailHint";
import { ProjectGalleryItem } from "@/types/portfolio";
import styles from "./portfolio.module.css";

interface ProjectMediaStripProps {
  items: ProjectGalleryItem[];
  kind?: "screen" | "architecture";
}

export function ProjectMediaStrip({
  items,
  kind = "screen"
}: ProjectMediaStripProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [isModalActive, setIsModalActive] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (activeIndex === null) {
      setIsModalActive(false);
      return;
    }

    const frameId = window.requestAnimationFrame(() => {
      setIsModalActive(true);
    });

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeModal();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(frameId);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex]);

  useEffect(
    () => () => {
      if (closeTimeoutRef.current) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    },
    []
  );

  if (!items.length) {
    return null;
  }

  function openModal(index: number) {
    if (typeof window !== "undefined") {
      const previewImage = new window.Image();
      previewImage.decoding = "async";
      previewImage.src = items[index]?.src ?? items[0].src;
    }

    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }

    setActiveIndex(index);
  }

  function closeModal() {
    setIsModalActive(false);
    closeTimeoutRef.current = window.setTimeout(() => {
      setActiveIndex(null);
      closeTimeoutRef.current = null;
    }, 220);
  }

  return (
    <>
      {items.length > 1 ? (
        <SectionRailHint
          label={kind === "architecture" ? "System views" : "Screen gallery"}
          hint="Swipe to browse"
        />
      ) : null}

      <div
        className={`${styles.projectMediaRail} ${
          kind === "architecture" ? styles.projectMediaRailArchitecture : ""
        }`}
      >
        {items.map((item, index) => (
          <figure
            key={`${item.src}-${index}`}
            className={`${styles.projectMediaFigure} ${
              kind === "architecture" ? styles.projectMediaFigureArchitecture : ""
            }`}
          >
            <button
              type="button"
              className={styles.projectMediaButton}
              onClick={() => openModal(index)}
              aria-label={`Expand ${item.title || "image"}`}
            >
              <div
                className={`${styles.projectMediaFrame} ${
                  kind === "architecture"
                    ? styles.projectMediaFrameArchitecture
                    : styles.projectMediaFrameScreen
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={kind === "architecture" ? 1600 : 720}
                  height={kind === "architecture" ? 1000 : 1440}
                  sizes={
                    kind === "architecture"
                      ? "(max-width: 780px) 84vw, 560px"
                      : "(max-width: 780px) 68vw, 260px"
                  }
                  className={`${styles.projectMediaImage} ${
                    kind === "architecture"
                      ? styles.projectMediaImageArchitecture
                      : styles.projectMediaImageScreen
                  }`}
                />
              </div>
            </button>

            {item.title ? <figcaption>{item.title}</figcaption> : null}
          </figure>
        ))}
      </div>

      {activeIndex !== null && isMounted
        ? createPortal(
            <div
              className={styles.projectGalleryModal}
              data-state={isModalActive ? "open" : "closed"}
              role="dialog"
              aria-modal="true"
              aria-label="Expanded project media"
              onClick={closeModal}
            >
              <div
                className={`${styles.projectGalleryModalShell} ${
                  kind === "architecture" ? styles.projectMediaModalShellArchitecture : ""
                }`}
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  className={styles.projectGalleryModalCloseIcon}
                  onClick={closeModal}
                  aria-label="Close expanded image"
                >
                  <span aria-hidden="true">×</span>
                </button>
                <figure
                  className={`${styles.projectGalleryModalFigure} ${styles.projectGalleryModalFigureSolo}`}
                >
                  <div
                    className={`${styles.projectGalleryFrame} ${styles.projectGalleryModalFrame} ${styles.projectGalleryModalFrameSolo} ${
                      kind === "architecture"
                        ? styles.projectMediaModalFrameArchitecture
                        : styles.projectMediaModalFrameScreen
                    }`}
                  >
                    <img
                      src={items[activeIndex].src}
                      alt={items[activeIndex].alt}
                      className={`${styles.projectGalleryImage} ${styles.projectGalleryModalImageSolo} ${
                        kind === "architecture"
                          ? styles.projectMediaModalImageArchitecture
                          : styles.projectMediaModalImageScreen
                      }`}
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                  {(items[activeIndex].title || items[activeIndex].alt) ? (
                    <figcaption>
                      {items[activeIndex].title ? <strong>{items[activeIndex].title}</strong> : null}
                      {items[activeIndex].alt ? <span>{items[activeIndex].alt}</span> : null}
                    </figcaption>
                  ) : null}
                </figure>
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
