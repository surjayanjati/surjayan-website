import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getSiteContent } from "@/lib/api";
import styles from "@/components/portfolio.module.css";

const contactIconMap: Record<string, string> = {
  Email:
    "M3 6.75A1.75 1.75 0 0 1 4.75 5h14.5A1.75 1.75 0 0 1 21 6.75v10.5A1.75 1.75 0 0 1 19.25 19H4.75A1.75 1.75 0 0 1 3 17.25zm1.5.31v.2l7.12 5.24a.62.62 0 0 0 .76 0l7.12-5.24v-.2a.25.25 0 0 0-.25-.25H4.75a.25.25 0 0 0-.25.25m15 1.94-6.73 4.96a2.12 2.12 0 0 1-2.54 0L4.5 9v8.25c0 .14.11.25.25.25h14.5a.25.25 0 0 0 .25-.25z",
  Phone:
    "M6.62 4.5h2.13c.28 0 .52.19.58.46l.49 2.27a.63.63 0 0 1-.18.59l-1.18 1.15a11.4 11.4 0 0 0 5.57 5.57l1.15-1.18a.63.63 0 0 1 .59-.18l2.27.49c.27.06.46.3.46.58v2.13c0 .35-.28.62-.62.62C10 17 7 14 6 8.75c0-.34.28-.62.62-.62",
  LinkedIn:
    "M6.94 8.5a1.44 1.44 0 1 1 0-2.88 1.44 1.44 0 0 1 0 2.88M5.7 10.25h2.48v8H5.7zm3.96 0H12v1.1h.03c.33-.62 1.15-1.27 2.37-1.27 2.53 0 3 1.67 3 3.85v4.32h-2.48v-3.83c0-.91-.02-2.08-1.27-2.08s-1.47.99-1.47 2.02v3.89H9.66z",
  GitHub:
    "M12 3.75a8.25 8.25 0 0 0-2.61 16.08c.41.08.56-.18.56-.4v-1.4c-2.27.5-2.75-.96-2.75-.96-.37-.94-.9-1.19-.9-1.19-.74-.5.05-.49.05-.49.82.06 1.24.84 1.24.84.73 1.24 1.91.88 2.38.67.07-.53.29-.88.52-1.08-1.81-.2-3.71-.9-3.71-4.03 0-.89.32-1.61.84-2.18-.08-.2-.36-1.02.08-2.12 0 0 .68-.22 2.22.83A7.7 7.7 0 0 1 12 7.7c.68 0 1.37.09 2.01.27 1.54-1.05 2.22-.83 2.22-.83.44 1.1.16 1.92.08 2.12.52.57.84 1.29.84 2.18 0 3.14-1.91 3.82-3.73 4.02.3.26.57.76.57 1.53v2.27c0 .22.15.48.57.4A8.25 8.25 0 0 0 12 3.75"
};

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Surjayan Jati for product builds, frontend work, and backend systems."
};

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const content = await getSiteContent();
  const { profile, sections } = content;
  const primaryLinks = profile.links.filter((link) => ["Email", "Phone"].includes(link.label));
  const iconLinks = profile.links.filter((link) => ["LinkedIn", "GitHub"].includes(link.label));

  return (
    <>
      <Header
        currentPath="/contact"
        homeLabel={content.ui.headerHomeLabel}
        brandCaption={content.ui.headerBrandCaption}
        ctaLabel={content.ui.headerCta}
        drawerFormUi={content.ui.footer}
      />
      <main className="pageShell">
        <div className={`${styles.sectionBand} ${styles.contactSectionBand}`}>
          <div className={styles.contentContainer}>
            <section className={styles.contactPageGrid}>
              <div className={styles.contactPageContent}>
                <div className={styles.contactSection}>
                  <div className={styles.contactIntro}>
                    <div className={styles.sectionEyebrowRow}>
                      <span className={styles.sectionIndex}>{sections.contact.index}</span>
                      <span className={styles.eyebrow}>{sections.contact.eyebrow}</span>
                    </div>

                    <h2 className={styles.contactHeading}>{sections.contact.title}</h2>
                    <p className={styles.contactCopy}>
                      {[sections.contact.description, sections.contact.guide].filter(Boolean).join(" ")}
                    </p>
                  </div>
                </div>

                <div className={styles.contactMethodGrid}>
                  {primaryLinks.map((link) => {
                    const isExternal = link.href.startsWith("http");

                    return (
                      <a
                        key={link.href}
                        className={styles.contactDetailRow}
                        href={link.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noreferrer" : undefined}
                      >
                        <span>{link.label}</span>
                        <strong>{link.value}</strong>
                      </a>
                    );
                  })}
                </div>

                <div className={styles.contactMetaRow}>
                  {iconLinks.length ? (
                    <div className={styles.contactIconRow}>
                      {iconLinks.map((link) => {
                        const isExternal = link.href.startsWith("http");

                        return (
                          <a
                            key={link.href}
                            className={styles.contactIconOnlyLink}
                            href={link.href}
                            target={isExternal ? "_blank" : undefined}
                            rel={isExternal ? "noreferrer" : undefined}
                            aria-label={link.label}
                            title={link.label}
                          >
                            <span className={styles.contactMethodIcon} aria-hidden="true">
                              <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d={contactIconMap[link.label] ?? contactIconMap.Email} />
                              </svg>
                            </span>
                          </a>
                        );
                      })}
                    </div>
                  ) : null}

                  <article className={styles.contactEducationCard}>
                    <span className={styles.panelBadge}>{content.ui.contactSection.educationTitle}</span>
                    <div className={styles.educationList}>
                      {content.education.map((item) => (
                        <div key={`${item.degree}-${item.institution}`}>
                          <strong>{item.degree}</strong>
                          <span>{item.institution}</span>
                        </div>
                      ))}
                    </div>
                  </article>
                </div>
              </div>

              <aside className={styles.contactFormPanel}>
                <div className={styles.panelBadge}>{content.ui.footer.formTitle}</div>
                <h2>Tell me what you are building.</h2>
                <p>
                  Use the form for project enquiries, collaboration, freelance work, or hiring
                  conversations. A concise note is perfect.
                </p>
                <ContactForm ui={content.ui.footer} className={styles.contactPageForm} />
              </aside>
            </section>
          </div>
        </div>

        <div className={`${styles.sectionBand} ${styles.contactBand}`}>
          <div className={styles.contentContainer}>
            <Footer
              profile={content.profile}
              section={sections.contact}
              sections={sections}
              ui={content.ui.footer}
              homeLabel={content.ui.headerHomeLabel}
              hideForm
            />
          </div>
        </div>
      </main>
    </>
  );
}
