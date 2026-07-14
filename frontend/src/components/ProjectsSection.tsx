import Link from "next/link";
import { ProjectGalleryPreview } from "@/components/ProjectGalleryPreview";
import { ProjectLinkIcon } from "@/components/ProjectLinkIcon";
import { normalizeProjectLink } from "@/lib/projectLinks";
import { Project, SectionContent } from "@/types/portfolio";
import styles from "./portfolio.module.css";

interface ProjectsSectionProps {
  projects: Project[];
  section: SectionContent;
  galleryEyebrow?: string;
  showTechnology?: boolean;
  caseStudyCta: string;
  browseAllCta: string;
  showBrowseAllCta?: boolean;
  cardLayout?: "sideBySide" | "stacked";
  stackOnMobile?: boolean;
}

function getProjectCardHighlights(highlights: string[], isStackedLayout: boolean) {
  if (isStackedLayout) {
    return highlights;
  }

  return highlights.slice(0, 3);
}

export function ProjectsSection({
  projects,
  section,
  galleryEyebrow = "Mobile Product Views",
  showTechnology = true,
  caseStudyCta,
  browseAllCta,
  showBrowseAllCta = true,
  cardLayout = "sideBySide",
  stackOnMobile = false
}: ProjectsSectionProps) {
  const projectCopy = [section.description, section.guide].filter(Boolean).join(" ");
  const isStackedLayout = cardLayout === "stacked";

  return (
    <section className={styles.section} id="projects">
      <div className={styles.projectsSection}>
        <div className={styles.projectsIntro}>
          <div className={styles.sectionEyebrowRow}>
            <span className={styles.sectionIndex}>{section.index}</span>
            <span className={styles.eyebrow}>{section.eyebrow}</span>
          </div>

          <h2 className={styles.projectsHeading}>{section.title}</h2>
          {projectCopy ? <p className={styles.projectsCopy}>{projectCopy}</p> : null}
        </div>

        <div className={`${styles.projectsScroller} ${styles.projectsGrid}`}>
          <div
            className={`${styles.projectsRail} ${
                isStackedLayout
                  ? styles.projectsRailStacked
                  : stackOnMobile
                    ? styles.projectsRailResponsiveStack
                    : styles.projectsRailScrollable
              }`}
            >
            {projects.map((project) => {
              const previewImages = project.images ?? project.gallery ?? [];
              const projectLinks = project.links
                .map(normalizeProjectLink)
                .filter((link) => Boolean(link.href));
              const visibleHighlights = getProjectCardHighlights(
                project.highlights,
                isStackedLayout
              );

              return (
                <article
                  key={project.id}
                  className={`${styles.projectCard} ${styles.projectRailCard} ${
                    isStackedLayout ? styles.projectRailCardStacked : ""
                  }`}
                >
                  <div
                    className={`${styles.projectRailLayout} ${
                      isStackedLayout ? styles.projectRailLayoutStacked : ""
                    }`}
                  >
                    {isStackedLayout ? (
                      <div className={styles.projectRailHeaderStacked}>
                        <div className={styles.projectMeta}>
                          <span>{project.category}</span>
                          <span>{project.period}</span>
                        </div>

                        <h3>{project.name}</h3>
                      </div>
                    ) : null}

                    <div
                      className={`${styles.projectRailMedia} ${
                        isStackedLayout ? styles.projectRailMediaStacked : ""
                      }`}
                    >
                      {previewImages.length ? (
                        <ProjectGalleryPreview
                          gallery={previewImages}
                          eyebrow={project.galleryEyebrow || galleryEyebrow}
                          layout={isStackedLayout ? "grid" : "rail"}
                        />
                      ) : (
                        <div className={styles.projectFallbackVisual}>
                          <span className={styles.projectFallbackLabel}>Project Snapshot</span>
                          <strong>{project.status}</strong>
                          <div className={styles.projectFallbackTags}>
                            {project.technology.slice(0, 4).map((item) => (
                              <span key={item}>{item}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div
                      className={`${styles.projectRailContent} ${
                        isStackedLayout ? styles.projectRailContentStacked : ""
                      }`}
                    >
                      <div className={styles.projectRailBody}>
                        {!isStackedLayout ? (
                          <>
                            <div className={styles.projectMeta}>
                              <span>{project.category}</span>
                              <span>{project.period}</span>
                            </div>

                            <h3>{project.name}</h3>
                          </>
                        ) : null}
                        <p className={styles.projectTagline}>{project.tagline}</p>
                        <p>{project.summary}</p>

                        <ul className={styles.detailList}>
                          {visibleHighlights.map((highlight, index) => (
                            <li
                              key={highlight}
                              className={
                                !isStackedLayout && index === visibleHighlights.length - 1
                                  ? styles.detailListItemClamp
                                  : undefined
                              }
                            >
                              {highlight}
                            </li>
                          ))}
                        </ul>

                        {showTechnology ? (
                          <div className={styles.tagRow}>
                            {project.technology.map((item) => (
                              <span key={item}>{item}</span>
                            ))}
                          </div>
                        ) : null}
                      </div>

                      <div className={`${styles.linkRow} ${styles.projectRailActions}`}>
                        <Link className={styles.textCta} href={`/projects/${project.id}`}>
                          {caseStudyCta} <span aria-hidden="true">→</span>
                        </Link>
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
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {showBrowseAllCta ? (
          <div className={styles.sectionActionRow}>
            <Link className={styles.secondaryButton} href="/projects">
              {browseAllCta}
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
