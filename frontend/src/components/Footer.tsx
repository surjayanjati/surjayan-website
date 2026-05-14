import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { FooterUiContent, Profile, SectionContent, SiteSections } from "@/types/portfolio";
import styles from "./portfolio.module.css";

interface FooterProps {
  profile: Profile;
  section: SectionContent;
  sections: SiteSections;
  ui: FooterUiContent;
  homeLabel: string;
  hideForm?: boolean;
}

const iconMap: Record<string, string> = {
  Email:
    "M3 6.75A1.75 1.75 0 0 1 4.75 5h14.5A1.75 1.75 0 0 1 21 6.75v10.5A1.75 1.75 0 0 1 19.25 19H4.75A1.75 1.75 0 0 1 3 17.25zm1.5.31v.2l7.12 5.24a.62.62 0 0 0 .76 0l7.12-5.24v-.2a.25.25 0 0 0-.25-.25H4.75a.25.25 0 0 0-.25.25m15 1.94-6.73 4.96a2.12 2.12 0 0 1-2.54 0L4.5 9v8.25c0 .14.11.25.25.25h14.5a.25.25 0 0 0 .25-.25z",
  LinkedIn:
    "M6.94 8.5a1.44 1.44 0 1 1 0-2.88 1.44 1.44 0 0 1 0 2.88M5.7 10.25h2.48v8H5.7zm3.96 0H12v1.1h.03c.33-.62 1.15-1.27 2.37-1.27 2.53 0 3 1.67 3 3.85v4.32h-2.48v-3.83c0-.91-.02-2.08-1.27-2.08s-1.47.99-1.47 2.02v3.89H9.66z",
  GitHub:
    "M12 3.75a8.25 8.25 0 0 0-2.61 16.08c.41.08.56-.18.56-.4v-1.4c-2.27.5-2.75-.96-2.75-.96-.37-.94-.9-1.19-.9-1.19-.74-.5.05-.49.05-.49.82.06 1.24.84 1.24.84.73 1.24 1.91.88 2.38.67.07-.53.29-.88.52-1.08-1.81-.2-3.71-.9-3.71-4.03 0-.89.32-1.61.84-2.18-.08-.2-.36-1.02.08-2.12 0 0 .68-.22 2.22.83A7.7 7.7 0 0 1 12 7.7c.68 0 1.37.09 2.01.27 1.54-1.05 2.22-.83 2.22-.83.44 1.1.16 1.92.08 2.12.52.57.84 1.29.84 2.18 0 3.14-1.91 3.82-3.73 4.02.3.26.57.76.57 1.53v2.27c0 .22.15.48.57.4A8.25 8.25 0 0 0 12 3.75"
};

export function Footer({ profile, section, sections, ui, homeLabel, hideForm = false }: FooterProps) {
  const footerLinks = profile.links.filter((link) =>
    ["Email", "LinkedIn", "GitHub"].includes(link.label)
  );
  const footerCopy = [section.description, section.guide].filter(Boolean).join(" ");
  const pageLinks = [
    { label: homeLabel, href: "/" },
    { label: sections.projects.eyebrow, href: "/projects" },
    { label: sections.experience.eyebrow, href: "/#experience" },
    { label: sections.contact.eyebrow, href: "/contact" }
  ];

  return (
    <footer className={styles.footer} id="contact">
      <div
        className={`${styles.footerShell} ${hideForm ? styles.footerShellCompact : ""}`.trim()}
      >
        <div className={styles.footerInfo}>
          <div className={styles.sectionEyebrowRow}>
            <span className={styles.sectionIndex}>{section.index}</span>
            <span className={styles.eyebrow}>{section.eyebrow}</span>
          </div>

          <h2 className={styles.footerHeading}>{ui.heading}</h2>
          <p className={styles.footerCopy}>{footerCopy}</p>
        </div>

        <div className={styles.footerMeta}>
          <div className={styles.footerLinkGroup}>
            <span className={styles.footerGroupLabel}>{ui.pagesLabel}</span>
            <div className={styles.footerPageLinks}>
              {pageLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className={styles.footerLinkGroup}>
            <span className={styles.footerGroupLabel}>{ui.connectLabel}</span>
            <div className={styles.footerLinks}>
              {footerLinks.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                  <span className={styles.footerIcon} aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d={iconMap[link.label]} />
                    </svg>
                  </span>
                  <span>
                    <strong>{link.label}</strong>
                    <small>{link.value}</small>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {hideForm ? null : <ContactForm ui={ui} />}
      </div>

      <p className={styles.footerBottom}>{ui.bottomNote}</p>
    </footer>
  );
}
