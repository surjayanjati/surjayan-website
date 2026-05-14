import { Experience, SectionContent } from "@/types/portfolio";
import styles from "./portfolio.module.css";

interface ExperienceSectionProps {
  experiences: Experience[];
  section: SectionContent;
}

export function ExperienceSection({ experiences, section }: ExperienceSectionProps) {
  const experienceCopy = [section.description, section.guide].filter(Boolean).join(" ");

  return (
    <section className={styles.section} id="experience">
      <div className={styles.experienceSection}>
        <div className={styles.experienceIntro}>
          <div className={styles.sectionEyebrowRow}>
            <span className={styles.sectionIndex}>{section.index}</span>
            <span className={styles.eyebrow}>{section.eyebrow}</span>
          </div>

          <h2 className={styles.experienceHeading}>{section.title}</h2>
          {experienceCopy ? <p className={styles.experienceCopy}>{experienceCopy}</p> : null}
        </div>

        <div className={`${styles.timeline} ${styles.experienceTimeline}`}>
          {experiences.map((experience, index) => (
            <div key={experience.id} className={styles.timelineStep}>
              <div className={styles.timelineRail} aria-hidden="true">
                <span className={styles.timelineDot} />
                {index < experiences.length - 1 ? <span className={styles.timelineLine} /> : null}
              </div>

              <article className={styles.timelineCard}>
                <div className={styles.timelineCardHead}>
                  <div className={styles.timelineMeta}>
                    <span>{experience.period}</span>
                    <span>{experience.location}</span>
                  </div>

                  <div className={styles.timelineHeading}>
                    <h3>{experience.role}</h3>
                    {experience.company || experience.companyNote ? (
                      <p className={styles.timelineCompany}>
                        {experience.company ? <span>{experience.company}</span> : null}
                        {experience.companyNote ? (
                          <span className={styles.companyNote}>({experience.companyNote})</span>
                        ) : null}
                      </p>
                    ) : null}
                  </div>
                </div>

                <ul className={styles.detailList}>
                  {experience.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>

                <div className={styles.tagRow}>
                  {experience.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
