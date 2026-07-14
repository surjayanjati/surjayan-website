import { ProjectLinkKind } from "@/types/portfolio";
import styles from "./portfolio.module.css";

interface ProjectLinkIconProps {
  kind?: ProjectLinkKind;
}

export function ProjectLinkIcon({ kind }: ProjectLinkIconProps) {
  if (kind === "playstore") {
    return (
      <svg
        className={styles.linkIcon}
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M3.609 2.086c-.234.238-.369.576-.369 1.014v17.8c0 .438.135.776.369 1.014l.067.067L13.78 11.89v-.196L3.676 2.02l-.067.066z" fillOpacity="0.85"/>
        <path d="M17.746 9.112c1.134.645 1.91 1.848 1.91 3.238 0 1.39-.776 2.593-1.91 3.238l-3.957-3.957 3.957-3.957z" fillOpacity="0.95"/>
        <path d="M12.634 10.74L3.714 2.115c.623.353 1.547.88 2.688 1.528l6.232 3.536 2.222 2.222L12.634 10.74z" />
        <path d="M12.634 13.06L3.714 21.685c.623-.353 1.547-.88 2.688-1.528l6.232-3.536L12.634 13.06z" />
      </svg>
    );
  }

  if (kind === "appstore") {
    return (
      <svg
        className={styles.linkIcon}
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.2.67-2.92 1.51-.62.73-1.16 1.87-1.01 2.98 1.12.09 2.27-.61 2.94-1.43z" />
      </svg>
    );
  }

  // Fallback to "web" / globe icon
  return (
    <svg
      className={styles.linkIcon}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.53c-.26-.81-1-1.4-1.9-1.4h-1v-3c0-.55-.45-1-1-1h-6v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.4z" />
    </svg>
  );
}
