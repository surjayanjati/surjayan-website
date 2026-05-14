"use client";

import { createPortal } from "react-dom";
import styles from "./portfolio.module.css";

interface ImageLightboxModalProps {
  src: string;
  alt: string;
  isOpen: boolean;
  onClose: () => void;
}

export function ImageLightboxModal({
  src,
  alt,
  isOpen,
  onClose
}: ImageLightboxModalProps) {
  return createPortal(
    <div
      className={styles.imageLightboxBackdrop}
      data-state={isOpen ? "open" : "closed"}
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
    >
      <div className={styles.imageLightboxPanel} onClick={(event) => event.stopPropagation()}>
        <div className={styles.imageLightboxHeader}>
          <button
            type="button"
            className={styles.imageLightboxClose}
            onClick={onClose}
            aria-label="Close image preview"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className={styles.imageLightboxBody}>
          <img
            src={src}
            alt={alt}
            className={styles.imageLightboxImage}
            loading="eager"
            decoding="async"
          />
        </div>
      </div>
    </div>,
    document.body
  );
}
