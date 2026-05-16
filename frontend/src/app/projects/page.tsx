import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProjectsSection } from "@/components/ProjectsSection";
import { getSiteContent } from "@/lib/api";
import styles from "@/components/portfolio.module.css";

export const metadata: Metadata = {
  title: "Projects",
  description: "Detailed project pages and case studies for Surjayan Jati's product and platform work."
};

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const content = await getSiteContent();
  const { sections, projects } = content;
  const introCards = content.ui.projectsPage.metrics ?? [
    { label: "Selected Work", value: `${projects.length} case studies` },
    { label: "Coverage", value: "Product, frontend, backend" },
    { label: "Approach", value: "Case studies with clear build context" }
  ];

  return (
    <>
      <Header
        currentPath="/projects"
        homeLabel={content.ui.headerHomeLabel}
        brandCaption={content.ui.headerBrandCaption}
        ctaLabel={content.ui.headerCta}
        drawerFormUi={content.ui.footer}
      />
      <main className="pageShell">
        <div className={styles.heroBand}>
          <div className={styles.contentContainer}>
            <section className={styles.simpleProjectsIntro}>
              <div className={styles.simpleProjectsIntroCopy}>
                <h1 className={styles.simpleProjectsTitle}>Projects</h1>
                <p className={styles.simpleProjectsLead}>{content.ui.projectsPage.description}</p>
              </div>

              <div className={styles.simpleProjectsCards}>
                {introCards.slice(0, 2).map((item) => (
                  <article key={`${item.label}-${item.value}`} className={styles.simpleProjectsCard}>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>

        <div className={`${styles.sectionBand} ${styles.highlightBand}`} id="project-library">
          <div className={styles.contentContainer}>
            <ProjectsSection
              projects={projects}
              section={sections.projects}
              galleryEyebrow={content.ui.projectsSection.galleryEyebrow}
              caseStudyCta={content.ui.projectsSection.caseStudyCta}
              browseAllCta={content.ui.projectsSection.browseAllCta}
              showBrowseAllCta={false}
              stackOnMobile
            />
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
            />
          </div>
        </div>
      </main>
    </>
  );
}
