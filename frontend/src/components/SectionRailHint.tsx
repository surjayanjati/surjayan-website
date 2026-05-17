import styles from "./portfolio.module.css";

interface SectionRailHintProps {
  label: string;
  hint?: string;
}

export function SectionRailHint({
  label,
  hint = "Swipe to explore"
}: SectionRailHintProps) {
  return (
    <div className={styles.sectionRailHint}>
      <span className={styles.sectionRailLabel}>{label}</span>
      <span className={styles.sectionRailHintText}>
        <span aria-hidden="true" className={styles.sectionRailHintArrow}>
          →
        </span>
        {hint}
      </span>
    </div>
  );
}
