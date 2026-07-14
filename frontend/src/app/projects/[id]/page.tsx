import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProjectLinkIcon } from "@/components/ProjectLinkIcon";
import { ProjectMediaStrip } from "@/components/ProjectMediaStrip";
import { normalizeProjectLink } from "@/lib/projectLinks";
import { getSiteContent } from "@/lib/api";
import styles from "@/components/portfolio.module.css";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const content = await getSiteContent();
  const project = content.projects.find((item) => item.id === id);

  if (!project) {
    return {
      title: "Project Not Found"
    };
  }

  return {
    title: project.name,
    description: project.summary
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const content = await getSiteContent();
  const project = content.projects.find((item) => item.id === id);

  if (!project) {
    notFound();
  }

  const relatedProjects = content.projects.filter((item) => item.id !== project.id).slice(0, 2);
  const projectScreens = project.images ?? project.gallery ?? [];
  const architectureImages = project.architectureGallery ?? [];
  const projectLinks = project.links.map(normalizeProjectLink).filter((link) => Boolean(link.href));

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
            <section className={styles.projectDetailHero}>
              <div className={styles.breadcrumbs}>
                <Link href="/">Home</Link>
                <span>/</span>
                <Link href="/projects">Projects</Link>
                <span>/</span>
                <strong>{project.name}</strong>
              </div>

              <div className={styles.projectDetailHeader}>
                <div className={styles.projectDetailMain}>
                  <div className={styles.projectMeta}>
                    <span>{project.category}</span>
                    <span>{project.period}</span>
                    <span>{project.status}</span>
                  </div>
                  <h1 className={styles.pageTitle}>{project.name}</h1>
                  <p className={styles.projectTaglineLarge}>{project.tagline}</p>
                  <p className={styles.pageLead}>{project.summary}</p>

                  <div className={styles.heroActions}>
                    <Link className={styles.primaryButton} href="/contact">
                      {content.ui.projectDetail.primaryCta}
                    </Link>
                    <Link className={styles.secondaryButton} href="/projects">
                      {content.ui.projectDetail.secondaryCta}
                    </Link>
                  </div>

                  {projectLinks.length ? (
                    <div className={styles.linkRow}>
                      {projectLinks.map((link) => {
                        const isAppStoreOrPlayStore = link.kind === "playstore" || link.kind === "appstore";
                        return (
                          <a
                            key={`${project.id}-${link.kind}-${link.href}`}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className={isAppStoreOrPlayStore ? styles.iconOnlyLink : undefined}
                            title={isAppStoreOrPlayStore ? link.label : undefined}
                            aria-label={link.label}
                          >
                            <ProjectLinkIcon kind={link.kind} />
                            {!isAppStoreOrPlayStore && <span>{link.label}</span>}
                          </a>
                        );
                      })}
                    </div>
                  ) : null}
                </div>

                <aside className={styles.projectSidebar}>
                  <div className={styles.stickyPanel}>
                    <div className={styles.panelBadge}>{content.ui.projectDetail.snapshotBadge}</div>
                    <div className={styles.sidebarGroup}>
                      <span>Category</span>
                      <strong>{project.category}</strong>
                    </div>
                    <div className={styles.sidebarGroup}>
                      <span>Timeline</span>
                      <strong>{project.period}</strong>
                    </div>
                    <div className={styles.sidebarGroup}>
                      <span>Status</span>
                      <strong>{project.status}</strong>
                    </div>
                    <div className={styles.sidebarGroup}>
                      <span>{content.ui.projectDetail.roleLabel}</span>
                      <strong>{project.role}</strong>
                    </div>
                    <div className={styles.sidebarGroup}>
                      <span>{content.ui.projectDetail.collaborationLabel}</span>
                      <strong>{project.collaboration}</strong>
                    </div>
                    {project.technology.length ? (
                      <div className={styles.sidebarGroup}>
                        <span>{content.ui.projectDetail.technologyTitle}</span>
                        <div className={styles.tagRow}>
                          {project.technology.map((item) => (
                            <span key={item}>{item}</span>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>
                </aside>
              </div>
            </section>
          </div>
        </div>

        <div className={styles.sectionBand}>
          <div className={styles.contentContainer}>
            <section className={styles.projectCaseStudyLayout}>
              {projectScreens.length ? (
                <div className={styles.projectMediaSection}>
                  <div className={styles.projectSectionIntro}>
                    <span className={styles.projectSectionEyebrow}>Product Screens</span>
                    <h2>Shipped flows and key views.</h2>
                    <p>Core product screens that make the walkthrough easier to understand.</p>
                  </div>
                  <ProjectMediaStrip items={projectScreens} kind="screen" />
                </div>
              ) : null}

              <div className={styles.projectCaseStudyStack}>
                <div className={styles.projectStoryStack}>
                  {project.detailSections.map((section) => (
                    <article key={section.title} className={styles.projectStoryCard}>
                      <h2 className={styles.projectStoryTitle}>{section.title}</h2>
                      <div className={styles.copyStack}>
                        {section.content.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>

                {architectureImages.length ? (
                  <div className={styles.projectMediaSection}>
                    <div className={styles.projectSectionIntro}>
                      <span className={styles.projectSectionEyebrow}>Architecture</span>
                      <h2>System and flow references.</h2>
                      <p>Named architecture visuals that explain how the product was structured.</p>
                    </div>
                    <ProjectMediaStrip items={architectureImages} kind="architecture" />
                  </div>
                ) : null}

                <div className={styles.narrativeGrid}>
                  <article className={styles.projectInsightCard}>
                    <h2 className={styles.projectStoryTitle}>{content.ui.projectDetail.highlightsTitle}</h2>
                    <ul className={styles.detailList}>
                      {project.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </article>

                  <article className={styles.projectInsightCard}>
                    <h2 className={styles.projectStoryTitle}>{content.ui.projectDetail.outcomeTitle}</h2>
                    <ul className={styles.detailList}>
                      {project.outcomes.map((outcome) => (
                        <li key={outcome}>{outcome}</li>
                      ))}
                    </ul>
                  </article>
                </div>
              </div>
            </section>
          </div>
        </div>

        {relatedProjects.length ? (
          <div className={`${styles.sectionBand} ${styles.highlightBand}`}>
            <div className={styles.contentContainer}>
              <section className={styles.section}>
                <div className={styles.projectsIntro}>
                  <div className={styles.sectionEyebrowRow}>
                    <span className={styles.sectionIndex}>{content.ui.projectDetail.relatedIndex}</span>
                    <span className={styles.eyebrow}>{content.ui.projectDetail.relatedEyebrow}</span>
                  </div>
                  <h2 className={styles.projectsHeading}>{content.ui.projectDetail.relatedTitle}</h2>
                </div>

                <div className={styles.projectGrid}>
                  {relatedProjects.map((item) => (
                    <article key={item.id} className={styles.projectCard}>
                      <div className={styles.projectMeta}>
                        <span>{item.category}</span>
                        <span>{item.period}</span>
                      </div>
                      <h3>{item.name}</h3>
                      <p className={styles.projectTagline}>{item.tagline}</p>
                      <div className={styles.linkRow}>
                        <Link className={styles.textCta} href={`/projects/${item.id}`}>
                          {content.ui.projectsSection.caseStudyCta === "View Details" ? "Read Case Study" : content.ui.projectsSection.caseStudyCta} <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          </div>
        ) : null}

        <div className={`${styles.sectionBand} ${styles.contactBand}`}>
          <div className={styles.contentContainer}>
            <Footer
              profile={content.profile}
              section={content.sections.contact}
              sections={content.sections}
              ui={content.ui.footer}
              homeLabel={content.ui.headerHomeLabel}
            />
          </div>
        </div>
      </main>
    </>
  );
}
