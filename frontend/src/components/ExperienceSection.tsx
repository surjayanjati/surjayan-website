"use client";

import { useState, useEffect } from "react";
import { Experience, SectionContent } from "@/types/portfolio";
import styles from "./portfolio.module.css";

interface ExperienceSectionProps {
  experiences: Experience[];
  section: SectionContent;
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return isMobile;
}

function ExperienceCard({ experience }: { experience: Experience }) {
  const isMobile = useIsMobile();
  const [isExpanded, setIsExpanded] = useState(false);

  const achievements = experience.achievements;
  const shouldTruncate = isMobile && achievements.length > 3;
  const displayedAchievements = shouldTruncate && !isExpanded
    ? achievements.slice(0, 3)
    : achievements;

  return (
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
        {displayedAchievements.map((achievement) => (
          <li key={achievement}>{achievement}</li>
        ))}
      </ul>

      {shouldTruncate && (
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className={styles.expandButton}
          aria-expanded={isExpanded}
        >
          <span>{isExpanded ? "Show less" : "Expand to see more"}</span>
          <svg
            className={`${styles.expandIcon} ${isExpanded ? styles.expandIconExpanded : ""}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      )}

      <div className={styles.tagRow}>
        {experience.stack.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </article>
  );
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

              <ExperienceCard experience={experience} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
