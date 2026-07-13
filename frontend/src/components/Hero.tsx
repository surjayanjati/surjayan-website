import Image from "next/image";
import Link from "next/link";
import { HeroUiContent, Profile, SkillGroup } from "@/types/portfolio";
import styles from "./portfolio.module.css";

interface HeroProps {
  profile: Profile;
  aboutBio: string[];
  stats: Array<{ label: string; value: string }>;
  ui: HeroUiContent;
  skillGroups: SkillGroup[];
}

const iconMap: Record<string, string> = {
  Phone:
    "M6.62 10.79a15.06 15.06 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.11.37 2.3.56 3.58.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.06 21 3 13.94 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.28.19 2.47.56 3.58a1 1 0 0 1-.24 1.01z",
  Email:
    "M3 6.75A1.75 1.75 0 0 1 4.75 5h14.5A1.75 1.75 0 0 1 21 6.75v10.5A1.75 1.75 0 0 1 19.25 19H4.75A1.75 1.75 0 0 1 3 17.25zm1.5.31v.2l7.12 5.24a.62.62 0 0 0 .76 0l7.12-5.24v-.2a.25.25 0 0 0-.25-.25H4.75a.25.25 0 0 0-.25.25m15 1.94-6.73 4.96a2.12 2.12 0 0 1-2.54 0L4.5 9v8.25c0 .14.11.25.25.25h14.5a.25.25 0 0 0 .25-.25z",
  LinkedIn:
    "M6.94 8.5a1.44 1.44 0 1 1 0-2.88 1.44 1.44 0 0 1 0 2.88M5.7 10.25h2.48v8H5.7zm3.96 0H12v1.1h.03c.33-.62 1.15-1.27 2.37-1.27 2.53 0 3 1.67 3 3.85v4.32h-2.48v-3.83c0-.91-.02-2.08-1.27-2.08s-1.47.99-1.47 2.02v3.89H9.66z",
  GitHub:
    "M12 3.75a8.25 8.25 0 0 0-2.61 16.08c.41.08.56-.18.56-.4v-1.4c-2.27.5-2.75-.96-2.75-.96-.37-.94-.9-1.19-.9-1.19-.74-.5.05-.49.05-.49.82.06 1.24.84 1.24.84.73 1.24 1.91.88 2.38.67.07-.53.29-.88.52-1.08-1.81-.2-3.71-.9-3.71-4.03 0-.89.32-1.61.84-2.18-.08-.2-.36-1.02.08-2.12 0 0 .68-.22 2.22.83A7.7 7.7 0 0 1 12 7.7c.68 0 1.37.09 2.01.27 1.54-1.05 2.22-.83 2.22-.83.44 1.1.16 1.92.08 2.12.52.57.84 1.29.84 2.18 0 3.14-1.91 3.82-3.73 4.02.3.26.57.76.57 1.53v2.27c0 .22.15.48.57.4A8.25 8.25 0 0 0 12 3.75"
};

export function Hero({ profile, aboutBio, stats, ui, skillGroups }: HeroProps) {
  const contactLinks = profile.links.filter((link) => ["Email", "Phone"].includes(link.label));
  const socialLinks = profile.links.filter((link) => ["LinkedIn", "GitHub"].includes(link.label));

  return (
    <section className={styles.hero} id="top">
      <div className={styles.heroContent}>
        <div className={styles.kickerRow}>
          <span className={styles.kicker}>{profile.title}</span>
          <span className={styles.heroLocation}>{profile.location}</span>
        </div>
        <h1>{profile.name}</h1>
        <p className={styles.heroSummary}>{profile.summary}</p>
        <p className={styles.heroAvailability}>{profile.availability}</p>

        <div className={styles.heroActions}>
          <Link className={styles.primaryButton} href="/projects">
            {ui.primaryCta}
          </Link>
          <Link className={styles.secondaryButton} href="/contact">
            {ui.secondaryCta}
          </Link>
        </div>

        <div className={styles.heroLinks}>
          <div className={styles.heroContactLinks}>
            {contactLinks.map((link) => (
              <a key={link.href} href={link.href} aria-label={`Open ${link.label}`}>
                <strong className={styles.heroLinkIcon} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d={iconMap[link.label]} />
                  </svg>
                </strong>
                <span>{link.label}</span>
                <strong>{link.value}</strong>
              </a>
            ))}
          </div>

          <div className={styles.heroSocialLinks}>
            {socialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${link.label}`}
              >
                <span className={styles.srOnly}>{link.label}</span>
                <strong className={styles.heroLinkIcon} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d={iconMap[link.label]} />
                  </svg>
                </strong>
              </a>
            ))}
          </div>
        </div>

        <div className={styles.statGrid}>
          {stats.map((stat) => (
            <article key={stat.label} className={styles.statCard}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </div>
      </div>

      <aside className={styles.heroPanel}>
        <div className={styles.heroPortraitWrap}>
          <div className={styles.heroPortrait}>
            <Image
              src="/main.jpeg"
              alt={ui.portraitAlt}
              width={420}
              height={520}
              priority
            />
          </div>
        </div>
        
        <div className={styles.heroSkillsSection}>
          <h3 className={styles.heroSkillsTitle}>Core Expertise</h3>
          <div className={styles.heroSkillsContainer}>
            {skillGroups.map((group) => (
              <div key={group.category} className={styles.heroSkillGroup}>
                <span className={styles.heroSkillCategory}>{group.category}</span>
                <div className={styles.heroSkillChips}>
                  {group.items.map((skill) => (
                    <span key={skill} className={styles.heroSkillChip}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </section>
  );
}
