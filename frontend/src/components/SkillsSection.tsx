import { SectionContent, SkillGroup } from "@/types/portfolio";
import styles from "./portfolio.module.css";

interface SkillsSectionProps {
  skillGroups: SkillGroup[];
  section: SectionContent;
}

export function SkillsSection({ skillGroups, section }: SkillsSectionProps) {
  const skillCopy = [section.description, section.guide].filter(Boolean).join(" ");

  return (
    <section className={styles.section} id="skills">
      <div className={styles.skillsSection}>
        <div className={styles.skillsIntro}>
          <div className={styles.sectionEyebrowRow}>
            <span className={styles.sectionIndex}>{section.index}</span>
            <span className={styles.eyebrow}>{section.eyebrow}</span>
          </div>

          <h2 className={styles.skillsHeading}>{section.title}</h2>
          {skillCopy ? <p className={styles.skillsCopy}>{skillCopy}</p> : null}
        </div>

        <div className={styles.skillGrid}>
          {skillGroups.map((group) => (
            <article key={group.category} className={styles.skillCard}>
              <h3>{group.category}</h3>
              <div className={styles.aboutThemeItems}>
                {group.items.map((item) => (
                  <span key={item} className={styles.aboutThemeItem}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
