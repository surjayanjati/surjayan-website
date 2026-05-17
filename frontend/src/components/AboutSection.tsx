import { SectionContent } from "@/types/portfolio";
import { SectionRailHint } from "@/components/SectionRailHint";
import styles from "./portfolio.module.css";

interface AboutSectionProps {
  section: SectionContent;
}

export function AboutSection({ section }: AboutSectionProps) {
  const aboutCopy = [section.description, ...(section.bio ?? [])].filter(Boolean).join(" ");

  return (
    <section className={styles.section} id="about">
      <div className={styles.aboutSection}>
        <div className={styles.aboutIntro}>
          <div className={styles.sectionEyebrowRow}>
            <span className={styles.sectionIndex}>{section.index}</span>
            <span className={styles.eyebrow}>{section.eyebrow}</span>
          </div>

          <h2 className={styles.aboutHeading}>{section.title}</h2>
        </div>

        {aboutCopy ? <p className={styles.aboutCopy}>{aboutCopy}</p> : null}

        {section.themes && section.themes.length > 1 ? (
          <SectionRailHint label="Focus areas" />
        ) : null}

        <div className={styles.aboutThemeGrid}>
          {(section.themes ?? []).map((theme) => (
            <article key={theme.title} className={styles.aboutThemeCard}>
              <h3>{theme.title}</h3>
              <div className={styles.aboutThemeItems}>
                {theme.items.map((item) => (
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
