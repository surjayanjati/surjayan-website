import { Education, Profile, SectionContent } from "@/types/portfolio";
import styles from "./portfolio.module.css";

interface ContactSectionProps {
  profile: Profile;
  education: Education[];
  section: SectionContent;
  detailsTitle: string;
  educationTitle: string;
}

export function ContactSection({
  profile,
  education,
  section,
  detailsTitle,
  educationTitle
}: ContactSectionProps) {
  const contactCopy = [section.description, section.guide].filter(Boolean).join(" ");

  return (
    <section className={styles.section} id="contact">
      <div className={styles.contactSection}>
        <div className={styles.contactIntro}>
          <div className={styles.sectionEyebrowRow}>
            <span className={styles.sectionIndex}>{section.index}</span>
            <span className={styles.eyebrow}>{section.eyebrow}</span>
          </div>

          <h2 className={styles.contactHeading}>{section.title}</h2>
          {contactCopy ? <p className={styles.contactCopy}>{contactCopy}</p> : null}
        </div>

        <div className={`${styles.contactGrid} ${styles.contactCards}`}>
        <article className={styles.contactCard}>
          <h3>{detailsTitle}</h3>
          <div className={styles.contactList}>
            {profile.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                <span>{link.label}</span>
                <strong>{link.value}</strong>
              </a>
            ))}
          </div>
        </article>

        <article className={styles.contactCard}>
          <h3>{educationTitle}</h3>
          <div className={styles.educationList}>
            {education.map((item) => (
              <div key={`${item.degree}-${item.institution}`}>
                <strong>{item.degree}</strong>
                <span>{item.institution}</span>
              </div>
            ))}
          </div>
        </article>
        </div>
      </div>
    </section>
  );
}
